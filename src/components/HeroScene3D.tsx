import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface ShieldSceneProps {
  isDark: boolean;
}

const PARTICLE_COUNT = 180;
const MAX_TILT = 0.14; // ~8 degrees in radians

function GeometricShield({ isDark }: ShieldSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // Ultra-light low-poly extruded shield (no bevels -> fast geometry & shader compile)
  const shieldGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 1.32);
    shape.lineTo(1.02, 0.88);
    shape.lineTo(0.92, -0.18);
    shape.lineTo(0.45, -0.96);
    shape.lineTo(0, -1.28);
    shape.lineTo(-0.45, -0.96);
    shape.lineTo(-0.92, -0.18);
    shape.lineTo(-1.02, 0.88);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.2,
      bevelEnabled: false,
      curveSegments: 1,
    });
    geo.center();
    return geo;
  }, []);

  // 180 lightweight particles distributed in a wide orbit
  const particlePositions = useMemo(() => {
    const arr = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const angle = (i / PARTICLE_COUNT) * Math.PI * 2 + (i % 7) * 0.43;
      const radius = 2.0 + ((i * 37) % 100) / 55;
      const zSpread = (((i * 53) % 100) / 100 - 0.5) * 2.2;
      const yJitter = (((i * 29) % 100) / 100 - 0.5) * 1.2;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = Math.sin(angle) * radius * 0.8 + yJitter * 0.35;
      arr[i * 3 + 2] = zSpread;
    }
    return arr;
  }, []);

  useEffect(() => {
    return () => {
      shieldGeo.dispose();
    };
  }, [shieldGeo]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const targetRotY = t * 0.16 + pointerRef.current.x * MAX_TILT * 2.2;
    const targetRotX = pointerRef.current.y * MAX_TILT * 1.4;
    const lerp = Math.min(1, delta * 3.5);
    groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * lerp;
    groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * lerp;
  });

  const shieldColor = isDark ? '#0F2544' : '#DCE7F3';
  const accentColor = isDark ? '#14B8A6' : '#0D9488';
  const wireColor = isDark ? '#5EEAD4' : '#0F766E';
  const particleColor = isDark ? '#2DD4BF' : '#0D9488';

  return (
    <>
      <ambientLight intensity={isDark ? 0.9 : 1.1} />
      <directionalLight position={[4, 5, 6]} intensity={isDark ? 1.1 : 0.9} color={accentColor} />

      <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.2}>
        <group ref={groupRef} scale={1.08}>
          {/* Lightweight Lambert shader instead of PBR Standard shader */}
          <mesh geometry={shieldGeo}>
            <meshLambertMaterial
              color={shieldColor}
              transparent
              opacity={isDark ? 0.56 : 0.46}
            />
          </mesh>

          <mesh geometry={shieldGeo} scale={1.03}>
            <meshBasicMaterial
              color={wireColor}
              wireframe
              transparent
              opacity={isDark ? 0.3 : 0.24}
            />
          </mesh>

          <mesh rotation={[Math.PI * 0.42, 0.25, 0]}>
            <torusGeometry args={[1.72, 0.014, 5, 40]} />
            <meshBasicMaterial color={accentColor} transparent opacity={0.4} />
          </mesh>

          <mesh rotation={[-Math.PI * 0.35, -0.3, 0.2]}>
            <torusGeometry args={[2.0, 0.01, 5, 40]} />
            <meshBasicMaterial color={wireColor} transparent opacity={0.22} />
          </mesh>
        </group>
      </Float>

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={particleColor}
          size={0.042}
          sizeAttenuation
          transparent
          opacity={isDark ? 0.55 : 0.42}
          depthWrite={false}
        />
      </points>
    </>
  );
}

interface HeroScene3DProps {
  isDark: boolean;
  active: boolean;
}

export default function HeroScene3D({ isDark, active }: HeroScene3DProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'demand'}
      camera={{ position: [0, 0, 5.2], fov: 44 }}
      gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
      className="h-full w-full"
      aria-hidden="true"
    >
      <GeometricShield isDark={isDark} />
    </Canvas>
  );
}
