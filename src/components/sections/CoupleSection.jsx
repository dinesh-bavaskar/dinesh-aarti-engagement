import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Sparkles } from 'lucide-react';
import Couple3DCanvas from '../three/Couple3DCanvas';
import FloralDivider from '../floral/FloralDivider';
import { INVITATION_DATA } from '../../data/invitationData';

gsap.registerPlugin(ScrollTrigger);

const FLOATING_HEARTS = [
  { left: '6%', top: '20%', delay: 0, size: 16 },
  { left: '90%', top: '22%', delay: 0.8, size: 18 },
  { left: '12%', top: '76%', delay: 1.4, size: 15 },
  { left: '86%', top: '72%', delay: 0.4, size: 16 },
  { left: '22%', top: '12%', delay: 1.9, size: 12 },
  { left: '78%', top: '14%', delay: 2.3, size: 13 },
];

export default function CoupleSection() {
  const sectionRef = useRef(null);
  const { couple } = INVITATION_DATA;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gsap-couple-card', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.18,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="couple-section"
      ref={sectionRef}
      className="relative z-10 py-16 sm:py-24 px-4 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#cfa553]/45 bg-[#fffdf8]/80 px-4 py-1 text-[11px] font-display tracking-[0.24em] uppercase text-[#8b6624]">
            <Heart className="h-3.5 w-3.5 fill-[#c392e0] text-[#9b64bc] animate-pulse" />
            The Happy Couple
          </span>
          <h2 className="mt-3 font-script text-5xl sm:text-6xl md:text-7xl text-[#311f3d]">
            {couple.sectionTitle}
          </h2>
          <p className="mt-1 font-serif italic text-lg sm:text-xl text-[#563d67]">
            {couple.tagline}
          </p>
          <FloralDivider />
        </motion.div>

        {/* Main 3D Couple Diorama + Editorial Portrait Layout */}
        <div className="relative ivory-card-paper rounded-[30px] border border-[#cfa553]/55 p-5 sm:p-8 md:p-10 shadow-[0_22px_60px_rgba(74,45,95,0.16)] overflow-hidden">
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute -top-20 -bottom-20 w-24 bg-gradient-to-r from-transparent via-[#fff6dc]/45 to-transparent card-foil-sweep z-10"
          />

          {/* Ambient Floating DOM Lavender Hearts around Couple */}
          {FLOATING_HEARTS.map((h, idx) => (
            <motion.div
              key={idx}
              aria-hidden="true"
              style={{ left: h.left, top: h.top }}
              animate={{
                y: [0, -18, 0],
                x: [0, idx % 2 === 0 ? 5 : -5, 0],
                opacity: [0.35, 0.92, 0.35],
                scale: [0.9, 1.15, 0.9],
              }}
              transition={{
                duration: 4.4 + idx * 0.55,
                delay: h.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute z-10 hidden sm:block"
            >
              <Heart
                style={{ width: h.size, height: h.size }}
                className="fill-[#c795e4]/75 text-[#9a63bc]"
              />
            </motion.div>
          ))}

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-7 items-center">
            {/* Groom Card */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="gsap-couple-card order-2 lg:order-1 md:col-span-1 lg:col-span-3 text-center space-y-2.5 rounded-2xl border border-[#87a28c]/45 bg-[#fffdf8]/84 p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="inline-block font-display text-[11px] tracking-[0.22em] uppercase text-[#59755f] font-semibold">
                {couple.groom.title}
              </span>
              <h3 className="font-script text-4xl sm:text-5xl text-[#311f3d] leading-tight">
                {couple.groom.name}
              </h3>
              <div className="h-[1px] w-14 mx-auto gold-shimmer-line" />
              <p className="font-serif italic text-[15px] sm:text-base text-[#563d67] leading-relaxed">
                {couple.groom.note}
              </p>
            </motion.div>

            {/* Center 3D Couple Sculpture Canvas */}
            <div className="gsap-couple-card order-1 md:col-span-2 lg:order-2 lg:col-span-6 relative flex flex-col items-center">
              <div className="w-full max-w-[430px] mx-auto rounded-3xl bg-radial from-[#fffefa]/92 via-[#f2e7fa]/62 to-[#ebf1ec]/35 border border-[#cfa553]/40 overflow-hidden shadow-inner">
                <Couple3DCanvas />
              </div>
              <motion.div
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#fffdf8]/88 border border-[#cfa553]/45 px-3.5 py-1 text-[10.5px] sm:text-[11px] font-display tracking-[0.14em] uppercase text-[#5e4472] shadow-sm"
              >
                <Sparkles className="h-3 w-3 text-[#b88d40]" />
                <span>Drag gently to rotate 3D couple</span>
              </motion.div>
            </div>

            {/* Bride Card */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="gsap-couple-card order-3 md:col-span-1 lg:order-3 lg:col-span-3 text-center space-y-2.5 rounded-2xl border border-[#c7a1e3]/50 bg-[#fffdf8]/84 p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="inline-block font-display text-[11px] tracking-[0.22em] uppercase text-[#7b4b9e] font-semibold">
                {couple.bride.title}
              </span>
              <h3 className="font-script text-4xl sm:text-5xl text-[#311f3d] leading-tight">
                {couple.bride.name}
              </h3>
              <div className="h-[1px] w-14 mx-auto gold-shimmer-line" />
              <p className="font-serif italic text-[15px] sm:text-base text-[#563d67] leading-relaxed">
                {couple.bride.note}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
