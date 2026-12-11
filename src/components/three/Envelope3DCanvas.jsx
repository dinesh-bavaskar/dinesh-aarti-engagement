import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import coupleArtUrl from '../../assets/couple-3d.jpg';

function createInnerCardTexture(coupleImage) {
  const w = 1024;
  const h = 1434;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Warm Ivory Cardstock Background
  const bg = ctx.createRadialGradient(w / 2, 420, 60, w / 2, h / 2, 900);
  bg.addColorStop(0, '#fffefb');
  bg.addColorStop(0.65, '#fbf5ea');
  bg.addColorStop(1, '#f0e4d2');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle gold foil border frames
  ctx.strokeStyle = '#c9a050';
  ctx.lineWidth = 4;
  ctx.strokeRect(32, 32, w - 64, h - 64);
  ctx.strokeStyle = 'rgba(201, 160, 80, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 48, w - 96, h - 96);

  // Delicate sparkle glints above diamond window (like reference)
  const glints = [
    [512, 118, 5],
    [475, 136, 3.5],
    [548, 136, 3.5],
    [438, 164, 4],
    [586, 164, 4],
    [495, 162, 2.8],
    [530, 162, 2.8],
    [402, 200, 3],
    [622, 200, 3],
  ];
  glints.forEach(([gx, gy, gr]) => {
    ctx.fillStyle = 'rgba(218, 182, 102, 0.72)';
    ctx.beginPath();
    ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.fill();
  });

  // Top-Center Diamond / Arch Window for Couple Illustration
  if (coupleImage) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(512, 185);
    ctx.quadraticCurveTo(715, 315, 725, 435);
    ctx.quadraticCurveTo(705, 575, 512, 680);
    ctx.quadraticCurveTo(319, 575, 299, 435);
    ctx.quadraticCurveTo(309, 315, 512, 185);
    ctx.closePath();
    ctx.clip();

    const imgW = coupleImage.width || 900;
    const imgH = coupleImage.height || 1200;
    ctx.drawImage(
      coupleImage,
      imgW * 0.14,
      imgH * 0.13,
      imgW * 0.72,
      imgH * 0.56,
      275,
      180,
      474,
      505
    );
    ctx.restore();

    // Fine gold trim around window
    ctx.strokeStyle = 'rgba(196, 152, 68, 0.85)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(512, 185);
    ctx.quadraticCurveTo(715, 315, 725, 435);
    ctx.quadraticCurveTo(705, 575, 512, 680);
    ctx.quadraticCurveTo(319, 575, 299, 435);
    ctx.quadraticCurveTo(309, 315, 512, 185);
    ctx.closePath();
    ctx.stroke();
  }

  // Lower Invitation Typography (peeks gracefully through lace when closed, crisp when open)
  ctx.textAlign = 'center';

  ctx.fillStyle = '#8b6624';
  ctx.font = '600 22px Georgia, serif';
  ctx.fillText('ENGAGEMENT INVITATION', 512, 785);

  ctx.fillStyle = '#311f3d';
  ctx.font = 'italic 68px Georgia, serif';
  ctx.fillText('Dinesh  &  Aarti', 512, 875);

  ctx.fillStyle = '#6c5080';
  ctx.font = 'italic 23px Georgia, serif';
  ctx.fillText('With hearts full of Joy and Love', 512, 938);

  // Reference-inspired balanced date trio: TUESDAY | 15 DECEMBER 2026 | 12:00 PM
  ctx.fillStyle = '#8b6624';
  ctx.font = '600 44px Georgia, serif';
  ctx.fillText('15TH', 512, 1028);

  ctx.fillStyle = '#311f3d';
  ctx.font = '600 26px Georgia, serif';
  ctx.fillText('DECEMBER', 512, 1068);
  ctx.font = '600 24px Georgia, serif';
  ctx.fillText('2026', 512, 1102);

  // Vertical Hairline Dividers
  ctx.strokeStyle = 'rgba(196, 152, 68, 0.65)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(355, 1002);
  ctx.lineTo(355, 1104);
  ctx.moveTo(669, 1002);
  ctx.lineTo(669, 1104);
  ctx.stroke();

  ctx.fillStyle = '#5f4672';
  ctx.font = '600 20px Georgia, serif';
  ctx.fillText('TUESDAY', 255, 1062);
  ctx.fillText('12:00 PM', 768, 1062);

  ctx.fillStyle = '#311f3d';
  ctx.font = '600 23px Georgia, serif';
  ctx.fillText('SHREE GAJANAN MAHARAJ JANMSTAN', 512, 1185);
  ctx.fillStyle = '#563d67';
  ctx.font = '500 21px Georgia, serif';
  ctx.fillText('PRATISHTHAN SHREESHRETRA THAD', 512, 1222);

  ctx.fillStyle = '#8b6624';
  ctx.font = 'italic 26px Georgia, serif';
  ctx.fillText('Joy & Blessings to Follow', 512, 1300);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Generates high-res laser-cut lace gatefold door color & alpha textures.
 * Left door has outer hinge at x = 0 and center seam at x = w.
 * Mirroring horizontally creates the exact symmetrical Right door.
 */
