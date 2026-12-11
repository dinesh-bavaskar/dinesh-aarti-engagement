import { useId, useMemo } from 'react';
import { motion } from 'framer-motion';
import coupleArtUrl from '../../assets/couple-3d.jpg';

let cachedLaceUrl = null;

/**
 * Generates and caches a crisp laser-cut mandala lace wing image once at runtime.
 * Replacing 600+ live SVG <mask> primitives with a single cached raster texture
 * keeps mobile scrolling buttery smooth at 60fps.
 */
function getLaceWingDataUrl() {
  if (cachedLaceUrl) return cachedLaceUrl;
  if (typeof document === 'undefined') return '';

  const w = 360;
  const h = 980;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // 1. Draw sculpted ivory wing silhouette
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(w * 0.62, 0);
  ctx.quadraticCurveTo(w * 0.42, h * 0.16, w * 0.35, h * 0.29);
  ctx.quadraticCurveTo(w * 0.49, h * 0.41, w, h * 0.465);
  ctx.lineTo(w, h * 0.525);
  ctx.quadraticCurveTo(w * 0.62, h * 0.66, w * 0.46, h * 0.84);
  ctx.quadraticCurveTo(w * 0.38, h * 0.94, w * 0.3, h);
  ctx.lineTo(0, h);
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#fffdf8');
  grad.addColorStop(0.55, '#f8efe2');
  grad.addColorStop(1, '#efe2ce');
  ctx.fillStyle = grad;
  ctx.fill();

  // 2. Punch laser-cut filigree mandala perforations cleanly via destination-out
  ctx.save();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = '#000000';

  const punchEllipse = (cx, cy, rx, ry, angle) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const punchCircle = (cx, cy, r) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  };

  const rings = [
    { r: 80, count: 9, rx: 15, ry: 6 },
    { r: 132, count: 13, rx: 18, ry: 7.5 },
    { r: 188, count: 17, rx: 20, ry: 8.5 },
    { r: 250, count: 21, rx: 22, ry: 9 },
    { r: 315, count: 25, rx: 23, ry: 9.5 },
    { r: 382, count: 29, rx: 22, ry: 8.5 },
  ];

  rings.forEach((ring, rIdx) => {
    for (let i = 0; i < ring.count; i += 1) {
      const ang = -Math.PI * 0.47 + (i / (ring.count - 1)) * Math.PI * 0.94;
      const x = Math.cos(ang) * ring.r;
      const y = h * 0.495 + Math.sin(ang) * ring.r * 1.18;
      if (x > 10 && x < w - 12 && y > 16 && y < h - 16) {
        punchEllipse(x, y, ring.rx, ring.ry, ang);
        if (rIdx % 2 === 1) {
          const dx = Math.cos(ang) * (ring.r - 25);
          const dy = h * 0.495 + Math.sin(ang) * (ring.r - 25) * 1.18;
          if (dx > 10 && dx < w - 12 && dy > 16 && dy < h - 16) {
            punchCircle(dx, dy, 4.8);
          }
        }
      }
    }
  });

  [
    { x: 48, y: 112 },
    { x: 52, y: h - 112 },
  ].forEach((center) => {
    [38, 76, 114].forEach((r, sIdx) => {
      const steps = 8 + sIdx * 4;
      for (let k = 0; k < steps; k += 1) {
        const ang = (k / steps) * Math.PI * 2;
        const x = center.x + Math.cos(ang) * r;
        const y = center.y + Math.sin(ang) * r;
        if (x > 12 && x < w - 16 && y > 14 && y < h - 14) {
          punchEllipse(x, y, 11, 5, ang);
        }
      }
    });
  });

  ctx.restore();

  // 3. Champagne gold inner edge filigree trim
  ctx.strokeStyle = 'rgba(207, 165, 83, 0.7)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(w * 0.62, 0);
  ctx.quadraticCurveTo(w * 0.42, h * 0.16, w * 0.35, h * 0.29);
  ctx.quadraticCurveTo(w * 0.49, h * 0.41, w, h * 0.465);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(w, h * 0.525);
  ctx.quadraticCurveTo(w * 0.62, h * 0.66, w * 0.46, h * 0.84);
  ctx.quadraticCurveTo(w * 0.38, h * 0.94, w * 0.3, h);
  ctx.stroke();

  cachedLaceUrl = canvas.toDataURL('image/png');
  return cachedLaceUrl;
}

function LaceWingImage({ side = 'left', laceSrc }) {
  const isRight = side === 'right';
  return (
    <img
      src={laceSrc}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`w-full h-full object-fill select-none pointer-events-none ${
        isRight ? '-scale-x-100' : ''
      }`}
    />
  );
}

function SatinBowSVG({ uid }) {
  const ribbonGrad = `satin-rib-${uid}`;
  const shadeGrad = `satin-shade-${uid}`;
  return (
    <svg viewBox="0 0 360 175" className="w-48 sm:w-64 h-auto overflow-visible">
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
      <circle cx="180" cy="55" r="5" fill="#e7c778" />
    </svg>
  );
}

/**
 * Interactive 3D Laser-Cut Lace Gatefold Overlay matching the ivory lace + satin bow card style.
 */
export default function LaceGatefoldOverlay({
  isOpen,
  onToggle,
  showSideLaceTrim = true,
  windowTitle = 'D & A',
}) {
  const uid = useId().replace(/:/g, '');
  const laceSrc = useMemo(() => getLaceWingDataUrl(), []);

  return (
    <>
      {/* Subtle Scalloped Side Lace Trim after doors open */}
      {showSideLaceTrim && laceSrc && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 flex justify-between overflow-hidden rounded-[inherit]"
        >
          <div className="w-8 sm:w-16 h-full opacity-45">
            <LaceWingImage side="left" laceSrc={laceSrc} />
          </div>
          <div className="w-8 sm:w-16 h-full opacity-45">
            <LaceWingImage side="right" laceSrc={laceSrc} />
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
          style={{ transformOrigin: 'left center', willChange: 'transform, opacity' }}
          className="absolute inset-y-0 left-0 w-1/2 preserve-3d"
        >
          {laceSrc && <LaceWingImage side="left" laceSrc={laceSrc} />}
        </motion.div>

        {/* Right Gatefold Lace Wing */}
        <motion.div
          initial={{ rotateY: 0, opacity: 1 }}
          animate={isOpen ? { rotateY: 108, opacity: 0 } : { rotateY: 0, opacity: 1 }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'right center', willChange: 'transform, opacity' }}
          className="absolute inset-y-0 right-0 w-1/2 preserve-3d"
        >
          {laceSrc && <LaceWingImage side="right" laceSrc={laceSrc} />}
        </motion.div>

        {/* Diamond Peekaboo Couple Portrait Window above Bow */}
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
