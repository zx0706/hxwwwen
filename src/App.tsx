import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '@/sections/Navbar';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Projects } from '@/sections/Projects';
import { Skills } from '@/sections/Skills';
import { Contact } from '@/sections/Contact';
import { CustomCursor } from '@/components/CustomCursor';
import { GridLines } from '@/components/GridLines';
import { NoiseOverlay } from '@/components/NoiseOverlay';
import { BackgroundMusic } from '@/components/BackgroundMusic';

// Loading screen component
function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9998] bg-charcoal flex flex-col items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <span className="font-serif text-3xl md:text-4xl tracking-[0.1em] text-alabaster">
          何熙文
        </span>
      </motion.div>

      {/* Progress bar */}
      <div className="w-48 h-px bg-[rgba(245,242,237,0.1)] relative overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 h-full bg-gold"
          initial={{ width: '0%' }}
          animate={{ width: `${Math.min(progress, 100)}%` }}
          transition={{ duration: 0.2 }}
        />
      </div>

      {/* Percentage */}
      <motion.span
        className="mt-4 font-sans text-[10px] tracking-[0.3em] uppercase text-warmgrey"
      >
        {Math.min(Math.round(progress), 100)}%
      </motion.span>
    </motion.div>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* Global Effects */}
      <CustomCursor />
      <GridLines />
      <NoiseOverlay />

      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Background Music */}
      {!isLoading && <BackgroundMusic />}

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Contact />
        </main>
      </motion.div>
    </>
  );
}

export default App;