function createLaceDoorTextures(mirror = false) {
  const w = 512;
  const h = 1434;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = w;
  colorCanvas.height = h;
  const cCtx = colorCanvas.getContext('2d');

  const alphaCanvas = document.createElement('canvas');
  alphaCanvas.width = w;
  alphaCanvas.height = h;
  const aCtx = alphaCanvas.getContext('2d');

  // Black background on alpha = transparent cutout
  aCtx.fillStyle = '#000000';
  aCtx.fillRect(0, 0, w, h);

  const drawSymmetricalLace = (ctx, isAlpha) => {
    ctx.save();
    if (mirror) {
      ctx.translate(w, 0);
      ctx.scale(-1, 1);
    }

    // 1. Base curved wing silhouette (creates top diamond window & lower text arch)
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w * 0.62, 0);
    // Top-center diamond peekaboo cutout sweeping down to waist
    ctx.quadraticCurveTo(w * 0.42, h * 0.16, w * 0.34, h * 0.29);
    ctx.quadraticCurveTo(w * 0.48, h * 0.41, w, h * 0.465);
    // Waist seam
    ctx.lineTo(w, h * 0.525);
    // Lower graceful arch revealing date & venue
    ctx.quadraticCurveTo(w * 0.62, h * 0.66, w * 0.46, h * 0.84);
    ctx.quadraticCurveTo(w * 0.38, h * 0.94, w * 0.3, h);
    ctx.lineTo(0, h);
    ctx.closePath();

    if (isAlpha) {
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    } else {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#fffcf5');
      grad.addColorStop(0.5, '#f8f0e4');
      grad.addColorStop(1, '#f3e8d7');
      ctx.fillStyle = grad;
      ctx.fill();
    }

    // Helper to punch laser-cut holes (black in alpha, subtle ivory shadow border in color)
    const punchCircle = (cx, cy, r) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      if (isAlpha) {
        ctx.fillStyle = '#000000';
        ctx.fill();
      } else {
        ctx.strokeStyle = 'rgba(182, 152, 108, 0.35)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    };

    const punchPetal = (cx, cy, rx, ry, rot) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      if (isAlpha) {
        ctx.fillStyle = '#000000';
        ctx.fill();
      } else {
        ctx.strokeStyle = 'rgba(188, 158, 114, 0.32)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      ctx.restore();
    };

    // 2. Central Mandala Lace Rings radiating from outer waist (0, h*0.495)
    const mandalaRings = [
      { radius: 95, count: 10, rx: 16, ry: 7 },
      { radius: 155, count: 14, rx: 19, ry: 8 },
      { radius: 220, count: 18, rx: 22, ry: 9 },
      { radius: 290, count: 22, rx: 24, ry: 9.5 },
      { radius: 365, count: 26, rx: 25, ry: 10 },
      { radius: 445, count: 30, rx: 24, ry: 9 },
    ];

    mandalaRings.forEach((ring, rIdx) => {
      for (let i = 0; i < ring.count; i += 1) {
        const angle = -Math.PI * 0.48 + (i / (ring.count - 1)) * Math.PI * 0.96;
        const px = Math.cos(angle) * ring.radius;
        const py = h * 0.495 + Math.sin(angle) * ring.radius * 1.15;
        if (px > 12 && px < w - 16 && py > 20 && py < h - 20) {
          punchPetal(px, py, ring.rx, ring.ry, angle);
          if (rIdx % 2 === 1) {
            const dotX = Math.cos(angle) * (ring.radius - 28);
            const dotY = h * 0.495 + Math.sin(angle) * (ring.radius - 28) * 1.15;
            if (dotX > 10) punchCircle(dotX, dotY, 6.5);
          }
        }
      }
    });

    // 3. Upper & Lower Corner Filigree Lace Clusters
    [
      { cx: 55, cy: 145 },
      { cx: 65, cy: 1285 },
    ].forEach(({ cx, cy }) => {
      for (let ring = 45; ring <= 155; ring += 36) {
        const steps = Math.floor(ring / 9);
        for (let k = 0; k < steps; k += 1) {
          const ang = (k / steps) * Math.PI * 2;
          const x = cx + Math.cos(ang) * ring;
          const y = cy + Math.sin(ang) * ring;
          if (x > 14 && x < w - 20 && y > 18 && y < h - 18) {
            punchPetal(x, y, 12, 5.5, ang);
          }
        }
      }
    });

    // 4. Fine Champagne-Gold Embossed Flourish Lines on Color Map
    if (!isAlpha) {
      ctx.strokeStyle = 'rgba(205, 168, 92, 0.55)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(w * 0.62, 0);
      ctx.quadraticCurveTo(w * 0.42, h * 0.16, w * 0.34, h * 0.29);
      ctx.quadraticCurveTo(w * 0.48, h * 0.41, w, h * 0.465);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(w, h * 0.525);
      ctx.quadraticCurveTo(w * 0.62, h * 0.66, w * 0.46, h * 0.84);
      ctx.quadraticCurveTo(w * 0.38, h * 0.94, w * 0.3, h);
      ctx.stroke();

      // Tiny scalloped dots along inner edge
      for (let t = 0; t <= 1; t += 0.04) {
        const yTop = t * h * 0.465;
        const xTop =
          t < 0.62
            ? w * (0.62 - 0.28 * Math.sin((t / 0.62) * Math.PI * 0.5))
            : w * (0.34 + 0.66 * Math.pow((t - 0.62) / 0.38, 1.3));
        ctx.fillStyle = 'rgba(255, 250, 240, 0.95)';
        ctx.beginPath();
        ctx.arc(xTop, yTop, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  };

  drawSymmetricalLace(aCtx, true);
  drawSymmetricalLace(cCtx, false);

  const mapTex = new THREE.CanvasTexture(colorCanvas);
  mapTex.colorSpace = THREE.SRGBColorSpace;
  mapTex.anisotropy = 8;

  const alphaTex = new THREE.CanvasTexture(alphaCanvas);
  alphaTex.anisotropy = 8;

  return { mapTex, alphaTex };
}

function createBowLoopGeometry(side = 1) {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(side * 0.38, 0.16, 0.12),
    new THREE.Vector3(side * 0.58, 0.05, 0.06),
    new THREE.Vector3(side * 0.44, -0.14, 0.09),
    new THREE.Vector3(0, -0.02, 0.01),
  ]);
  return new THREE.TubeGeometry(curve, 36, 0.095, 16, false);
}

function createBowTailGeometry(side = 1) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(side * 0.14, -0.02);
  shape.quadraticCurveTo(side * 0.42, -0.45, side * 0.56, -0.92);
  shape.lineTo(side * 0.34, -0.82);
  shape.lineTo(side * 0.24, -0.95);
  shape.quadraticCurveTo(side * 0.15, -0.45, 0, -0.08);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.018,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.005,
    bevelSegments: 2,
  });
  return geo;
}

