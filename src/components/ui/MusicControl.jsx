import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

export default function MusicControl({ isPlaying, onToggle }) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Turn background music off' : 'Turn background music on'}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.25 }}
      whileTap={{ scale: 0.94 }}
      className="fixed top-3.5 right-3.5 sm:top-6 sm:right-6 z-50 flex items-center gap-2 sm:gap-2.5 rounded-full border border-[#cfa553]/55 bg-[#fffdf8]/95 sm:bg-[#fffdf8]/90 sm:backdrop-blur-md px-2.5 py-1.5 sm:px-3.5 sm:py-2 shadow-[0_8px_24px_rgba(74,45,95,0.15)] hover:border-[#b88d40] transition-colors cursor-pointer"
    >
      <span className="flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#efe3fa] to-[#d9beef] text-[#61347e]">
        {isPlaying ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
      </span>

      <span className="text-[10px] sm:text-xs font-display tracking-[0.12em] sm:tracking-[0.14em] uppercase text-[#563d67]">
        {isPlaying ? 'Music On' : 'Music Off'}
      </span>

      {/* Animated Equalizer Bars */}
      <span className="flex items-end gap-[2.5px] h-3.5 w-4 justify-center" aria-hidden="true">
        {[0, 1, 2].map((bar) => (
          <motion.span
            key={bar}
            className="w-[2.5px] rounded-full bg-[#b88d40]"
            animate={
              isPlaying
                ? {
                    height: ['25%', '95%', '40%', '85%', '30%'],
                  }
                : { height: '25%' }
            }
            transition={
              isPlaying
                ? {
                    duration: 1.1 + bar * 0.22,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
                : { duration: 0.2 }
            }
          />
        ))}
      </span>
    </motion.button>
  );
}
