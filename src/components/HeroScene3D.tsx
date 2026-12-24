import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface ShieldSceneProps {
  isDark: boolean;
}

const PARTICLE_COUNT = 140;
const MAX_TILT = 0.2;

/**
 * Lightweight, architectural 3D geometric shield + faceted core.
 * Pure low-poly primitives, no shadows, no postprocessing, zero texture fetches.
 */
function ArchitecturalCore({ isDark }: ShieldSceneProps) {
  const outerRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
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
      depth: 0.24,
      bevelEnabled: false,
      curveSegments: 1,
    });
    geo.center();
    return geo;
  }, []);

  const particlePositions = useMemo(() => {
    const arr = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / PARTICLE_COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.05 + ((i * 23) % 100) / 160;
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.cos(phi);
      arr[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    return arr;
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
      const targetRotY = t * 0.14 + pointerRef.current.x * MAX_TILT * 2.1;
      const targetRotX = pointerRef.current.y * MAX_TILT * 1.3;
      outerRef.current.rotation.y += (targetRotY - outerRef.current.rotation.y) * lerp;
      outerRef.current.rotation.x += (targetRotX - outerRef.current.rotation.x) * lerp;
    }

    if (innerRef.current) {
      innerRef.current.rotation.x = t * 0.22;
      innerRef.current.rotation.y = -t * 0.3;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.18;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.12;
    }
  });

  const bodyColor = isDark ? '#181818' : '#efefef';
  const wireColor = isDark ? '#2dd4bf' : '#0f766e';
  const accentColor = isDark ? '#14b8a6' : '#0d9488';
  const subtleRing = isDark ? '#313131' : '#d4d4d4';

  return (
    <>
      <ambientLight intensity={isDark ? 0.9 : 1.15} />
      <directionalLight position={[5, 5, 6]} intensity={isDark ? 1.4 : 0.95} color={wireColor} />
      <directionalLight position={[-5, -3, 3]} intensity={0.45} color={isDark ? '#f5f5f5' : '#0a0a0a'} />

      <Float speed={1.5} rotationIntensity={0.08} floatIntensity={0.18}>
        <group ref={outerRef} scale={1.06}>
          <mesh geometry={shieldGeo}>
            <meshLambertMaterial
              color={bodyColor}
              transparent
              opacity={isDark ? 0.62 : 0.54}
            />
          </mesh>

          <mesh geometry={shieldGeo} scale={1.025}>
            <meshBasicMaterial
              color={wireColor}
              wireframe
              transparent
              opacity={isDark ? 0.34 : 0.28}
            />
          </mesh>

          <mesh ref={innerRef} scale={0.62}>
            <icosahedronGeometry args={[1, 0]} />
            <meshBasicMaterial
              color={accentColor}
              wireframe
              transparent
              opacity={isDark ? 0.5 : 0.4}
            />
          </mesh>

          <mesh ref={ringARef} rotation={[Math.PI * 0.42, 0.26, 0]}>
            <torusGeometry args={[1.76, 0.012, 5, 48]} />
            <meshBasicMaterial color={accentColor} transparent opacity={0.55} />
          </mesh>

          <mesh ref={ringBRef} rotation={[-Math.PI * 0.34, -0.34, 0.2]}>
            <torusGeometry args={[2.05, 0.01, 5, 48]} />
            <meshBasicMaterial color={subtleRing} transparent opacity={0.8} />
          </mesh>
        </group>
      </Float>

      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color={accentColor}
          size={0.036}
          sizeAttenuation
          transparent
          opacity={isDark ? 0.58 : 0.42}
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
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0, 5.1], fov: 42 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        stencil: false,
      }}
      style={{ width: '100%', height: '100%' }}
    >
      <ArchitecturalCore isDark={isDark} />
    </Canvas>
  );
}
