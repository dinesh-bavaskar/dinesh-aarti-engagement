import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function createPetalGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.14, 0.08, 0.19, 0.28, 0.09, 0.42);
  shape.bezierCurveTo(0.03, 0.48, -0.03, 0.48, -0.09, 0.42);
  shape.bezierCurveTo(-0.19, 0.28, -0.14, 0.08, 0, 0);

  const geo = new THREE.ShapeGeometry(shape, 8);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const cup = x * x * 1.45 + Math.sin(y * Math.PI * 2.1) * 0.035;
    pos.setZ(i, cup);
  }
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

function createBlossomGeometry() {
  const shape = new THREE.Shape();
  const petals = 5;
  for (let i = 0; i < petals; i += 1) {
    const a1 = (i / petals) * Math.PI * 2;
    const aMid = ((i + 0.5) / petals) * Math.PI * 2;
    const a2 = ((i + 1) / petals) * Math.PI * 2;
    const rIn = 0.045;
    const rOut = 0.19;
    if (i === 0) {
      shape.moveTo(Math.cos(a1) * rIn, Math.sin(a1) * rIn);
    }
    shape.quadraticCurveTo(
      Math.cos(aMid) * rOut,
      Math.sin(aMid) * rOut,
      Math.cos(a2) * rIn,
      Math.sin(a2) * rIn
    );
  }
  shape.closePath();
  const geo = new THREE.ShapeGeometry(shape, 5);
  geo.computeVertexNormals();
  return geo;
}

