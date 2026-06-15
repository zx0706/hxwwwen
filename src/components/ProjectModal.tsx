import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Project } from '@/data/projects';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Reset index when project changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [project?.id]);

  // Keyboard navigation
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, currentIndex]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [project]);

  const nextImage = useCallback(() => {
    if (!project) return;
    setCurrentIndex((prev) => (prev + 1) % project.images.length);
  }, [project]);

  const prevImage = useCallback(() => {
    if (!project) return;
    setCurrentIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
  }, [project]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[100] flex flex-col"
        >
          {/* Backdrop - clickable to close */}
          <div
            className="absolute inset-0 bg-charcoal/95 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Close button - fixed at top right, highest z-index */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 md:top-8 md:right-10 z-[110] w-12 h-12 flex items-center justify-center border border-[rgba(245,242,237,0.2)] text-alabaster bg-charcoal/80 hover:border-gold hover:text-gold hover:bg-charcoal transition-all duration-300 cursor-pointer"
            data-cursor-hover
            aria-label="关闭"
          >
            <X size={20} />
          </button>

          {/* Image Slider Area */}
          <div className="relative z-[105] flex-1 flex items-center justify-center overflow-hidden px-20 md:px-28">
            {/* Left Arrow */}
            {project.images.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-4 md:left-10 z-[110] w-12 h-12 flex items-center justify-center border border-[rgba(245,242,237,0.15)] text-alabaster bg-charcoal/60 hover:border-gold hover:text-gold transition-all duration-300 cursor-pointer"
                data-cursor-hover
                aria-label="上一张"
              >
                <ChevronLeft size={24} />
              </button>
            )}

            {/* Image */}
            <div className="relative w-full h-full flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentIndex}
                  src={project.images[currentIndex]}
                  alt={`${project.name} - ${currentIndex + 1}`}
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -60 }}
                  transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="max-w-full max-h-[75vh] object-contain shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
                />
              </AnimatePresence>
            </div>

            {/* Right Arrow */}
            {project.images.length > 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-4 md:right-10 z-[110] w-12 h-12 flex items-center justify-center border border-[rgba(245,242,237,0.15)] text-alabaster bg-charcoal/60 hover:border-gold hover:text-gold transition-all duration-300 cursor-pointer"
                data-cursor-hover
                aria-label="下一张"
              >
                <ChevronRight size={24} />
              </button>
            )}
          </div>

          {/* Bottom Info Bar */}
          <div className="relative z-[105] px-6 md:px-12 lg:px-20 py-5 border-t border-[rgba(245,242,237,0.08)] bg-charcoal/80">
            <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              {/* Project Info */}
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="label-text text-gold">{project.category}</span>
                  <span className="text-warmgrey/50">|</span>
                  <span className="label-text text-warmgrey">{project.year}</span>
                  <span className="text-warmgrey/50 mx-1">·</span>
                  <span className="font-sans text-xs text-warmgrey tracking-wider">
                    {currentIndex + 1} / {project.images.length}
                  </span>
                </div>
                <h3 className="font-serif text-lg md:text-xl text-alabaster">
                  {project.name}
                </h3>
                <p className="text-sm text-warmgrey mt-0.5 max-w-lg">
                  {project.desc}
                </p>
              </div>

              {/* Thumbnail Navigation */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
                {project.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentIndex(idx);
                    }}
                    className={`relative w-12 h-12 md:w-14 md:h-14 flex-shrink-0 overflow-hidden transition-all duration-300 ${
                      idx === currentIndex
                        ? 'ring-2 ring-gold ring-offset-2 ring-offset-charcoal'
                        : 'opacity-40 hover:opacity-70'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
