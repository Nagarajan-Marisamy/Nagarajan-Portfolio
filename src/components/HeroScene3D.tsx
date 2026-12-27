import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const PARTICLE_COUNT = 110;
const MAX_TILT = 0.28;

/**
 * Colorful Aurora Holographic 3D Gyroscope Shield.
 * - Beveled translucent prism shield + iridescent wireframe shell
 * - Pulsing faceted crystal reactor core
 * - 3 counter rotating rings: Cyan, Electric Violet, and Rose with glowing energy beads
 * - 5 multicolored floating crystal satellites (cyan, violet, rose, amber, emerald)
 */
function AuroraGyroShield() {
  const outerRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Group>(null);
  const ringBRef = useRef<THREE.Group>(null);
  const ringCRef = useRef<THREE.Group>(null);
  const satGroupRef = useRef<THREE.Group>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const shieldGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 1.42);
    shape.lineTo(1.1, 0.96);
    shape.lineTo(0.98, -0.2);
    shape.lineTo(0.48, -1.04);
    shape.lineTo(0, -1.38);
    shape.lineTo(-0.48, -1.04);
    shape.lineTo(-0.98, -0.2);
    shape.lineTo(-1.1, 0.96);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 2,
      curveSegments: 2,
    });
    geo.center();
    return geo;
  }, []);

  const { particlePositions, particleColors } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const palette = [
      new THREE.Color('#22d3ee'),
      new THREE.Color('#a855f7'),
      new THREE.Color('#f43f5e'),
      new THREE.Color('#34d399'),
      new THREE.Color('#fbbf24'),
    ];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / PARTICLE_COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.0 + ((i * 37) % 100) / 115;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi);
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { particlePositions: positions, particleColors: colors };
  }, []);

  useEffect(() => {
    return () => {
      shieldGeo.dispose();
    };
  }, [shieldGeo]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const lerp = Math.min(1, delta * 3.8);

    if (outerRef.current) {
      const targetRotY = t * 0.24 + pointerRef.current.x * MAX_TILT * 2.2;
      const targetRotX = pointerRef.current.y * MAX_TILT * 1.45 + Math.sin(t * 0.4) * 0.08;
      outerRef.current.rotation.y += (targetRotY - outerRef.current.rotation.y) * lerp;
      outerRef.current.rotation.x += (targetRotX - outerRef.current.rotation.x) * lerp;
    }

    if (coreRef.current) {
      coreRef.current.rotation.x = t * 0.48;
      coreRef.current.rotation.y = -t * 0.56;
      const pulse = 0.65 + Math.sin(t * 2.2) * 0.055;
      coreRef.current.scale.setScalar(pulse);
    }

    if (ringARef.current) ringARef.current.rotation.z = t * 0.58;
    if (ringBRef.current) ringBRef.current.rotation.z = -t * 0.44;
    if (ringCRef.current) ringCRef.current.rotation.z = t * 0.34;

    if (satGroupRef.current) {
      satGroupRef.current.rotation.y = -t * 0.45;
      satGroupRef.current.rotation.x = Math.sin(t * 0.35) * 0.26;
    }
  });

  return (
    <>
      <ambientLight intensity={1.0} />
      <directionalLight position={[5, 6, 6]} intensity={2.1} color="#ffffff" />
      <directionalLight position={[-5, 2, 4]} intensity={1.8} color="#22d3ee" />
      <directionalLight position={[4, -4, 3]} intensity={1.6} color="#c084fc" />
      <directionalLight position={[0, 4, -4]} intensity={1.3} color="#fb7185" />

      <Float speed={2.0} rotationIntensity={0.14} floatIntensity={0.28}>
        <group ref={outerRef} scale={1.06}>
          <mesh geometry={shieldGeo}>
            <meshPhongMaterial
              color="#e0e7ff"
              emissive="#c4b5fd"
              emissiveIntensity={0.22}
              specular="#ffffff"
              shininess={120}
              transparent
              opacity={0.45}
            />
          </mesh>

          <mesh geometry={shieldGeo} scale={1.03}>
            <meshBasicMaterial
              color="#0891b2"
              wireframe
              transparent
              opacity={0.34}
            />
          </mesh>

          <mesh ref={coreRef} scale={0.65}>
            <icosahedronGeometry args={[1, 0]} />
            <meshPhongMaterial
              color="#7c3aed"
              emissive="#06b6d4"
              emissiveIntensity={0.24}
              specular="#ffffff"
              shininess={150}
              transparent
              opacity={0.56}
            />
          </mesh>

          {/* Ring A — Electric Cyan */}
          <group ref={ringARef} rotation={[Math.PI * 0.42, 0.28, 0]}>
            <mesh>
              <torusGeometry args={[1.76, 0.024, 6, 48]} />
              <meshPhongMaterial color="#06b6d4" emissive="#0891b2" emissiveIntensity={0.28} specular="#ffffff" shininess={140} transparent opacity={0.86} />
            </mesh>
            <mesh position={[1.76, 0, 0]}>
              <sphereGeometry args={[0.08, 12, 12]} />
              <meshBasicMaterial color="#0e7490" />
            </mesh>
          </group>

          {/* Ring B — Electric Violet */}
          <group ref={ringBRef} rotation={[-Math.PI * 0.36, -0.34, 0.2]}>
            <mesh>
              <torusGeometry args={[2.04, 0.018, 6, 48]} />
              <meshPhongMaterial color="#7c3aed" emissive="#7c3aed" emissiveIntensity={0.26} specular="#ffffff" shininess={130} transparent opacity={0.82} />
            </mesh>
            <mesh position={[-2.04, 0, 0]}>
              <sphereGeometry args={[0.072, 12, 12]} />
              <meshBasicMaterial color="#6d28d9" />
            </mesh>
          </group>

          {/* Ring C — Vivid Rose */}
          <group ref={ringCRef} rotation={[0.25, Math.PI * 0.48, -0.25]}>
            <mesh>
              <torusGeometry args={[2.28, 0.014, 6, 48]} />
              <meshBasicMaterial color="#e11d48" transparent opacity={0.62} />
            </mesh>
            <mesh position={[0, 2.28, 0]}>
              <sphereGeometry args={[0.065, 12, 12]} />
              <meshBasicMaterial color="#be123c" />
            </mesh>
          </group>

          {/* 5 Multicolored crystal satellites */}
          <group ref={satGroupRef}>
            <mesh position={[1.82, 0.55, 0.45]}>
              <octahedronGeometry args={[0.125, 0]} />
              <meshPhongMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.36} specular="#ffffff" shininess={160} transparent opacity={0.95} />
            </mesh>
            <mesh position={[-1.72, -0.62, 0.52]}>
              <octahedronGeometry args={[0.11, 0]} />
              <meshPhongMaterial color="#c084fc" emissive="#a855f7" emissiveIntensity={0.34} specular="#ffffff" shininess={160} transparent opacity={0.92} />
            </mesh>
            <mesh position={[0.38, 1.88, -0.42]}>
              <octahedronGeometry args={[0.105, 0]} />
              <meshPhongMaterial color="#fb7185" emissive="#f43f5e" emissiveIntensity={0.34} specular="#ffffff" shininess={160} transparent opacity={0.92} />
            </mesh>
            <mesh position={[-0.95, 1.48, 0.72]}>
              <octahedronGeometry args={[0.095, 0]} />
              <meshPhongMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.32} specular="#ffffff" shininess={150} transparent opacity={0.9} />
            </mesh>
            <mesh position={[1.18, -1.52, -0.35]}>
              <octahedronGeometry args={[0.1, 0]} />
              <meshPhongMaterial color="#34d399" emissive="#10b981" emissiveIntensity={0.32} specular="#ffffff" shininess={160} transparent opacity={0.9} />
            </mesh>
          </group>
        </group>
      </Float>

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[particleColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          vertexColors
          size={0.048}
          sizeAttenuation
          transparent
          opacity={0.78}
          depthWrite={false}
        />
      </points>
    </>
  );
}

interface HeroScene3DProps {
  active: boolean;
}

export default function HeroScene3D({ active }: HeroScene3DProps) {
  return (
    <Canvas
      dpr={[1, 1.25]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0, 5.4], fov: 44 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        stencil: false,
      }}
      style={{ width: '100%', height: '100%' }}
    >
      <AuroraGyroShield />
    </Canvas>
  );
}
