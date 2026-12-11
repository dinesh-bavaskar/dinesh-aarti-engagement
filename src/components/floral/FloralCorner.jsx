import { motion } from 'framer-motion';

const POSITION_CLASSES = {
  'top-left': 'top-0 left-0 rotate-0',
  'top-right': 'top-0 right-0 -scale-x-100',
  'bottom-left': 'bottom-0 left-0 -scale-y-100',
  'bottom-right': 'bottom-0 right-0 scale-x-[-1] scale-y-[-1]',
};

export default function FloralCorner({ position = 'top-left', className = '', delay = 0 }) {
  const posClass = POSITION_CLASSES[position] || POSITION_CLASSES['top-left'];

  return (
    <motion.div
      className={`pointer-events-none select-none absolute ${posClass} ${className}`}
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.88 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.svg
        viewBox="0 0 220 220"
        className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 overflow-visible drop-shadow-[0_6px_14px_rgba(74,45,95,0.1)]"
        animate={{ rotate: [0, 1.4, -0.8, 0], y: [0, -2, 1, 0] }}
        transition={{
          duration: 7 + delay * 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <defs>
          <radialGradient id={`lavenderRose-${position}`} cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#f8f1fd" />
            <stop offset="55%" stopColor="#d7b4ec" />
            <stop offset="100%" stopColor="#9f6fc2" />
          </radialGradient>
          <radialGradient id={`lavenderBud-${position}`} cx="45%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fcf9ff" />
            <stop offset="65%" stopColor="#dfc4f2" />
            <stop offset="100%" stopColor="#9462b8" />
          </radialGradient>
          <linearGradient id={`sageLeaf-${position}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#b9ccb9" />
            <stop offset="55%" stopColor="#85a18b" />
            <stop offset="100%" stopColor="#5a7760" />
          </linearGradient>
          <linearGradient id={`goldStem-${position}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e8cd8b" />
            <stop offset="100%" stopColor="#b28637" />
          </linearGradient>
        </defs>

        {/* Delicate Golden Filigree Stems */}
        <path
          d="M 14 176 Q 28 104 72 68 Q 112 34 182 20"
          fill="none"
          stroke={`url(#goldStem-${position})`}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M 24 140 Q 42 108 66 96"
          fill="none"
          stroke={`url(#goldStem-${position})`}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M 88 58 Q 114 54 140 62"
          fill="none"
          stroke={`url(#goldStem-${position})`}
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Sage Eucalyptus Leaves */}
        <g opacity="0.92">
          <ellipse
            cx="32"
            cy="144"
            rx="11"
            ry="23"
            transform="rotate(-28 32 144)"
            fill={`url(#sageLeaf-${position})`}
          />
          <ellipse
            cx="50"
            cy="118"
            rx="10"
            ry="22"
            transform="rotate(-48 50 118)"
            fill={`url(#sageLeaf-${position})`}
          />
          <ellipse
            cx="118"
            cy="42"
            rx="22"
            ry="10"
            transform="rotate(-14 118 42)"
            fill={`url(#sageLeaf-${position})`}
          />
          <ellipse
            cx="154"
            cy="30"
            rx="19"
            ry="8.5"
            transform="rotate(-6 154 30)"
            fill={`url(#sageLeaf-${position})`}
          />
          <ellipse
            cx="84"
            cy="88"
            rx="9"
            ry="18"
            transform="rotate(35 84 88)"
            fill="#9cb5a1"
          />
          <ellipse
            cx="126"
            cy="66"
            rx="16"
            ry="8"
            transform="rotate(18 126 66)"
            fill="#9cb5a1"
          />
        </g>

        {/* Golden Botanical Berries */}
        <circle cx="176" cy="22" r="3.4" fill="#d4af64" />
        <circle cx="164" cy="40" r="2.6" fill="#e5c784" />
        <circle cx="22" cy="170" r="3" fill="#d4af64" />
        <circle cx="42" cy="158" r="2.2" fill="#e5c784" />

        {/* Secondary Lavender Rose */}
        <g transform="translate(88, 36)">
          <circle cx="0" cy="0" r="19" fill={`url(#lavenderBud-${position})`} />
          <path
            d="M -10 -4 Q 0 -14 10 -4 Q 6 8 -6 8 Z"
            fill="#efe1fa"
            opacity="0.8"
          />
          <path
            d="M -6 -2 Q 0 -8 6 -1 Q 3 5 -4 4 Z"
            fill="#9867bc"
            opacity="0.72"
          />
        </g>

        {/* Small Lilac Bud */}
        <g transform="translate(36, 98)">
          <circle cx="0" cy="0" r="14" fill={`url(#lavenderBud-${position})`} />
          <path
            d="M -6 -3 Q 0 -10 6 -3 Q 4 5 -4 5 Z"
            fill="#f7effd"
            opacity="0.84"
          />
        </g>

        {/* Hero Lavender-Orchid Garden Rose */}
        <g transform="translate(48, 52)">
          <circle cx="-11" cy="8" r="16" fill="#e6cff6" opacity="0.92" />
          <circle cx="12" cy="7" r="15" fill="#d9b9ef" opacity="0.92" />
          <circle cx="0" cy="-10" r="16" fill="#f2e6fc" opacity="0.94" />
          <circle cx="0" cy="0" r="21" fill={`url(#lavenderRose-${position})`} />
          <path
            d="M -12 -5 C -8 -16, 10 -16, 13 -4 C 14 7, 2 13, -8 9 C -14 6, -15 -1, -12 -5 Z"
            fill="#ebd8f9"
            opacity="0.78"
          />
          <path
            d="M -6 -2 C -3 -9, 6 -9, 7 -2 C 7 4, 0 7, -5 4 C -8 2, -8 -1, -6 -2 Z"
            fill="#8b59b0"
            opacity="0.75"
          />
          <circle cx="0" cy="0" r="3.5" fill="#e5be70" opacity="0.78" />
        </g>
      </motion.svg>
    </motion.div>
  );
}
