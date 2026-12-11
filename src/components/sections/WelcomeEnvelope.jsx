import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MailOpen, Sparkles } from 'lucide-react';
import Envelope3DCanvas from '../three/Envelope3DCanvas';
import FloralCorner from '../floral/FloralCorner';
import { INVITATION_DATA } from '../../data/invitationData';

export default function WelcomeEnvelope({ onOpenStart, onRevealComplete }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpenStart?.();
  };

  return (
    <motion.section
      id="welcome-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(8px)' }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 min-h-[100dvh] w-full flex flex-col items-center justify-between px-4 py-8 sm:py-10 overflow-hidden"
    >
      {/* Subtle Botanical Framing */}
      <FloralCorner position="top-left" className="opacity-85" />
      <FloralCorner position="top-right" className="opacity-85" delay={0.15} />
      <FloralCorner position="bottom-left" className="opacity-75" delay={0.2} />
      <FloralCorner position="bottom-right" className="opacity-75" delay={0.25} />

      {/* Top Ceremonial Header (clears top-right MusicControl on small screens) */}
      <motion.div
        className="relative z-10 text-center pt-14 sm:pt-10"
        initial={{ opacity: 0, y: -22 }}
        animate={{ opacity: isOpening ? 0.35 : 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex items-center gap-2 rounded-full border border-[#cfa553]/45 bg-[#fffdf8]/80 backdrop-blur-sm px-4 py-1 mb-3 shadow-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#b88d40]" />
          <span className="font-display text-[10px] sm:text-xs tracking-[0.22em] sm:tracking-[0.26em] uppercase text-[#5e4472]">
            {INVITATION_DATA.opening.monogram} • Engagement
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="font-script text-[46px] sm:text-6xl md:text-7xl gold-foil-text animate-gold-shimmer leading-[1.15] px-2 drop-shadow-[0_2px_10px_rgba(184,141,64,0.18)]"
        >
          {INVITATION_DATA.opening.greeting}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-1.5 font-serif italic text-[15px] sm:text-lg text-[#563d67]/90 max-w-xs sm:max-w-md mx-auto px-2"
        >
          {INVITATION_DATA.opening.subtitle}
        </motion.p>
      </motion.div>

      {/* Center 3D Laser-Cut Lace Gatefold Card */}
      <div className="relative z-10 w-full max-w-2xl h-[50dvh] min-h-[340px] max-h-[520px] flex items-center justify-center">
        <motion.div
          animate={{ scale: [0.96, 1.05, 0.96], opacity: [0.65, 0.9, 0.65] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-8 rounded-full bg-radial from-[#fffaf6]/85 via-[#dfcaf2]/50 to-transparent blur-2xl pointer-events-none"
        />
        <Envelope3DCanvas
          isOpening={isOpening}
          onEnvelopeClick={handleOpen}
          onOpenComplete={onRevealComplete}
        />
      </div>

      {/* Bottom Open Invitation CTA */}
      <div className="relative z-10 flex flex-col items-center gap-3 pb-4 sm:pb-6">
        <AnimatePresence mode="wait">
          {!isOpening ? (
            <motion.div
              key="cta-ready"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.65, delay: 0.25 }}
              className="flex flex-col items-center gap-3"
            >
              <div className="relative">
                {/* Pulsing Golden Halo Ring around CTA */}
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.12, 1], opacity: [0.45, 0, 0.45] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -inset-1.5 rounded-full border border-[#cfa553]/65"
                />

                <motion.button
                  type="button"
                  onClick={handleOpen}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="group relative inline-flex items-center gap-3 rounded-full border border-[#cfa553]/85 bg-gradient-to-r from-[#fffcf6] via-[#f6ead7] to-[#fffcf6] px-8 py-3.5 sm:px-10 sm:py-4 shadow-[0_14px_34px_rgba(84,48,110,0.22)] cursor-pointer overflow-hidden"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#f0d592]/45 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#ba89d8] to-[#7c499c] text-white shadow-inner">
                    <MailOpen className="h-4 w-4" />
                  </span>
                  <span className="font-display text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-[#311f3d]">
                    {INVITATION_DATA.opening.cta}
                  </span>
                </motion.button>
              </div>

              <p className="text-[11px] sm:text-xs font-serif tracking-wider text-[#5e4472]/85">
                Tap the ribbon bow or button to untie &amp; begin music
              </p>

              <button
                type="button"
                onClick={() => {
                  onOpenStart?.();
                  onRevealComplete?.();
                }}
                className="text-[11px] font-display tracking-[0.16em] uppercase text-[#7e6491]/85 hover:text-[#311f3d] underline underline-offset-4 cursor-pointer transition-colors"
              >
                Skip Intro
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="cta-opening"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2.5 rounded-full border border-[#cfa553]/45 bg-[#fffdf8]/88 px-6 py-2.5 shadow-sm"
            >
              <Sparkles className="h-4 w-4 text-[#b88d40] animate-spin" />
              <span className="font-serif italic text-sm sm:text-base text-[#563d67]">
                Untying your invitation...
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
