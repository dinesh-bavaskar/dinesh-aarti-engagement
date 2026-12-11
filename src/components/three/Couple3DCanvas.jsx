import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles, useTexture } from '@react-three/drei';
import { useInView } from 'framer-motion';
import { RotateCw } from 'lucide-react';
import * as THREE from 'three';
import coupleArtUrl from '../../assets/couple-3d.jpg';

function createArchShape(width, height) {
  const halfW = width / 2;
  const halfH = height / 2;
  const archBaseY = halfH - halfW * 0.72;

  const shape = new THREE.Shape();
  shape.moveTo(-halfW, -halfH);
  shape.lineTo(halfW, -halfH);
  shape.lineTo(halfW, archBaseY);
  shape.quadraticCurveTo(halfW, halfH, 0, halfH);
  shape.quadraticCurveTo(-halfW, halfH, -halfW, archBaseY);
  shape.closePath();
  return shape;
}

function createArchFrontGeometry(width, height) {
  const shape = createArchShape(width, height);
  const geo = new THREE.ShapeGeometry(shape, 32);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i += 1) {
    const u = (pos.getX(i) + width / 2) / width;
    const v = (pos.getY(i) + height / 2) / height;
    uv.setXY(i, u, v);
  }
  uv.needsUpdate = true;
  return geo;
}

function createArchBorderTubeGeometry(width, height) {
  const halfW = width / 2 + 0.04;
  const halfH = height / 2 + 0.04;
  const archBaseY = halfH - halfW * 0.72;

  const path = new THREE.CurvePath();
  path.add(new THREE.LineCurve3(new THREE.Vector3(-halfW, -halfH, 0), new THREE.Vector3(halfW, -halfH, 0)));
  path.add(new THREE.LineCurve3(new THREE.Vector3(halfW, -halfH, 0), new THREE.Vector3(halfW, archBaseY, 0)));
  path.add(
    new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(halfW, archBaseY, 0),
      new THREE.Vector3(halfW, halfH, 0),
      new THREE.Vector3(0, halfH, 0)
    )
  );
  path.add(
    new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(0, halfH, 0),
      new THREE.Vector3(-halfW, halfH, 0),
      new THREE.Vector3(-halfW, archBaseY, 0)
    )
  );
  path.add(new THREE.LineCurve3(new THREE.Vector3(-halfW, archBaseY, 0), new THREE.Vector3(-halfW, -halfH, 0)));

  return new THREE.TubeGeometry(path, 72, 0.048, 12, true);
}

function createHeartGeometry() {
  const s = new THREE.Shape();
  s.moveTo(0, 0.18);
  s.bezierCurveTo(0.06, 0.3, 0.24, 0.3, 0.24, 0.14);
  s.bezierCurveTo(0.24, 0.01, 0.11, -0.1, 0, -0.2);
  s.bezierCurveTo(-0.11, -0.1, -0.24, 0.01, -0.24, 0.14);
  s.bezierCurveTo(-0.24, 0.3, -0.06, 0.3, 0, 0.18);

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.018,
    bevelSegments: 3,
    curveSegments: 12,
  });
  geo.center();
  return geo;
}

function createPetalGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.11, 0.06, 0.14, 0.22, 0.07, 0.32);
  shape.bezierCurveTo(0.02, 0.37, -0.02, 0.37, -0.07, 0.32);
  shape.bezierCurveTo(-0.14, 0.22, -0.11, 0.06, 0, 0);

  const geo = new THREE.ShapeGeometry(shape, 6);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    pos.setZ(i, x * x * 1.4 + Math.sin(y * Math.PI * 2) * 0.025);
  }
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

