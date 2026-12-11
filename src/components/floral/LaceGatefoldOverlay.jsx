import { useId } from 'react';
import { motion } from 'framer-motion';
import coupleArtUrl from '../../assets/couple-3d.jpg';

/**
 * Generates radial mandala lace cutouts inside an SVG <mask>
 * so the left/right gatefold wings have crisp laser-cut perforations
 * matching the luxury ivory lace invitation style.
 */
function buildMandalaHoles() {
  const holes = [];
  const cx = 0;
  const cy = 350;

  const rings = [
    { r: 58, count: 9, rx: 11, ry: 4.5 },
    { r: 96, count: 13, rx: 13, ry: 5.5 },
    { r: 138, count: 17, rx: 15, ry: 6 },
    { r: 184, count: 21, rx: 16, ry: 6.5 },
    { r: 232, count: 25, rx: 17, ry: 7 },
    { r: 282, count: 29, rx: 16, ry: 6.5 },
  ];

  rings.forEach((ring, rIdx) => {
    for (let i = 0; i < ring.count; i += 1) {
      const ang = -Math.PI * 0.47 + (i / (ring.count - 1)) * Math.PI * 0.94;
      const x = cx + Math.cos(ang) * ring.r;
      const y = cy + Math.sin(ang) * ring.r * 1.18;
      if (x > 8 && x < 248 && y > 14 && y < 686) {
        holes.push({
          type: 'ellipse',
          key: `m-${rIdx}-${i}`,
          x,
          y,
          rx: ring.rx,
          ry: ring.ry,
          deg: (ang * 180) / Math.PI,
        });
        if (rIdx % 2 === 1) {
          const dx = cx + Math.cos(ang) * (ring.r - 19);
          const dy = cy + Math.sin(ang) * (ring.r - 19) * 1.18;
          if (dx > 8 && dx < 248 && dy > 14 && dy < 686) {
            holes.push({
              type: 'circle',
              key: `d-${rIdx}-${i}`,
              x: dx,
              y: dy,
              r: 3.6,
            });
          }
        }
      }
    }
  });

  // Top & bottom corner filigree medallions
  [
    { x: 34, y: 78 },
    { x: 38, y: 622 },
  ].forEach((center, cIdx) => {
    [28, 56, 84].forEach((r, sIdx) => {
      const steps = 8 + sIdx * 4;
      for (let k = 0; k < steps; k += 1) {
        const ang = (k / steps) * Math.PI * 2;
        const x = center.x + Math.cos(ang) * r;
        const y = center.y + Math.sin(ang) * r;
        if (x > 10 && x < 244 && y > 12 && y < 688) {
          holes.push({
            type: 'ellipse',
            key: `c-${cIdx}-${sIdx}-${k}`,
            x,
            y,
            rx: 8.5,
            ry: 3.8,
            deg: (ang * 180) / Math.PI,
          });
        }
      }
    });
  });

  return holes;
}

const LACE_HOLES = buildMandalaHoles();

