import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface ShieldSceneProps {
  isDark: boolean;
}

const PARTICLE_COUNT = 160;
const MAX_TILT = 0.28;

/**
 * Animated 3D Holographic Gyroscope Shield.
 * - Beveled translucent glass shield + glowing wireframe shell
 * - Pulsing faceted crystal reactor core
 * - 3 counter rotating gimbal rings with travelling glowing beads
 * - 5 orbiting crystal satellites + 160 spherical depth motes
 */
function AnimatedGyroShield({ isDark }: ShieldSceneProps) {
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

  const particlePositions = useMemo(() => {
    const arr = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / PARTICLE_COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.0 + ((i * 37) % 100) / 115;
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
      const targetRotY = t * 0.22 + pointerRef.current.x * MAX_TILT * 2.2;
      const targetRotX = pointerRef.current.y * MAX_TILT * 1.45 + Math.sin(t * 0.4) * 0.08;
      outerRef.current.rotation.y += (targetRotY - outerRef.current.rotation.y) * lerp;
      outerRef.current.rotation.x += (targetRotX - outerRef.current.rotation.x) * lerp;
    }

    if (coreRef.current) {
      coreRef.current.rotation.x = t * 0.45;
      coreRef.current.rotation.y = -t * 0.55;
      const pulse = 0.64 + Math.sin(t * 2.1) * 0.05;
      coreRef.current.scale.setScalar(pulse);
    }

    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.55;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.4;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.z = t * 0.3;
    }

    if (satGroupRef.current) {
      satGroupRef.current.rotation.y = -t * 0.42;
      satGroupRef.current.rotation.x = Math.sin(t * 0.35) * 0.24;
    }
  });

  const glassTint = isDark ? '#5eead4' : '#0f766e';
  const bodyColor = isDark ? '#0f172a' : '#e2e8f0';
  const accentColor = isDark ? '#2dd4bf' : '#0d9488';
  const rimBlue = isDark ? '#38bdf8' : '#0284c7';
  const violetGlow = isDark ? '#818cf8' : '#6366f1';

  return (
    <>
      <ambientLight intensity={isDark ? 0.9 : 1.15} />
      <directionalLight position={[5, 6, 6]} intensity={isDark ? 2.0 : 1.25} color="#ffffff" />
      <directionalLight position={[-5, 2, 4]} intensity={isDark ? 1.6 : 0.95} color={accentColor} />
      <directionalLight position={[3, -5, 2]} intensity={isDark ? 1.2 : 0.7} color={rimBlue} />

      <Float speed={1.9} rotationIntensity={0.14} floatIntensity={0.28}>
        <group ref={outerRef} scale={1.06}>
          {/* Sculpted translucent glass shield */}
          <mesh geometry={shieldGeo}>
            <meshPhongMaterial
              color={bodyColor}
              emissive={isDark ? '#14b8a6' : '#99f6e4'}
              emissiveIntensity={isDark ? 0.2 : 0.08}
              specular="#ffffff"
              shininess={125}
              transparent
              opacity={isDark ? 0.42 : 0.38}
            />
          </mesh>

          {/* Holographic precision wireframe */}
          <mesh geometry={shieldGeo} scale={1.03}>
            <meshBasicMaterial
              color={glassTint}
              wireframe
              transparent
              opacity={isDark ? 0.32 : 0.26}
            />
          </mesh>

          {/* Pulsing inner crystal core */}
          <mesh ref={coreRef} scale={0.64}>
            <icosahedronGeometry args={[1, 0]} />
            <meshPhongMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={0.35}
              specular="#ffffff"
              shininess={150}
              transparent
              opacity={isDark ? 0.56 : 0.44}
            />
          </mesh>

          {/* Gyroscope Ring A (teal) + travelling energy bead */}
          <group ref={ringARef} rotation={[Math.PI * 0.42, 0.28, 0]}>
            <mesh>
              <torusGeometry args={[1.76, 0.022, 8, 72]} />
              <meshPhongMaterial
                color={accentColor}
                emissive={accentColor}
                emissiveIntensity={0.4}
                specular="#ffffff"
                shininess={130}
                transparent
                opacity={0.86}
              />
            </mesh>
            <mesh position={[1.76, 0, 0]}>
              <sphereGeometry args={[0.075, 12, 12]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>

          {/* Gyroscope Ring B (sky blue) + travelling energy bead */}
          <group ref={ringBRef} rotation={[-Math.PI * 0.36, -0.34, 0.2]}>
            <mesh>
              <torusGeometry args={[2.04, 0.016, 8, 72]} />
              <meshPhongMaterial
                color={rimBlue}
                emissive={rimBlue}
                emissiveIntensity={0.32}
                specular="#ffffff"
                shininess={120}
                transparent
                opacity={0.78}
              />
            </mesh>
            <mesh position={[-2.04, 0, 0]}>
              <sphereGeometry args={[0.068, 12, 12]} />
              <meshBasicMaterial color={glassTint} />
            </mesh>
          </group>

          {/* Gyroscope Ring C (indigo) + travelling energy bead */}
          <group ref={ringCRef} rotation={[0.25, Math.PI * 0.48, -0.25]}>
            <mesh>
              <torusGeometry args={[2.28, 0.012, 8, 72]} />
              <meshBasicMaterial color={violetGlow} transparent opacity={0.55} />
            </mesh>
            <mesh position={[0, 2.28, 0]}>
              <sphereGeometry args={[0.06, 12, 12]} />
              <meshBasicMaterial color={rimBlue} />
            </mesh>
          </group>

          {/* 5 Orbiting floating crystal satellites */}
          <group ref={satGroupRef}>
            <mesh position={[1.82, 0.55, 0.45]}>
              <octahedronGeometry args={[0.12, 0]} />
              <meshPhongMaterial color={glassTint} emissive={accentColor} emissiveIntensity={0.25} specular="#ffffff" shininess={160} transparent opacity={0.92} />
            </mesh>
            <mesh position={[-1.72, -0.62, 0.52]}>
              <octahedronGeometry args={[0.1, 0]} />
              <meshPhongMaterial color={rimBlue} emissive={rimBlue} emissiveIntensity={0.25} specular="#ffffff" shininess={160} transparent opacity={0.88} />
            </mesh>
            <mesh position={[0.38, 1.88, -0.42]}>
              <octahedronGeometry args={[0.095, 0]} />
              <meshPhongMaterial color="#ffffff" specular="#ffffff" shininess={160} transparent opacity={0.84} />
            </mesh>
            <mesh position={[-0.95, 1.48, 0.72]}>
              <octahedronGeometry args={[0.08, 0]} />
              <meshPhongMaterial color={violetGlow} emissive={violetGlow} emissiveIntensity={0.22} specular="#ffffff" shininess={140} transparent opacity={0.82} />
            </mesh>
            <mesh position={[1.18, -1.52, -0.35]}>
              <octahedronGeometry args={[0.09, 0]} />
              <meshPhongMaterial color={accentColor} specular="#ffffff" shininess={160} transparent opacity={0.86} />
            </mesh>
          </group>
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
          size={0.044}
          sizeAttenuation
          transparent
          opacity={isDark ? 0.68 : 0.48}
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
      camera={{ position: [0, 0, 5.4], fov: 44 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        stencil: false,
      }}
      style={{ width: '100%', height: '100%' }}
    >
      <AnimatedGyroShield isDark={isDark} />
    </Canvas>
  );
}