function createGlowTexture(inner = 'rgba(255, 244, 210, 1)', mid = 'rgba(230, 192, 114, 0.72)') {
  const size = 48;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.35, mid);
  grad.addColorStop(0.75, 'rgba(212, 175, 100, 0.14)');
  grad.addColorStop(1, 'rgba(212, 175, 100, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

const PETAL_PALETTE = [
  '#e6cef6',
  '#d2aee9',
  '#f3e7fc',
  '#be8fde',
  '#faf4fe',
  '#d1e0d5',
];

function PetalsAndGoldField({ isMobile, scrollProgressRef }) {
  const count = isMobile ? 20 : 40;
  const blossomCount = isMobile ? 6 : 12;
  const particleCount = isMobile ? 32 : 76;
  const bokehCount = isMobile ? 8 : 20;

  const petalMeshRef = useRef(null);
  const blossomMeshRef = useRef(null);
  const pointsRef = useRef(null);
  const bokehRef = useRef(null);
  const { viewport, camera } = useThree();

  const petalGeo = useMemo(() => createPetalGeometry(), []);
  const blossomGeo = useMemo(() => createBlossomGeometry(), []);
  const glowTex = useMemo(() => createGlowTexture(), []);
  const bokehTex = useMemo(
    () => createGlowTexture('rgba(248, 229, 255, 0.85)', 'rgba(209, 165, 238, 0.35)'),
    []
  );

  const petalData = useMemo(
    () =>
      Array.from({ length: count }, (_, idx) => ({
        x: (Math.random() - 0.5) * 14,
        y: (Math.random() - 0.5) * 12,
        z: (Math.random() - 0.5) * 5 - 1,
        speedY: 0.24 + Math.random() * 0.26,
        swayAmp: 0.35 + Math.random() * 0.55,
        swayFreq: 0.5 + Math.random() * 0.6,
        rotSpeedX: (Math.random() - 0.5) * 0.85,
        rotSpeedY: (Math.random() - 0.5) * 0.95,
        rotSpeedZ: (Math.random() - 0.5) * 0.6,
        phase: Math.random() * Math.PI * 2,
        scale: 0.55 + Math.random() * 0.6,
        color: new THREE.Color(PETAL_PALETTE[idx % PETAL_PALETTE.length]),
      })),
    [count]
  );

  const blossomData = useMemo(
    () =>
      Array.from({ length: blossomCount }, (_, idx) => ({
        x: (Math.random() - 0.5) * 13,
        y: (Math.random() - 0.5) * 11,
        z: -1.5 - Math.random() * 2.5,
        speedY: 0.14 + Math.random() * 0.15,
        swayAmp: 0.3 + Math.random() * 0.4,
        rotSpeedZ: (Math.random() - 0.5) * 0.75,
        phase: Math.random() * Math.PI * 2,
        scale: 0.75 + Math.random() * 0.6,
        color: new THREE.Color(idx % 2 === 0 ? '#ead4fa' : '#f8effd'),
      })),
    [blossomCount]
  );

  const particlesGeo = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4 - 1;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [particleCount]);

  const bokehGeo = useMemo(() => {
    const positions = new Float32Array(bokehCount * 3);
    for (let i = 0; i < bokehCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 13;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 2] = -2 - Math.random() * 2.5;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [bokehCount]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    if (petalMeshRef.current) {
      petalData.forEach((p, idx) => {
        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(p.phase, p.phase * 0.7, 0);
        dummy.scale.setScalar(p.scale);
        dummy.updateMatrix();
        petalMeshRef.current.setMatrixAt(idx, dummy.matrix);
        petalMeshRef.current.setColorAt(idx, p.color);
      });
      petalMeshRef.current.instanceMatrix.needsUpdate = true;
      if (petalMeshRef.current.instanceColor) {
        petalMeshRef.current.instanceColor.needsUpdate = true;
      }
    }

    if (blossomMeshRef.current) {
      blossomData.forEach((b, idx) => {
        dummy.position.set(b.x, b.y, b.z);
        dummy.rotation.set(0.3, 0.2, b.phase);
        dummy.scale.setScalar(b.scale);
        dummy.updateMatrix();
        blossomMeshRef.current.setMatrixAt(idx, dummy.matrix);
        blossomMeshRef.current.setColorAt(idx, b.color);
      });
      blossomMeshRef.current.instanceMatrix.needsUpdate = true;
      if (blossomMeshRef.current.instanceColor) {
        blossomMeshRef.current.instanceColor.needsUpdate = true;
      }
    }
  }, [petalData, blossomData, dummy]);

  useEffect(() => {
    return () => {
      petalGeo.dispose();
      blossomGeo.dispose();
      glowTex.dispose();
      bokehTex.dispose();
      particlesGeo.dispose();
      bokehGeo.dispose();
    };
  }, [petalGeo, blossomGeo, glowTex, bokehTex, particlesGeo, bokehGeo]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const clampedDelta = Math.min(delta, 0.05);
    const scrollProgress = scrollProgressRef?.current || 0;
    const boundY = Math.max(viewport.height * 0.75, 6.4);

    if (!isMobile) {
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, state.pointer.x * 0.28, clampedDelta * 2.5);
      camera.position.y = THREE.MathUtils.lerp(
        camera.position.y,
        state.pointer.y * 0.18 - scrollProgress * 0.5,
        clampedDelta * 2.5
      );
    }

    if (petalMeshRef.current) {
      for (let i = 0; i < petalData.length; i += 1) {
        const p = petalData[i];
        p.y -= p.speedY * clampedDelta;
        if (p.y < -boundY) {
          p.y = boundY;
          p.x = (Math.random() - 0.5) * Math.max(viewport.width * 1.15, 9);
        }
        const swayX = Math.sin(t * p.swayFreq + p.phase) * p.swayAmp;
        dummy.position.set(p.x + swayX, p.y, p.z);
        dummy.rotation.set(
          t * p.rotSpeedX + p.phase,
          t * p.rotSpeedY + p.phase * 0.7,
          t * p.rotSpeedZ
        );
        dummy.scale.setScalar(p.scale);
        dummy.updateMatrix();
        petalMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      petalMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    if (blossomMeshRef.current) {
      for (let i = 0; i < blossomData.length; i += 1) {
        const b = blossomData[i];
        b.y -= b.speedY * clampedDelta;
        if (b.y < -boundY) {
          b.y = boundY;
          b.x = (Math.random() - 0.5) * Math.max(viewport.width * 1.1, 8.5);
        }
        const swayX = Math.cos(t * 0.45 + b.phase) * b.swayAmp;
        dummy.position.set(b.x + swayX, b.y, b.z);
        dummy.rotation.set(0.3, 0.2, t * b.rotSpeedZ);
        dummy.scale.setScalar(b.scale);
        dummy.updateMatrix();
        blossomMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      blossomMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    if (pointsRef.current) {
      const posAttr = pointsRef.current.geometry.attributes.position;
      for (let i = 0; i < particleCount; i += 1) {
        let y = posAttr.getY(i) + clampedDelta * 0.16;
        if (y > boundY) y = -boundY;
        const x = posAttr.getX(i) + Math.sin(t * 0.45 + i) * clampedDelta * 0.08;
        posAttr.setXY(i, x, y);
      }
      posAttr.needsUpdate = true;
    }

    if (bokehRef.current && !isMobile) {
      bokehRef.current.rotation.z = Math.sin(t * 0.12) * 0.08;
    }
  });

  return (
    <>
      <ambientLight intensity={1.38} color="#fff7f9" />
      <directionalLight position={[4, 6, 5]} intensity={1.15} color="#fff1dc" />

      <instancedMesh ref={petalMeshRef} args={[petalGeo, null, count]}>
        <meshStandardMaterial
          roughness={0.58}
          metalness={0.06}
          side={THREE.DoubleSide}
          transparent
          opacity={0.86}
        />
      </instancedMesh>

      <instancedMesh ref={blossomMeshRef} args={[blossomGeo, null, blossomCount]}>
        <meshStandardMaterial
          roughness={0.52}
          metalness={0.08}
          side={THREE.DoubleSide}
          transparent
          opacity={0.82}
        />
      </instancedMesh>

      <points ref={pointsRef} geometry={particlesGeo}>
        <pointsMaterial
          map={glowTex}
          size={0.3}
          transparent
          opacity={0.84}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <points ref={bokehRef} geometry={bokehGeo}>
        <pointsMaterial
          map={bokehTex}
          size={0.82}
          transparent
          opacity={0.38}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}

export default function AmbientPetalsCanvas({ scrollProgressRef }) {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
    >
      <Canvas
        dpr={isMobile ? 1 : [1, 1.5]}
        camera={{ position: [0, 0, 7.5], fov: 46 }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <PetalsAndGoldField isMobile={isMobile} scrollProgressRef={scrollProgressRef} />
      </Canvas>
    </div>
  );
}