function LaceWingSVG({ side = 'left', uid }) {
  const isRight = side === 'right';
  const maskId = `lace-wing-mask-${side}-${uid}`;
  const gradId = `lace-paper-grad-${side}-${uid}`;

  // Curved inner wing edge creating diamond top window & arched bottom opening
  const wingPath =
    'M 0 0 L 154 0 Q 108 112 88 202 Q 124 286 250 326 L 250 370 Q 156 462 116 588 Q 96 656 76 700 L 0 700 Z';

  return (
    <svg
      viewBox="0 0 250 700"
      preserveAspectRatio="none"
      className={`w-full h-full drop-shadow-[0_6px_14px_rgba(74,45,95,0.2)] ${
        isRight ? '-scale-x-100' : ''
      }`}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fffdf8" />
          <stop offset="55%" stopColor="#f8efe2" />
          <stop offset="100%" stopColor="#efe2ce" />
        </linearGradient>

        <mask id={maskId}>
          <rect width="250" height="700" fill="#000000" />
          <path d={wingPath} fill="#ffffff" />
          {LACE_HOLES.map((h) =>
            h.type === 'circle' ? (
              <circle key={h.key} cx={h.x} cy={h.y} r={h.r} fill="#000000" />
            ) : (
              <ellipse
                key={h.key}
                cx={h.x}
                cy={h.y}
                rx={h.rx}
                ry={h.ry}
                transform={`rotate(${h.deg} ${h.x} ${h.y})`}
                fill="#000000"
              />
            )
          )}
        </mask>
      </defs>

      <rect width="250" height="700" fill={`url(#${gradId})`} mask={`url(#${maskId})`} />

      {/* Champagne Gold Filigree Trim along scalloped inner contour */}
      <path
        d="M 154 0 Q 108 112 88 202 Q 124 286 250 326 M 250 370 Q 156 462 116 588 Q 96 656 76 700"
        fill="none"
        stroke="#cfa553"
        strokeWidth="2.2"
        strokeOpacity="0.65"
      />
    </svg>
  );
}

