import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface ShieldSceneProps {
  isDark: boolean;
}

const PARTICLE_COUNT = 130;
const MAX_TILT = 0.22;

/**
 * Apple style 3D Spatial Glass centerpiece.
 * Translucent beveled shield, faceted glass core, precision specular rings,
 * and three orbiting crystal satellites — lightweight primitives, zero HDR downloads.
 */
function SpatialGlassCore({ isDark }: ShieldSceneProps) {
  const outerRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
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
    shape.moveTo(0, 1.38);
    shape.lineTo(1.06, 0.94);
    shape.lineTo(0.95, -0.18);
    shape.lineTo(0.46, -1.0);
    shape.lineTo(0, -1.34);
    shape.lineTo(-0.46, -1.0);
    shape.lineTo(-0.95, -0.18);
    shape.lineTo(-1.06, 0.94);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.26,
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
      const radius = 2.08 + ((i * 31) % 100) / 145;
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
    const lerp = Math.min(1, delta * 3.5);

    if (outerRef.current) {
      const targetRotY = t * 0.16 + pointerRef.current.x * MAX_TILT * 2.2;
      const targetRotX = pointerRef.current.y * MAX_TILT * 1.4;
      outerRef.current.rotation.y += (targetRotY - outerRef.current.rotation.y) * lerp;
      outerRef.current.rotation.x += (targetRotX - outerRef.current.rotation.x) * lerp;
    }

    if (coreRef.current) {
      coreRef.current.rotation.x = t * 0.26;
      coreRef.current.rotation.y = -t * 0.34;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.2;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.14;
    }

    if (satGroupRef.current) {
      satGroupRef.current.rotation.y = t * 0.28;
      satGroupRef.current.rotation.x = Math.sin(t * 0.25) * 0.18;
    }
  });

  const glassTint = isDark ? '#99f6e4' : '#0f766e';
  const bodyColor = isDark ? '#1e293b' : '#e2e8f0';
  const accentColor = isDark ? '#2dd4bf' : '#0d9488';
  const rimBlue = isDark ? '#38bdf8' : '#0284c7';
  const ringMetallic = isDark ? '#e2e8f0' : '#475569';

  return (
    <>
      <ambientLight intensity={isDark ? 0.85 : 1.15} />
      <directionalLight position={[5, 6, 6]} intensity={isDark ? 1.8 : 1.2} color="#ffffff" />
      <directionalLight position={[-5, 2, 4]} intensity={isDark ? 1.3 : 0.9} color={accentColor} />
      <directionalLight position={[3, -5, -2]} intensity={isDark ? 0.9 : 0.6} color={rimBlue} />

      <Float speed={1.6} rotationIntensity={0.09} floatIntensity={0.22}>
        <group ref={outerRef} scale={1.06}>
          {/* Sculpted translucent glass shield */}
          <mesh geometry={shieldGeo}>
            <meshPhongMaterial
              color={bodyColor}
              emissive={isDark ? '#0f766e' : '#ccfbf1'}
              emissiveIntensity={isDark ? 0.16 : 0.08}
              specular="#ffffff"
              shininess={110}
              transparent
              opacity={isDark ? 0.42 : 0.36}
            />
          </mesh>

          {/* Subtle glass wireframe rim */}
          <mesh geometry={shieldGeo} scale={1.02}>
            <meshBasicMaterial
              color={glassTint}
              wireframe
              transparent
              opacity={isDark ? 0.24 : 0.22}
            />
          </mesh>

          {/* Inner rotating glass crystal */}
          <mesh ref={coreRef} scale={0.62}>
            <icosahedronGeometry args={[1, 0]} />
            <meshPhongMaterial
              color={accentColor}
              specular="#ffffff"
              shininess={140}
              transparent
              opacity={isDark ? 0.48 : 0.38}
            />
          </mesh>

          {/* Primary metallic specular orbit ring */}
          <mesh ref={ringARef} rotation={[Math.PI * 0.4, 0.28, 0]}>
            <torusGeometry args={[1.76, 0.018, 8, 64]} />
            <meshPhongMaterial
              color={accentColor}
              specular="#ffffff"
              shininess={120}
              transparent
              opacity={0.72}
            />
          </mesh>

          {/* Secondary hairline brushed ring */}
          <mesh ref={ringBRef} rotation={[-Math.PI * 0.35, -0.32, 0.2]}>
            <torusGeometry args={[2.06, 0.012, 8, 64]} />
            <meshPhongMaterial
              color={ringMetallic}
              specular="#ffffff"
              shininess={90}
              transparent
              opacity={isDark ? 0.48 : 0.38}
            />
          </mesh>

          {/* Three orbiting spatial glass satellites */}
          <group ref={satGroupRef}>
            <mesh position={[1.78, 0.42, 0.35]}>
              <octahedronGeometry args={[0.11, 0]} />
              <meshPhongMaterial color={glassTint} specular="#ffffff" shininess={140} transparent opacity={0.85} />
            </mesh>
            <mesh position={[-1.65, -0.58, 0.55]}>
              <octahedronGeometry args={[0.09, 0]} />
              <meshPhongMaterial color={rimBlue} specular="#ffffff" shininess={140} transparent opacity={0.8} />
            </mesh>
            <mesh position={[0.32, 1.82, -0.45]}>
              <octahedronGeometry args={[0.08, 0]} />
              <meshPhongMaterial color="#ffffff" specular="#ffffff" shininess={160} transparent opacity={0.75} />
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
          size={0.038}
          sizeAttenuation
          transparent
          opacity={isDark ? 0.6 : 0.42}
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
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        stencil: false,
      }}
      style={{ width: '100%', height: '100%' }}
    >
      <SpatialGlassCore isDark={isDark} />
    </Canvas>
  );
}