function SealBurstParticles({ isOpening }) {
  const pointsRef = useRef(null);
  const count = 48;

  const { geo, velocities } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const vels = [];
    for (let i = 0; i < count; i += 1) {
      const ang = (i / count) * Math.PI * 2 + Math.random() * 0.3;
      const spd = 0.9 + Math.random() * 1.45;
      positions[i * 3] = 0;
      positions[i * 3 + 1] = 0.02;
      positions[i * 3 + 2] = 0.18;
      vels.push({
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd + 0.3,
        vz: 0.45 + Math.random() * 0.9,
      });
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return { geo: g, velocities: vels };
  }, []);

  const burstTimeRef = useRef(0);

  useEffect(() => () => geo.dispose(), [geo]);

  useFrame((_, delta) => {
    if (!isOpening || !pointsRef.current) return;
    burstTimeRef.current = Math.min(1.6, burstTimeRef.current + delta);
    const t = burstTimeRef.current;
    const pos = pointsRef.current.geometry.attributes.position;
    for (let i = 0; i < count; i += 1) {
      pos.setXYZ(
        i,
        velocities[i].vx * t,
        0.02 + velocities[i].vy * t - 0.5 * t * t,
        0.18 + velocities[i].vz * t
      );
    }
    pos.needsUpdate = true;
    pointsRef.current.material.opacity = Math.max(0, 1 - t / 1.45);
  });

  if (!isOpening) return null;

  return (
    <points ref={pointsRef} geometry={geo}>
      <pointsMaterial
        color="#f5d88f"
        size={0.09}
        transparent
        opacity={1}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function LaceGatefoldCardRig({ isOpening, onOpenComplete, onCardClick }) {
  const rootRef = useRef(null);
  const leftDoorRef = useRef(null);
  const rightDoorRef = useRef(null);
  const ribbonRef = useRef(null);
  const innerCardRef = useRef(null);
  const progressRef = useRef(0);
  const completedRef = useRef(false);
  const pointerTarget = useRef({ x: 0, y: 0 });
  const { size, camera } = useThree();

  const coupleTex = useTexture(coupleArtUrl);

  const cardWidth = 2.8;
  const cardHeight = 3.92;
  const doorWidth = cardWidth / 2;

  const innerTex = useMemo(() => createInnerCardTexture(coupleTex.image), [coupleTex.image]);
  const leftLace = useMemo(() => createLaceDoorTextures(false), []);
  const rightLace = useMemo(() => createLaceDoorTextures(true), []);

  const leftLoopGeo = useMemo(() => createBowLoopGeometry(-1), []);
  const rightLoopGeo = useMemo(() => createBowLoopGeometry(1), []);
  const leftTailGeo = useMemo(() => createBowTailGeometry(-1), []);
  const rightTailGeo = useMemo(() => createBowTailGeometry(1), []);

  useEffect(() => {
    return () => {
      innerTex.dispose();
      leftLace.mapTex.dispose();
      leftLace.alphaTex.dispose();
      rightLace.mapTex.dispose();
      rightLace.alphaTex.dispose();
      leftLoopGeo.dispose();
      rightLoopGeo.dispose();
      leftTailGeo.dispose();
      rightTailGeo.dispose();
    };
  }, [innerTex, leftLace, rightLace, leftLoopGeo, rightLoopGeo, leftTailGeo, rightTailGeo]);

  const responsiveScale = size.width < 460 ? 0.68 : size.width < 768 ? 0.8 : 0.94;

  useFrame((state, delta) => {
    const { pointer, clock } = state;
    const t = clock.elapsedTime;

    if (!isOpening) {
      pointerTarget.current.x = THREE.MathUtils.lerp(
        pointerTarget.current.x,
        pointer.y * 0.1,
        delta * 4
      );
      pointerTarget.current.y = THREE.MathUtils.lerp(
        pointerTarget.current.y,
        pointer.x * 0.18,
        delta * 4
      );
      if (rootRef.current) {
        rootRef.current.rotation.x = pointerTarget.current.x + Math.sin(t * 0.8) * 0.025;
        rootRef.current.rotation.y = pointerTarget.current.y + Math.cos(t * 0.65) * 0.05;
      }
      return;
    }

    // Advance 3D gatefold opening timeline (~2.4s)
    progressRef.current = Math.min(1, progressRef.current + delta * 0.42);
    const p = progressRef.current;

    // Gentle camera push-in as doors part
    camera.position.z = THREE.MathUtils.lerp(6.4, 5.35, Math.min(1, p * 1.1));

    // Stage 1: Satin ribbon & bow untie forward and dissolve (0 -> 0.32)
    if (ribbonRef.current) {
      const ribP = THREE.MathUtils.clamp(p / 0.32, 0, 1);
      const easedRib = 1 - Math.pow(1 - ribP, 3);
      ribbonRef.current.position.z = 0.085 + easedRib * 0.72;
      ribbonRef.current.position.y = 0.02 + easedRib * 0.18;
      ribbonRef.current.scale.setScalar(1 + easedRib * 0.18);
      ribbonRef.current.traverse((obj) => {
        if (obj.material) {
          obj.material.transparent = true;
          obj.material.opacity = 1 - easedRib;
        }
      });
      ribbonRef.current.visible = ribP < 0.98;
    }

    // Stage 2: Left & Right Lace Gatefold Doors swing open in 3D (0.18 -> 0.78)
    const doorP = THREE.MathUtils.clamp((p - 0.18) / 0.6, 0, 1);
    const easedDoor =
      doorP < 0.5
        ? 4 * doorP * doorP * doorP
        : 1 - Math.pow(-2 * doorP + 2, 3) / 2;

    if (leftDoorRef.current) {
      leftDoorRef.current.rotation.y = -easedDoor * Math.PI * 0.72;
    }
    if (rightDoorRef.current) {
      rightDoorRef.current.rotation.y = easedDoor * Math.PI * 0.72;
    }

    // Stage 3: Inner Invitation Card glides smoothly forward (0.45 -> 1.0)
    if (innerCardRef.current && rootRef.current) {
      const cardP = THREE.MathUtils.clamp((p - 0.45) / 0.55, 0, 1);
      const easedCard = 1 - Math.pow(1 - cardP, 3);
      innerCardRef.current.position.z = easedCard * 0.85;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, 0, delta * 5);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, 0, delta * 5);
    }

    if (p >= 1 && !completedRef.current) {
      completedRef.current = true;
      onOpenComplete?.();
    }
  });

  return (
    <Float
      speed={isOpening ? 0.45 : 1.75}
      rotationIntensity={isOpening ? 0.03 : 0.12}
      floatIntensity={isOpening ? 0.06 : 0.3}
    >
      <group
        ref={rootRef}
        scale={responsiveScale}
        onClick={(e) => {
          e.stopPropagation();
          onCardClick?.();
        }}
        onPointerOver={() => {
          document.body.style.cursor = isOpening ? 'default' : 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'default';
        }}
      >
        {/* Inner Invitation Card & Backing */}
        <group ref={innerCardRef}>
          <mesh position={[0, 0, -0.02]}>
            <boxGeometry args={[cardWidth, cardHeight, 0.03]} />
            <meshStandardMaterial color="#f5ebdc" roughness={0.65} metalness={0.05} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <planeGeometry args={[cardWidth - 0.02, cardHeight - 0.02]} />
            <meshStandardMaterial map={innerTex} roughness={0.5} metalness={0.04} />
          </mesh>
        </group>

        {/* LEFT LASER-CUT LACE GATEFOLD DOOR (hinged at x = -cardWidth/2) */}
        <group ref={leftDoorRef} position={[-cardWidth / 2, 0, 0.032]}>
          <mesh position={[doorWidth / 2, 0, 0]}>
            <planeGeometry args={[doorWidth, cardHeight]} />
            <meshStandardMaterial
              map={leftLace.mapTex}
              alphaMap={leftLace.alphaTex}
              alphaTest={0.38}
              transparent
              roughness={0.62}
              metalness={0.06}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>

        {/* RIGHT LASER-CUT LACE GATEFOLD DOOR (hinged at x = +cardWidth/2) */}
        <group ref={rightDoorRef} position={[cardWidth / 2, 0, 0.034]}>
          <mesh position={[-doorWidth / 2, 0, 0]}>
            <planeGeometry args={[doorWidth, cardHeight]} />
            <meshStandardMaterial
              map={rightLace.mapTex}
              alphaMap={rightLace.alphaTex}
              alphaTest={0.38}
              transparent
              roughness={0.62}
              metalness={0.06}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>

        {/* 3D CHAMPAGNE-IVORY SATIN RIBBON & TIED BOW */}
        <group ref={ribbonRef} position={[0, 0.02, 0.085]}>
          {/* Horizontal Satin Wrap Band */}
          <mesh position={[0, 0, -0.02]}>
            <boxGeometry args={[cardWidth + 0.06, 0.25, 0.022]} />
            <meshPhysicalMaterial
              color="#faf1e2"
              roughness={0.32}
              metalness={0.04}
              sheen={0.85}
              sheenColor="#ffffff"
            />
          </mesh>

          {/* Left & Right Bow Loops */}
          <mesh geometry={leftLoopGeo} scale={[1.1, 1.35, 0.72]}>
            <meshPhysicalMaterial
              color="#fdf6ea"
              roughness={0.28}
              metalness={0.05}
              sheen={0.9}
              sheenColor="#ffffff"
            />
          </mesh>
          <mesh geometry={rightLoopGeo} scale={[1.1, 1.35, 0.72]}>
            <meshPhysicalMaterial
              color="#fdf6ea"
              roughness={0.28}
              metalness={0.05}
              sheen={0.9}
              sheenColor="#ffffff"
            />
          </mesh>

          {/* Hanging Diagonal Satin Tails */}
          <mesh geometry={leftTailGeo} position={[-0.04, -0.05, 0.01]} rotation={[0.06, 0, -0.08]}>
            <meshPhysicalMaterial
              color="#f8eedc"
              roughness={0.32}
              sheen={0.85}
              sheenColor="#ffffff"
            />
          </mesh>
          <mesh geometry={rightTailGeo} position={[0.04, -0.05, 0.01]} rotation={[0.06, 0, 0.08]}>
            <meshPhysicalMaterial
              color="#f8eedc"
              roughness={0.32}
              sheen={0.85}
              sheenColor="#ffffff"
            />
          </mesh>

          {/* Center Tied Satin Knot */}
          <mesh position={[0, 0, 0.055]} scale={[1.22, 0.96, 0.66]}>
            <sphereGeometry args={[0.135, 24, 24]} />
            <meshPhysicalMaterial
              color="#fff8ee"
              roughness={0.28}
              sheen={0.9}
              sheenColor="#ffffff"
            />
          </mesh>

          {/* Tiny Pearl-Gold Brooch Pin on Knot */}
          <mesh position={[0, 0, 0.135]}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshStandardMaterial color="#e7c677" roughness={0.22} metalness={0.86} />
          </mesh>
        </group>

        <SealBurstParticles isOpening={isOpening} />
      </group>
    </Float>
  );
}

export default function Envelope3DCanvas({ isOpening, onOpenComplete, onEnvelopeClick }) {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <div className="w-full h-full">
      <Canvas
        dpr={isMobile ? 1 : [1, 1.5]}
        camera={{ position: [0, 0.04, 6.15], fov: 42 }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <ambientLight intensity={1.35} color="#fff8f3" />
        <directionalLight position={[4, 6, 6]} intensity={1.65} color="#fff1dc" />
        <directionalLight position={[-4, 1, 5]} intensity={0.85} color="#e7d1f7" />
        <pointLight position={[0, 1.2, 3.6]} intensity={1.1} color="#f8e3b4" />

        <Suspense fallback={null}>
          <LaceGatefoldCardRig
            isOpening={isOpening}
            onOpenComplete={onOpenComplete}
            onCardClick={onEnvelopeClick}
          />
        </Suspense>

        <Sparkles
          count={isMobile ? 28 : 54}
          scale={[6.5, 5.5, 3]}
          size={2.8}
          speed={0.5}
          color="#e5c174"
          opacity={0.85}
        />
      </Canvas>
    </div>
  );
}