function ForegroundHearts({ heartGeo }) {
  const groupRef = useRef(null);
  const hearts = useMemo(
    () => [
      { baseX: -1.18, baseY: -1.1, z: 0.34, speed: 0.34, phase: 0.1, scale: 0.36, gold: false },
      { baseX: 1.15, baseY: -0.9, z: 0.38, speed: 0.3, phase: 1.4, scale: 0.33, gold: true },
      { baseX: -0.95, baseY: 0.3, z: 0.44, speed: 0.36, phase: 2.3, scale: 0.28, gold: true },
      { baseX: 1.02, baseY: 0.2, z: 0.42, speed: 0.32, phase: 3.5, scale: 0.32, gold: false },
      { baseX: 0.0, baseY: 0.95, z: 0.32, speed: 0.28, phase: 4.7, scale: 0.38, gold: false },
    ],
    []
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, idx) => {
      const h = hearts[idx];
      const cycle = (t * h.speed + h.phase) % (Math.PI * 2);
      const lift = (cycle / (Math.PI * 2)) * 1.4;
      child.position.set(
        h.baseX + Math.sin(t * 0.9 + h.phase) * 0.14,
        h.baseY + lift,
        h.z + Math.cos(t * 0.7 + h.phase) * 0.08
      );
      child.rotation.y = Math.sin(t * 0.95 + h.phase) * 0.6;
      child.rotation.z = Math.cos(t * 0.7 + h.phase) * 0.15;
      const env = Math.sin((cycle / (Math.PI * 2)) * Math.PI);
      child.scale.setScalar(h.scale * (0.45 + env * 0.75));
    });
  });

  return (
    <group ref={groupRef}>
      {hearts.map((h, idx) => (
        <mesh key={idx} geometry={heartGeo}>
          <meshStandardMaterial
            color={h.gold ? '#e4be6c' : '#c085e0'}
            roughness={h.gold ? 0.24 : 0.38}
            metalness={h.gold ? 0.78 : 0.18}
            emissive={h.gold ? '#8c651f' : '#653185'}
            emissiveIntensity={0.24}
          />
        </mesh>
      ))}
    </group>
  );
}

function ForegroundPetals({ petalGeo, isMobile }) {
  const count = isMobile ? 6 : 10;
  const groupRef = useRef(null);
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, idx) => ({
        x: (Math.random() - 0.5) * 3.1,
        y: (Math.random() - 0.5) * 3.6,
        z: 0.24 + Math.random() * 0.55,
        speed: 0.25 + Math.random() * 0.22,
        phase: Math.random() * Math.PI * 2,
        scale: 0.52 + Math.random() * 0.42,
        color: idx % 3 === 0 ? '#f4e8fd' : idx % 2 === 0 ? '#d8b5ee' : '#e8cde6',
      })),
    [count]
  );

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const clampedDelta = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, idx) => {
      const p = petals[idx];
      p.y -= p.speed * clampedDelta;
      if (p.y < -1.9) {
        p.y = 1.9;
        p.x = (Math.random() - 0.5) * 3.0;
      }
      child.position.set(p.x + Math.sin(t * 0.9 + p.phase) * 0.18, p.y, p.z);
      child.rotation.set(t * 0.9 + p.phase, t * 0.7 + p.phase, t * 0.45);
    });
  });

  return (
    <group ref={groupRef}>
      {petals.map((p, idx) => (
        <mesh key={idx} geometry={petalGeo} scale={p.scale}>
          <meshStandardMaterial
            color={p.color}
            roughness={0.58}
            side={THREE.DoubleSide}
            transparent
            opacity={0.88}
          />
        </mesh>
      ))}
    </group>
  );
}

