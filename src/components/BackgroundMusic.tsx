import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

export function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [canAutoplay, setCanAutoplay] = useState(false);
  const fadeIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Fade volume helper
  const fadeVolume = useCallback((targetVolume: number, duration: number = 1500) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
    }

    const startVolume = audio.volume;
    const steps = 30;
    const stepTime = duration / steps;
    const stepSize = (targetVolume - startVolume) / steps;
    let currentStep = 0;

    fadeIntervalRef.current = setInterval(() => {
      currentStep++;
      if (currentStep >= steps) {
        audio.volume = targetVolume;
        if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
      } else {
        audio.volume = Math.max(0, Math.min(1, startVolume + stepSize * currentStep));
      }
    }, stepTime);
  }, []);

  // Try to play audio
  const tryPlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || isPlaying) return;

    audio.volume = 0;
    audio.play()
      .then(() => {
        setIsPlaying(true);
        setCanAutoplay(true);
        fadeVolume(0.25, 2000); // Fade to 25% volume
      })
      .catch(() => {
        // Autoplay blocked - wait for user interaction
        setCanAutoplay(false);
      });
  }, [isPlaying, fadeVolume]);

  // Setup audio element
  useEffect(() => {
    const audio = new Audio('/audio/bg-music.mp3');
    audio.loop = true;
    audio.preload = 'auto';
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
      if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
    };
  }, []);

  // Try autoplay on mount (will likely be blocked)
  useEffect(() => {
    const timer = setTimeout(tryPlay, 1000);
    return () => clearTimeout(timer);
  }, [tryPlay]);

  // Listen for first user interaction to unlock autoplay
  useEffect(() => {
    if (canAutoplay) return;

    const events = ['click', 'touchstart', 'keydown', 'scroll'];
    const handleInteraction = () => {
      tryPlay();
      events.forEach((e) => document.removeEventListener(e, handleInteraction));
    };

    events.forEach((e) => document.addEventListener(e, handleInteraction, { once: true }));

    return () => {
      events.forEach((e) => document.removeEventListener(e, handleInteraction));
    };
  }, [canAutoplay, tryPlay]);

  // Handle mute toggle
  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isMuted) {
      audio.muted = false;
      setIsMuted(false);
      if (!isPlaying) {
        tryPlay();
      } else {
        fadeVolume(0.25, 800);
      }
    } else {
      fadeVolume(0, 600);
      setTimeout(() => {
        audio.muted = true;
      }, 600);
      setIsMuted(true);
    }
  };

  return (
    <>
      {/* Audio element */}
      <audio ref={audioRef} src="/audio/bg-music.mp3" loop preload="auto" />

      {/* Music control button - fixed position */}
      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.5, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        onClick={toggleMute}
        className="fixed bottom-8 right-8 z-[60] group"
        data-cursor-hover
        aria-label={isMuted ? '开启音乐' : '关闭音乐'}
      >
        <div className="relative flex items-center justify-center w-12 h-12 border border-[rgba(245,242,237,0.15)] bg-charcoal/60 backdrop-blur-md hover:border-gold/50 transition-all duration-500">
          {/* Animated sound waves when playing */}
          <AnimatePresence>
            {!isMuted && isPlaying && (
              <>
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="absolute w-px bg-gold/60"
                    initial={{ height: 4, opacity: 0.3 }}
                    animate={{
                      height: [4, 12 + i * 4, 4],
                      opacity: [0.3, 0.8, 0.3],
                    }}
                    transition={{
                      duration: 1.2 + i * 0.3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: i * 0.15,
                    }}
                    style={{
                      left: `calc(50% + ${(i - 1) * 5}px)`,
                      bottom: '50%',
                      transformOrigin: 'bottom',
                    }}
                  />
                ))}
              </>
            )}
          </AnimatePresence>

          {/* Icon */}
          <AnimatePresence mode="wait">
            {isMuted || !isPlaying ? (
              <motion.div
                key="muted"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <VolumeX size={16} className="text-warmgrey group-hover:text-gold transition-colors duration-300" />
              </motion.div>
            ) : (
              <motion.div
                key="playing"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Volume2 size={16} className="text-gold" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Hover tooltip */}
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <span className="font-sans text-[10px] tracking-[0.15em] text-warmgrey/70 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {isMuted ? '点击开启音乐' : '点击关闭音乐'}
            </span>
          </div>
        </div>
      </motion.button>
    </>
  );
}
