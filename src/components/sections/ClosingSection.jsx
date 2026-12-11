import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, Heart, RotateCcw, Share2, Sparkles } from 'lucide-react';
import FloralCorner from '../floral/FloralCorner';
import FloralDivider from '../floral/FloralDivider';
import LaceGatefoldOverlay from '../floral/LaceGatefoldOverlay';
import closingCoupleUrl from '../../assets/closing-couple.jpg';
import { INVITATION_DATA } from '../../data/invitationData';

export default function ClosingSection({ onReplayEnvelope }) {
  const { closing, card } = INVITATION_DATA;
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.35 });
  const [shared, setShared] = useState(false);
  const [isGatefoldOpen, setIsGatefoldOpen] = useState(false);

  useEffect(() => {
    if (!isInView) return undefined;
    const timer = window.setTimeout(() => {
      setIsGatefoldOpen(true);
    }, 650);
    return () => window.clearTimeout(timer);
  }, [isInView]);

  const handleReplayGatefold = () => {
    setIsGatefoldOpen(false);
    window.setTimeout(() => {
      setIsGatefoldOpen(true);
    }, 950);
  };

  const handleShare = async () => {
    const shareData = {
      title: 'Dinesh & Aarti — Engagement Invitation',
      text: `You're invited to the Engagement of ${card.groom} & ${card.bride} on ${card.dateLine} at ${card.timeLine}. Venue: ${card.venueLine1}, ${card.venueLine2}.`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
        setShared(true);
        window.setTimeout(() => setShared(false), 2400);
      }
    } catch {
      // User dismissed share sheet cleanly
    }
  };

  return (
    <footer
      id="closing-section"
      className="relative z-10 py-20 sm:py-28 px-4 pb-28 lg:pb-24 overflow-hidden"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          ref={cardRef}
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
          className="ivory-card-paper relative rounded-[32px] border border-[#cfa553]/60 px-9 py-16 sm:px-20 sm:py-20 text-center shadow-[0_24px_65px_rgba(74,45,95,0.17)] overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute -top-20 -bottom-20 w-24 bg-gradient-to-r from-transparent via-[#fff6dc]/45 to-transparent card-foil-sweep z-10"
          />

          {/* Laser-Cut Lace Gatefold Wings + Satin Bow Animation */}
          <LaceGatefoldOverlay
            isOpen={isGatefoldOpen}
            onToggle={() => setIsGatefoldOpen(true)}
            showSideLaceTrim
            windowTitle="Dinesh & Aarti"
          />

          <FloralCorner position="top-left" className="opacity-70" />
          <FloralCorner position="top-right" className="opacity-70" delay={0.12} />
          <FloralCorner position="bottom-left" className="opacity-70" delay={0.18} />
          <FloralCorner position="bottom-right" className="opacity-70" delay={0.24} />

          <div className="relative z-20 flex flex-col items-center">
            {/* Wax Seal with Rotating Golden Orbit Ring */}
            <div className="relative mb-6 flex items-center justify-center">
              <motion.span
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-3 rounded-full border border-dashed border-[#cfa553]/65"
              />
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="h-20 w-20 rounded-full wax-seal-surface border-2 border-[#ebd08e]/85 flex items-center justify-center"
              >
                <span className="font-serif italic text-2xl text-[#fbe7b6]">D &amp; A</span>
              </motion.div>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-[#311f3d] leading-tight max-w-xl">
              {closing.headline}
            </h2>

            <FloralDivider />

            {/* Animated Dancing Couple Showcase (Last Card) */}
            <div className="relative my-6 w-56 h-72 sm:w-64 sm:h-80 mx-auto perspective-1600 select-none">
              {/* Soft Breathing Golden & Lavender Halo */}
              <motion.div
                aria-hidden="true"
                animate={{ scale: [0.95, 1.07, 0.95], opacity: [0.45, 0.85, 0.45] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -inset-4 rounded-[36px] bg-radial from-[#f5e7ff] via-[#f9ecd5]/75 to-transparent blur-xl"
              />

              {/* Rotating Dashed Golden Halo Ring */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute -inset-2.5 rounded-t-[999px] rounded-b-[28px] border border-dashed border-[#cfa553]/55"
              />

              {/* Rising Floating Hearts & Sparkles Around Dancing Couple */}
              {[
                { left: '8%', top: '18%', delay: 0, color: '#9c6ac2', size: 13 },
                { left: '86%', top: '14%', delay: 0.9, color: '#d4af64', size: 14 },
                { left: '4%', top: '62%', delay: 1.7, color: '#7f9b85', size: 12 },
                { left: '88%', top: '58%', delay: 2.4, color: '#c496e4', size: 12 },
              ].map((h, i) => (
                <motion.svg
                  key={i}
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  style={{ left: h.left, top: h.top, width: h.size, height: h.size }}
                  className="pointer-events-none absolute z-30"
                  animate={{
                    y: [10, -18],
                    opacity: [0, 0.92, 0],
                    scale: [0.7, 1.12, 0.75],
                  }}
                  transition={{
                    duration: 3.4,
                    delay: h.delay,
                    repeat: Infinity,
                    ease: 'easeOut',
                  }}
                >
                  <path
                    d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                    fill={h.color}
                  />
                </motion.svg>
              ))}

              {/* Swaying 3D Waltz-Animated Arched Portrait Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 18 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                animate={{
                  y: [0, -6, 0],
                  rotate: [-1.1, 1.1, -1.1],
                }}
                whileHover={{ rotateY: 7, rotateX: -4, scale: 1.03 }}
                transition={{
                  opacity: { duration: 0.9 },
                  scale: { duration: 0.9 },
                  y: { duration: 4.4, repeat: Infinity, ease: 'easeInOut' },
                  rotate: { duration: 6.2, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="relative z-20 w-full h-full rounded-t-[999px] rounded-b-[26px] p-[4px] bg-gradient-to-b from-[#ebd08e] via-[#c79a44] to-[#dfbd74] shadow-[0_18px_38px_rgba(74,45,95,0.2)]"
              >
                <div className="relative w-full h-full rounded-t-[999px] rounded-b-[22px] overflow-hidden border border-[#fffaf2]/85 bg-[#fbf6ec]">
                  <motion.img
                    src={closingCoupleUrl}
                    alt="Dinesh and Aarti dancing together in engagement attire"
                    animate={{ scale: [1.0, 1.045, 1.0] }}
                    transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-full h-full object-cover object-center"
                  />
                  {/* Foil Sheen Sweep */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:block pointer-events-none absolute -top-12 -bottom-12 w-16 bg-gradient-to-r from-transparent via-[#fff8e4]/45 to-transparent card-foil-sweep"
                  />
                </div>
              </motion.div>
            </div>

            <p className="font-serif italic text-base sm:text-xl text-[#563d67] max-w-lg leading-relaxed">
              {closing.subtext}
            </p>

            {/* Properly spaced Great Vibes Signature */}
            <motion.p
              whileHover={{ scale: 1.04 }}
              className="mt-6 font-script text-4xl sm:text-5xl gold-foil-text animate-gold-shimmer tracking-wide px-2"
            >
              <span>{card.groom}</span>
              <span className="mx-2 sm:mx-3">{card.ampersand}</span>
              <span>{card.bride}</span>
            </motion.p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 rounded-full border border-[#cfa553]/75 bg-gradient-to-r from-[#fffcf6] via-[#f6ead7] to-[#fffcf6] px-5 py-2.5 text-xs font-display font-semibold tracking-[0.16em] uppercase text-[#311f3d] shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                {shared ? (
                  <>
                    <Check className="h-4 w-4 text-[#59755f]" />
                    <span>Details Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4 text-[#8b6624]" />
                    <span>Share Invitation</span>
                  </>
                )}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={handleReplayGatefold}
                className="inline-flex items-center gap-2 rounded-full border border-[#cfa553]/60 bg-[#fffaf3]/95 px-5 py-2.5 text-xs font-display tracking-[0.15em] uppercase text-[#6e468c] shadow-sm hover:bg-[#f8effc] transition-colors cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#b88d40]" />
                <span>Replay Lace Card</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={onReplayEnvelope}
                className="inline-flex items-center gap-2 rounded-full border border-[#aa78ce]/55 bg-[#f4ebfc]/90 px-5 py-2.5 text-xs font-display tracking-[0.15em] uppercase text-[#5c3678] shadow-sm hover:bg-[#ebdcf9] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Replay Intro</span>
              </motion.button>
            </div>

            <div className="mt-8 flex items-center gap-1.5 text-xs font-serif text-[#7e6491]">
              <span>Crafted with</span>
              <motion.span
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex"
              >
                <Heart className="h-3.5 w-3.5 fill-[#b882d9] text-[#8d52b3]" />
              </motion.span>
              <span>for Dinesh &amp; Aarti • December 15, 2026</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