function CoupleMandapScene({ isMobile }) {
  const texture = useTexture(coupleArtUrl);
  const frameGroupRef = useRef(null);
  const ringsRef = useRef(null);

  const width = 2.64;
  const height = 3.52;

  const frontGeo = useMemo(() => createArchFrontGeometry(width, height), []);
  const backGeo = useMemo(() => {
    const shape = createArchShape(width + 0.08, height + 0.08);
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
      curveSegments: 20,
    });
  }, []);
  const borderGeo = useMemo(() => createArchBorderTubeGeometry(width, height), []);
  const heartGeo = useMemo(() => createHeartGeometry(), []);
  const petalGeo = useMemo(() => createPetalGeometry(), []);

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = isMobile ? 4 : 8;
    texture.needsUpdate = true;
  }, [texture, isMobile]);

  useEffect(() => {
    return () => {
      frontGeo.dispose();
      backGeo.dispose();
      borderGeo.dispose();
      heartGeo.dispose();
      petalGeo.dispose();
    };
  }, [frontGeo, backGeo, borderGeo, heartGeo, petalGeo]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const clampedDelta = Math.min(delta, 0.05);
    if (frameGroupRef.current) {
      const targetRotY = (isMobile ? 0 : state.pointer.x * 0.16) + Math.sin(t * 0.55) * 0.08;
      const targetRotX = (isMobile ? 0 : -state.pointer.y * 0.08) + Math.cos(t * 0.45) * 0.025;
      frameGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        frameGroupRef.current.rotation.y,
        targetRotY,
        clampedDelta * 3
      );
      frameGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        frameGroupRef.current.rotation.x,
        targetRotX,
        clampedDelta * 3
      );
      const breathe = 1 + Math.sin(t * 1.15) * 0.012;
      frameGroupRef.current.scale.setScalar(breathe);
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.y = t * 0.95;
      ringsRef.current.position.y = -1.66 + Math.sin(t * 1.7) * 0.03;
    }
  });

  return (
    <group ref={frameGroupRef}>
      <mesh geometry={backGeo} position={[0, 0, -0.068]}>
        <meshStandardMaterial color="#f6edfb" roughness={0.55} metalness={0.12} />
      </mesh>

      <mesh geometry={borderGeo} position={[0, 0, 0]}>
        <meshStandardMaterial color="#d4ad5d" roughness={0.24} metalness={0.86} />
      </mesh>

      <mesh geometry={frontGeo} position={[0, 0, 0.012]}>
        <meshStandardMaterial map={texture} roughness={0.42} metalness={0.04} />
      </mesh>

      <group ref={ringsRef} position={[0, -1.66, 0.34]}>
        <mesh position={[-0.065, 0, 0]} rotation={[0.3, 0.4, 0]}>
          <torusGeometry args={[0.12, 0.022, 12, 28]} />
          <meshStandardMaterial
            color="#f5d585"
            roughness={0.18}
            metalness={0.94}
            emissive="#c49435"
            emissiveIntensity={0.45}
          />
        </mesh>
        <mesh position={[0.065, 0.015, 0]} rotation={[-0.3, -0.4, 0]}>
          <torusGeometry args={[0.12, 0.022, 12, 28]} />
          <meshStandardMaterial
            color="#f5d585"
            roughness={0.18}
            metalness={0.94}
            emissive="#c49435"
            emissiveIntensity={0.45}
          />
        </mesh>
      </group>

      <ForegroundHearts heartGeo={heartGeo} />
      <ForegroundPetals petalGeo={petalGeo} isMobile={isMobile} />
    </group>
  );
}

export default function Couple3DCanvas() {
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { margin: '250px 0px' });
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );
  const [touchRotateEnabled, setTouchRotateEnabled] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  const controlsEnabled = !isMobile || touchRotateEnabled;

  return (
    <div
      ref={containerRef}
      style={{ touchAction: controlsEnabled ? 'none' : 'pan-y' }}
      className="w-full h-[430px] sm:h-[500px] md:h-[540px] relative select-none"
    >
      <Canvas
        frameloop={inView ? 'always' : 'demand'}
        dpr={isMobile ? 1 : [1, 1.5]}
        camera={{ position: [0, 0, 5.75], fov: 40 }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ touchAction: controlsEnabled ? 'none' : 'pan-y' }}
      >
        <ambientLight intensity={1.4} color="#fff9f5" />
        <directionalLight position={[3, 5, 6]} intensity={1.45} color="#fff4e2" />
        <directionalLight position={[-4, 2, 4]} intensity={0.75} color="#e2c6f6" />
        <pointLight position={[0, -1.2, 2.5]} intensity={0.85} color="#ffe7ba" />

        <Suspense fallback={null}>
          <Float speed={1.35} rotationIntensity={0.04} floatIntensity={0.14}>
            <CoupleMandapScene isMobile={isMobile} />
          </Float>
        </Suspense>

        <Sparkles
          count={isMobile ? 26 : 50}
          scale={[3.8, 4.2, 2.2]}
          size={2.8}
          speed={0.42}
          color="#f0cb78"
          opacity={0.88}
        />

        <OrbitControls
          enabled={controlsEnabled}
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 2.35}
          maxPolarAngle={Math.PI / 1.8}
          minAzimuthAngle={-Math.PI / 8}
          maxAzimuthAngle={Math.PI / 8}
        />
      </Canvas>

      {/* Mobile Touch-Scroll Friendly 3D Rotation Toggle */}
      {isMobile && (
        <button
          type="button"
          onClick={() => setTouchRotateEnabled((prev) => !prev)}
          className={`absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-display tracking-[0.12em] uppercase shadow-sm cursor-pointer transition-colors ${
            touchRotateEnabled
              ? 'border-[#b88d40] bg-[#f7e9d2] text-[#311f3d]'
              : 'border-[#cfa553]/55 bg-[#fffdf8]/90 text-[#5e4472]'
          }`}
        >
          <RotateCw className="h-3 w-3 text-[#b88d40]" />
          <span>{touchRotateEnabled ? 'Done Rotating' : 'Tap to Rotate 3D'}</span>
        </button>
      )}
    </div>
  );
}
