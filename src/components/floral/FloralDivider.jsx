import { motion } from 'framer-motion';

export default function FloralDivider({ className = '' }) {
  return (
    <motion.div
      className={`flex items-center justify-center gap-3 my-4 ${className}`}
      initial={{ opacity: 0, scaleX: 0.7 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      <div className="h-[1px] w-14 sm:w-24 gold-shimmer-line" />
      <svg viewBox="0 0 96 36" className="w-20 sm:w-24 h-8 overflow-visible">
        {/* Left Sage Leaves */}
        <ellipse cx="22" cy="18" rx="9" ry="4" transform="rotate(-18 22 18)" fill="#87a28c" />
        <ellipse cx="32" cy="23" rx="7" ry="3.2" transform="rotate(20 32 23)" fill="#a5bda9" />
        {/* Right Sage Leaves */}
        <ellipse cx="74" cy="18" rx="9" ry="4" transform="rotate(18 74 18)" fill="#87a28c" />
        <ellipse cx="64" cy="23" rx="7" ry="3.2" transform="rotate(-20 64 23)" fill="#a5bda9" />
        {/* Golden Flourish */}
        <path
          d="M 10 18 Q 28 12 48 18 Q 68 12 86 18"
          fill="none"
          stroke="#c89e4c"
          strokeWidth="1.2"
        />
        {/* Center Lavender Blossom */}
        <circle cx="48" cy="18" r="8" fill="#d3b0ec" />
        <circle cx="48" cy="18" r="5" fill="#efe1fa" />
        <circle cx="48" cy="18" r="2.2" fill="#cfa553" />
      </svg>
      <div className="h-[1px] w-14 sm:w-24 gold-shimmer-line" />
    </motion.div>
  );
}