function SatinBowSVG({ uid }) {
  const ribbonGrad = `satin-rib-${uid}`;
  const shadeGrad = `satin-shade-${uid}`;
  return (
    <svg viewBox="0 0 360 175" className="w-48 sm:w-64 h-auto overflow-visible drop-shadow-[0_10px_18px_rgba(74,45,95,0.25)]">
      <defs>
        <linearGradient id={ribbonGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fffdf9" />
          <stop offset="45%" stopColor="#f6ebda" />
          <stop offset="100%" stopColor="#e6d4b9" />
        </linearGradient>
        <linearGradient id={shadeGrad} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#eadac0" />
          <stop offset="50%" stopColor="#fffaf1" />
          <stop offset="100%" stopColor="#dcc7a7" />
        </linearGradient>
      </defs>

      {/* Left & Right Diagonal Ribbon Tails */}
      <path
        d="M 164 62 Q 122 106 86 164 L 116 150 L 128 168 Q 148 112 174 68 Z"
        fill={`url(#${ribbonGrad})`}
        stroke="#d5b884"
        strokeWidth="1"
      />
      <path
        d="M 196 62 Q 238 106 274 164 L 244 150 L 232 168 Q 212 112 186 68 Z"
        fill={`url(#${ribbonGrad})`}
        stroke="#d5b884"
        strokeWidth="1"
      />

      {/* Left Sculpted Satin Bow Loop */}
      <path
        d="M 168 50 C 122 10, 52 14, 58 58 C 64 96, 128 88, 168 62 Z"
        fill={`url(#${shadeGrad})`}
        stroke="#d5b884"
        strokeWidth="1.2"
      />
      <path
        d="M 162 54 C 126 30, 82 34, 88 58 C 94 74, 132 70, 162 58 Z"
        fill="#dfd0b8"
        opacity="0.48"
      />

      {/* Right Sculpted Satin Bow Loop */}
      <path
        d="M 192 50 C 238 10, 308 14, 302 58 C 296 96, 232 88, 192 62 Z"
        fill={`url(#${shadeGrad})`}
        stroke="#d5b884"
        strokeWidth="1.2"
      />
      <path
        d="M 198 54 C 234 30, 278 34, 272 58 C 266 74, 228 70, 198 58 Z"
        fill="#dfd0b8"
        opacity="0.48"
      />

      {/* Center Tied Satin Knot */}
      <rect
        x="162"
        y="36"
        width="36"
        height="38"
        rx="13"
        fill={`url(#${ribbonGrad})`}
        stroke="#cfa553"
        strokeWidth="1.2"
      />
      {/* Tiny Pearl-Gold Pin */}
      <circle cx="180" cy="55" r="5" fill="#e7c778" />
    </svg>
  );
}

/**
 * Interactive 3D Laser-Cut Lace Gatefold Overlay matching the ivory lace + satin bow card style.
 * Can auto-open on entrance and be clicked/tapped anytime to toggle or replay.
 */
export default function LaceGatefoldOverlay({
  isOpen,
  onToggle,
  showSideLaceTrim = true,
  windowTitle = 'D & A',
}) {
  const uid = useId().replace(/:/g, '');

  return (
    <>
      {/* Subtle Permanent Scalloped Side Lace Trim after doors open */}
      {showSideLaceTrim && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 flex justify-between overflow-hidden rounded-[inherit]"
        >
          <div className="w-8 sm:w-16 h-full opacity-45">
            <LaceWingSVG side="left" uid={`${uid}-trim`} />
          </div>
          <div className="w-8 sm:w-16 h-full opacity-45">
            <LaceWingSVG side="right" uid={`${uid}-trim`} />
          </div>
        </div>
      )}

      {/* 3D Animated Gatefold Lace Doors + Satin Bow */}
      <div
        className={`perspective-1600 absolute inset-0 z-30 rounded-[inherit] overflow-hidden ${
          isOpen ? 'pointer-events-none' : 'cursor-pointer'
        }`}
        onClick={() => {
          if (!isOpen) onToggle?.();
        }}
      >
        {/* Left Gatefold Lace Wing */}
        <motion.div
          initial={{ rotateY: 0, opacity: 1 }}
          animate={isOpen ? { rotateY: -108, opacity: 0 } : { rotateY: 0, opacity: 1 }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'left center' }}
          className="absolute inset-y-0 left-0 w-1/2 preserve-3d"
        >
          <LaceWingSVG side="left" uid={uid} />
        </motion.div>

        {/* Right Gatefold Lace Wing */}
        <motion.div
          initial={{ rotateY: 0, opacity: 1 }}
          animate={isOpen ? { rotateY: 108, opacity: 0 } : { rotateY: 0, opacity: 1 }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'right center' }}
          className="absolute inset-y-0 right-0 w-1/2 preserve-3d"
        >
          <LaceWingSVG side="right" uid={uid} />
        </motion.div>

        {/* Diamond Peekaboo Couple Portrait Window above Bow (like reference) */}
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          animate={isOpen ? { opacity: 0, scale: 1.15 } : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-x-0 top-[9%] sm:top-[11%] flex flex-col items-center justify-center"
        >
          <div className="relative h-28 w-24 sm:h-36 sm:w-32 rotate-45 rounded-2xl p-[3px] bg-gradient-to-br from-[#ebd08e] via-[#cfa553] to-[#f4dfad] shadow-[0_8px_22px_rgba(74,45,95,0.22)] overflow-hidden">
            <div className="w-full h-full rounded-[13px] overflow-hidden bg-[#f8effc]">
              <img
                src={coupleArtUrl}
                alt={windowTitle}
                className="w-[140%] h-[140%] -rotate-45 -translate-x-[14%] -translate-y-[14%] object-cover object-[50%_24%] max-w-none"
              />
            </div>
          </div>
        </motion.div>

        {/* Horizontal Satin Ribbon Band & Sculpted Bow */}
        <motion.div
          initial={{ opacity: 1, scale: 1, y: 0 }}
          animate={
            isOpen
              ? { opacity: 0, scale: 1.18, y: -14 }
              : { opacity: 1, scale: 1, y: 0 }
          }
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-x-0 top-[44%] flex flex-col items-center justify-center"
        >
          <div className="w-full h-7 sm:h-9 bg-gradient-to-b from-[#fffdf9] via-[#f2e5d0] to-[#e4d2b6] border-y border-[#d5b884]/70 shadow-[0_4px_12px_rgba(74,45,95,0.16)]" />
          <div className="-mt-11 sm:-mt-14">
            <SatinBowSVG uid={uid} />
          </div>
        </motion.div>
      </div>
    </>
  );
}
