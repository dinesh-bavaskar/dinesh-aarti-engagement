import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { RotateCw, Sparkles } from 'lucide-react';
import FloralCorner from '../floral/FloralCorner';
import FloralDivider from '../floral/FloralDivider';
import InviteCoupleCrest from '../floral/InviteCoupleCrest';
import LaceGatefoldOverlay from '../floral/LaceGatefoldOverlay';
import { INVITATION_DATA } from '../../data/invitationData';

export default function MainInvitation() {
  const sectionRef = useRef(null);
  const textScopeRef = useRef(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [coverOpened, setCoverOpened] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 35 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const floralParallax = useTransform(scrollYProgress, [0, 1], [-18, 20]);
  const cardParallax = useTransform(scrollYProgress, [0, 1], [14, -14]);

  useEffect(() => {
    const timer = window.setTimeout(() => setCoverOpened(true), 450);

    const ctx = gsap.context(() => {
      gsap.from('.gsap-card-reveal', {
        y: 24,
        opacity: 0,
        scale: 0.97,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.4,
      });
    }, textScopeRef);

    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  const handlePointerMove = (e) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: -(py - 0.5) * 8,
      rotateY: (px - 0.5) * 10,
      glowX: px * 100,
      glowY: py * 100,
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 35 });

  const { card } = INVITATION_DATA;

  return (
    <section
      id="our-engagement"
      ref={sectionRef}
      className="relative z-10 min-h-[100dvh] flex flex-col items-center justify-center px-4 pt-20 pb-16 sm:py-24 overflow-hidden"
    >
      {/* Top Section Kicker */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-6 flex items-center gap-2 rounded-full border border-[#aa78ce]/45 bg-[#fffdf8]/82 backdrop-blur-sm px-4 py-1.5 shadow-sm"
      >
        <Sparkles className="h-3.5 w-3.5 text-[#b88d40]" />
        <span className="font-display text-[10px] sm:text-xs tracking-[0.22em] uppercase text-[#6e468c]">
          Our Engagement
        </span>
      </motion.div>

      {/* 3D Perspective Stage */}
      <motion.div
        style={{ y: cardParallax }}
        className="relative w-full max-w-[600px] perspective-1600"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
      >
        {/* Soft Floating Halo Behind Card (desktop only for mobile scroll speed) */}
        <motion.div
          animate={{ scale: [0.98, 1.04, 0.98], opacity: [0.65, 0.95, 0.65] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden sm:block absolute -inset-6 sm:-inset-10 rounded-[36px] bg-radial from-[#fffaf6]/80 via-[#dfcaf2]/52 to-transparent blur-2xl pointer-events-none"
          aria-hidden="true"
        />

        {/* Rotating & Tilting 3D Card Container */}
        <motion.div
          animate={{
            rotateX: tilt.rotateX,
            rotateY: (isFlipped ? 180 : 0) + tilt.rotateY,
          }}
          transition={{
            rotateY: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
            rotateX: { duration: 0.35, ease: 'easeOut' },
          }}
          className="relative preserve-3d w-full"
        >
          {/* FRONT FACE — MAIN INVITATION CARD */}
          <div
            ref={textScopeRef}
            className="backface-hidden ivory-card-paper relative rounded-[28px] sm:rounded-[34px] border border-[#cfa553]/65 p-3 sm:p-4 shadow-[0_24px_65px_rgba(74,45,95,0.2)] overflow-hidden"
          >
            {/* Interactive Specular Foil Light Following Pointer */}
            <div
              aria-hidden="true"
              style={{
                background: `radial-gradient(circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(255, 246, 218, 0.45) 0%, transparent 55%)`,
              }}
              className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
            />

            {/* Periodic Diagonal Champagne Foil Sheen Sweep */}
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute -top-20 -bottom-20 w-28 bg-gradient-to-r from-transparent via-[#fff6dc]/55 to-transparent card-foil-sweep z-20"
            />

            {/* Laser-Cut Botanical Lace Gatefold Reveal on Arrival */}
            <LaceGatefoldOverlay
              isOpen={coverOpened}
              onToggle={() => setCoverOpened(true)}
              showSideLaceTrim
              windowTitle="Dinesh & Aarti"
            />

            {/* Inner Gold Foil Frame with Generous Corner & Lace Clearance */}
            <div className="relative z-20 rounded-[22px] sm:rounded-[26px] border border-[#cfa553]/55 px-7 pt-16 pb-16 sm:px-14 sm:pt-20 sm:pb-20 text-center overflow-hidden">
              <div className="pointer-events-none absolute inset-2.5 rounded-[16px] sm:rounded-[20px] border border-[#aa78ce]/30" />

              {/* Animated Floral Decorations Around Card with Parallax */}
              <motion.div style={{ y: floralParallax }} className="pointer-events-none absolute inset-0">
                <FloralCorner position="top-left" />
                <FloralCorner position="top-right" delay={0.12} />
                <FloralCorner position="bottom-left" delay={0.18} />
                <FloralCorner position="bottom-right" delay={0.24} />
              </motion.div>

              {/* Card Text Content (Exact Required Copy) */}
              <div className="relative z-10 flex flex-col items-center">
                <p className="gsap-card-reveal font-display text-[11px] sm:text-sm md:text-base font-semibold tracking-[0.18em] sm:tracking-[0.26em] uppercase gold-foil-text animate-gold-shimmer">
                  {card.heading}
                </p>

                <FloralDivider className="gsap-card-reveal my-3" />

                {/* Animated Romantic Couple Illustration inside the Invite */}
                <div className="gsap-card-reveal my-1">
                  <InviteCoupleCrest />
                </div>

                <div className="gsap-card-reveal mt-2 space-y-1 font-serif italic text-[15px] sm:text-xl md:text-[21px] leading-relaxed text-[#563d67] max-w-sm sm:max-w-md mx-auto">
                  {card.introLines.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>

                {/* Couple Names with Animated Golden Rings Crest */}
                <div className="gsap-card-reveal my-5 sm:my-7 flex flex-col items-center">
                  <motion.h2
                    whileHover={{ scale: 1.03 }}
                    className="font-script text-[54px] sm:text-7xl md:text-[82px] text-[#311f3d] leading-[1.12] px-3 drop-shadow-[0_2px_6px_rgba(184,141,64,0.16)]"
                  >
                    {card.groom}
                  </motion.h2>

                  <div className="relative flex items-center justify-center my-0.5">
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                      className="absolute h-11 w-11 rounded-full border border-dashed border-[#cfa553]/45"
                    />
                    <span className="relative font-script text-3xl sm:text-5xl gold-foil-text animate-gold-shimmer select-none px-3">
                      {card.ampersand}
                    </span>
                  </div>

                  <motion.h2
                    whileHover={{ scale: 1.03 }}
                    className="font-script text-[54px] sm:text-7xl md:text-[82px] text-[#311f3d] leading-[1.12] px-3 drop-shadow-[0_2px_6px_rgba(184,141,64,0.16)]"
                  >
                    {card.bride}
                  </motion.h2>
                </div>

                {/* Date & Time Pill Banner (Single-Line Aligned on Mobile) */}
                <div className="gsap-card-reveal w-full max-w-[330px] sm:max-w-md rounded-2xl border border-[#cfa553]/45 bg-gradient-to-r from-[#efe3fa]/68 via-[#fffdf8]/88 to-[#ebf1ec]/65 px-3 py-3.5 sm:px-6 sm:py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                  <p className="font-display text-[10.5px] sm:text-sm md:text-base font-semibold tracking-[0.11em] sm:tracking-[0.2em] text-[#6d468a] whitespace-nowrap">
                    {card.dateLine}
                  </p>
                  <div className="my-2 mx-auto h-[1px] w-20 sm:w-24 gold-shimmer-line" />
                  <p className="font-display text-sm sm:text-lg md:text-xl font-semibold tracking-[0.16em] text-[#8b6624]">
                    {card.timeLine}
                  </p>
                </div>

                {/* Venue Block */}
                <div className="gsap-card-reveal mt-6 sm:mt-7 space-y-1 max-w-md px-2">
                  <p className="font-display text-[10.5px] sm:text-xs tracking-[0.22em] uppercase text-[#8b6624] font-semibold">
                    {card.venueLabel}
                  </p>
                  <p className="font-serif text-[17px] sm:text-xl md:text-[22px] font-semibold text-[#311f3d] leading-snug">
                    {card.venueLine1}
                  </p>
                  <p className="font-serif text-[15px] sm:text-lg md:text-[20px] font-medium text-[#563d67] leading-snug">
                    {card.venueLine2}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* BACK FACE — EMBOSSED MONOGRAM SEAL KEEPSAKE */}
          <div className="backface-hidden rotate-y-180 ivory-card-paper absolute inset-0 rounded-[28px] sm:rounded-[34px] border border-[#cfa553]/65 p-3 sm:p-4 shadow-[0_24px_65px_rgba(74,45,95,0.2)] flex items-center justify-center overflow-hidden">
            <div className="relative w-full h-full rounded-[22px] sm:rounded-[26px] border border-[#cfa553]/55 flex flex-col items-center justify-center p-6 sm:p-10 text-center bg-gradient-to-br from-[#fcf9fe] via-[#f1e5fa]/65 to-[#ebf1ec]/50 overflow-hidden">
              <FloralCorner position="top-left" />
              <FloralCorner position="bottom-right" />

              <motion.div
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="h-24 w-24 sm:h-32 sm:w-32 rounded-full wax-seal-surface flex flex-col items-center justify-center border-2 border-[#ebd08e]/85 mb-5"
              >
                <span className="font-serif italic text-2xl sm:text-4xl text-[#fbe7b6]">
                  D &amp; A
                </span>
              </motion.div>

              <p className="font-display text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#8b6624]">
                Save the Date
              </p>
              <h3 className="mt-2 font-script text-4xl sm:text-5xl text-[#311f3d]">
                Dinesh &amp; Aarti
              </h3>
              <FloralDivider />
              <p className="font-serif italic text-base sm:text-lg text-[#563d67] max-w-xs">
                Two souls united by love, blessed by family, beginning a radiant new chapter together.
              </p>
              <p className="mt-4 font-display text-xs tracking-[0.2em] text-[#6d468a]">
                15 • 12 • 2026
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Interactive 3D Card Rotate Toggle */}
      <motion.button
        type="button"
        onClick={() => setIsFlipped((prev) => !prev)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#cfa553]/55 bg-[#fffdf8]/88 backdrop-blur-sm px-5 py-2.5 text-[11px] sm:text-xs font-display tracking-[0.14em] sm:tracking-[0.16em] uppercase text-[#563d67] shadow-sm hover:border-[#b88d40] transition-colors cursor-pointer"
      >
        <RotateCw className={`h-3.5 w-3.5 text-[#b88d40] transition-transform duration-500 ${isFlipped ? 'rotate-180' : ''}`} />
        <span>{isFlipped ? 'View Invitation Front' : 'Rotate 3D Keepsake Crest'}</span>
      </motion.button>
    </section>
  );
}
