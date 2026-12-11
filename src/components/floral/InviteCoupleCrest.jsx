import { motion } from 'framer-motion';
import coupleArtUrl from '../../assets/couple-3d.jpg';

export default function InviteCoupleCrest({ className = '' }) {
  return (
    <div
      className={`relative flex items-center justify-center w-40 h-48 sm:w-48 sm:h-56 mx-auto my-2 select-none ${className}`}
      aria-hidden="true"
    >
      {/* Warm Halo Aura Behind Couple Cameo */}
      <motion.div
        animate={{ scale: [0.95, 1.06, 0.95], opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden sm:block absolute -inset-3 rounded-full bg-radial from-[#f5e6ff] via-[#f9ecd5]/75 to-transparent blur-lg pointer-events-none"
      />

      {/* Slowly Rotating Dashed Golden Halo Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -inset-2 rounded-t-[999px] rounded-b-[28px] border border-dashed border-[#cfa553]/55"
      />

      {/* Rising Floating Hearts Around Cameo */}
      {[
        { x: -34, delay: 0, color: '#a872cc', size: 11 },
        { x: 0, delay: 1.1, color: '#d4af64', size: 13 },
        { x: 34, delay: 2.1, color: '#c496e4', size: 10 },
      ].map((h, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 24 24"
          style={{ width: h.size, height: h.size, left: `calc(50% + ${h.x}px)` }}
          className="absolute top-1 z-20 pointer-events-none"
          animate={{
            y: [16, -18],
            opacity: [0, 0.92, 0],
            scale: [0.65, 1.08, 0.75],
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

      {/* Arched Gold-Rimmed Animated Couple Portrait */}
      <motion.div
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 w-full h-full rounded-t-[999px] rounded-b-[24px] p-[4px] bg-gradient-to-b from-[#ebd08e] via-[#c79a44] to-[#dfbd74] shadow-[0_14px_30px_rgba(74,45,95,0.22)]"
      >
        <div className="relative w-full h-full rounded-t-[999px] rounded-b-[20px] overflow-hidden border border-[#fffaf2]/80 bg-[#f6edfb]">
          <motion.img
            src={coupleArtUrl}
            alt="Dinesh and Aarti 3D couple illustration"
            animate={{ scale: [1.0, 1.045, 1.0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-full object-cover object-[50%_26%]"
          />
          {/* Subtle Foil Sheen Sweep */}
          <div className="hidden sm:block pointer-events-none absolute -top-10 -bottom-10 w-16 bg-gradient-to-r from-transparent via-[#fff8e4]/45 to-transparent card-foil-sweep" />
        </div>
      </motion.div>
    </div>
  );
}
