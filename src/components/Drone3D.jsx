import React, { useRef, Suspense, Component, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, OrbitControls, ContactShadows, Float, useFBX, useTexture } from '@react-three/drei';
import * as THREE from 'three';

// --- ErrorBoundary to gracefully fallback if model is broken ---
class ModelErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

// --- Component to load the provided Drone FBX model ---
const ImportedDroneModel = () => {
  const fbx = useFBX('/vampire/BabaYaga.fbx');
  const [base, metallic, normal, roughness] = useTexture([
    '/vampire/BabaYaga_BaseColor.png',
    '/vampire/BabaYaga_Metallic.png',
    '/vampire/BabaYaga_Normal.png',
    '/vampire/BabaYaga_Roughness.png',
  ]);

  useMemo(() => {
    base.colorSpace = THREE.SRGBColorSpace;
    fbx.traverse((child) => {
      if (child.isMesh) {
        child.material = new THREE.MeshStandardMaterial({
          map: base,
          metalnessMap: metallic,
          normalMap: normal,
          roughnessMap: roughness,
          metalness: 1.0,
          roughness: 1.0,
        });
      }
    });
  }, [fbx, base, metallic, normal, roughness]);

  const group = useRef();

  useFrame((state) => {
    if (group.current) {
      // Add slight hover physics
       const t = state.clock.getElapsedTime();
       group.current.position.y = Math.sin(t * 1.5) * 0.1;
       group.current.rotation.x = Math.sin(t * 0.5) * 0.05 + 0.1;
       group.current.rotation.z = Math.sin(t * 1) * 0.05;
    }
  });

  return (
    <group ref={group} scale={0.009} position={[0, -0.2, 0]}>
       <primitive object={fbx} />
    </group>
  );
};

// --- Procedural Fallback Drone (Hyper-realistic Quadcopter) ---
const HyperrealisticQuadcopter = () => {
  const group = useRef();
  const propellersGroup = useRef();

  useFrame((state) => {
    if (propellersGroup.current) {
      propellersGroup.current.children.forEach((child, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        const prop = child.children.find(c => c.name === 'propeller');
        if (prop) {
            prop.rotation.y += dir * 0.8;
        }
      });
    }
  });

  return (
    <group ref={group} scale={1.8}>
      <Float speed={2.5} rotationIntensity={0.2} floatIntensity={0.3}>
        
        {/* Main Body Shell */}
        <mesh castShadow receiveShadow position={[0, 0.05, 0]}>
          <boxGeometry args={[0.3, 0.08, 0.45]} />
          <meshStandardMaterial color="#111111" roughness={0.2} metalness={0.8} />
        </mesh>
        
        {/* Top Battery Pack */}
        <mesh castShadow position={[0, 0.11, -0.05]}>
          <boxGeometry args={[0.18, 0.05, 0.25]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.6} metalness={0.3} />
        </mesh>

        {/* LED Indicators */}
        <mesh position={[0, 0.14, -0.1]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 0.015, 16]} />
          <meshStandardMaterial color="#000000" metalness={0.5} />
        </mesh>
        <mesh position={[0, 0.15, -0.1]}>
          <sphereGeometry args={[0.012, 16, 16]} />
          <meshBasicMaterial color="#0d6efd" />
        </mesh>

        {/* Lower Chassis Plate */}
        <mesh castShadow position={[0, -0.01, 0]}>
          <boxGeometry args={[0.25, 0.02, 0.4]} />
          <meshStandardMaterial color="#222222" roughness={0.4} metalness={0.8} />
        </mesh>

        {/* Quadcopter Arms & Motors (4 total) */}
        <group ref={propellersGroup}>
          {[
            { x: 1, z: 1 }, 
            { x: -1, z: 1 }, 
            { x: 1, z: -1 }, 
            { x: -1, z: -1 }
          ].map((dir, i) => {
            const armLen = 0.4;
            const armX = dir.x * (0.1 + armLen / 2);
            const armZ = dir.z * (0.15 + armLen / 2);
            const rotY = Math.atan2(dir.x, dir.z);

            return (
              <group key={i}>
                <mesh position={[armX, 0.02, armZ]} rotation={[0, rotY, 0]}>
                  <boxGeometry args={[0.03, 0.025, armLen]} />
                  <meshStandardMaterial color="#151515" roughness={0.3} metalness={0.9} />
                </mesh>

                <group position={[dir.x * 0.35, 0.05, dir.z * 0.4]}>
                  <mesh>
                    <cylinderGeometry args={[0.045, 0.045, 0.06, 24]} />
                    <meshStandardMaterial color="#0a0a0a" metalness={0.9} roughness={0.2} />
                  </mesh>
                  <mesh position={[0, 0.035, 0]}>
                    <cylinderGeometry args={[0.04, 0.04, 0.03, 24]} />
                    <meshStandardMaterial color="#b87333" metalness={1} roughness={0.5} />
                  </mesh>
                  <mesh position={[0, 0.05, 0]}>
                    <cylinderGeometry args={[0.05, 0.05, 0.03, 24]} />
                    <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
                  </mesh>
                  <mesh position={[0, -0.15, 0]}>
                    <cylinderGeometry args={[0.008, 0.008, 0.25, 8]} />
                    <meshStandardMaterial color="#222222" metalness={0.6} />
                  </mesh>
                  <mesh position={[0, -0.28, 0]}>
                    <sphereGeometry args={[0.015]} />
                    <meshStandardMaterial color="#555555" roughness={0.8} />
                  </mesh>
                  <group position={[0, 0.075, 0]} name="propeller">
                    <mesh>
                      <cylinderGeometry args={[0.015, 0.015, 0.02, 16]} />
                      <meshStandardMaterial color="#d4af37" metalness={0.8} />
                    </mesh>
                    <mesh position={[0, 0, 0]}>
                      <boxGeometry args={[0.42, 0.004, 0.03]} />
                      <meshStandardMaterial color="#050505" opacity={0.85} transparent metalness={0.6} roughness={0.2} />
                    </mesh>
                  </group>
                </group>
              </group>
            );
          })}
        </group>

        {/* High-Tech Camera Gimbal System */}
        <group position={[0, -0.05, 0.15]}>
          <mesh position={[-0.04, -0.02, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.03]} />
            <meshStandardMaterial color="#111" />
          </mesh>
          <mesh position={[0.04, -0.02, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.03]} />
            <meshStandardMaterial color="#111" />
          </mesh>
          <mesh position={[0, -0.05, 0]}>
            <boxGeometry args={[0.12, 0.02, 0.08]} />
            <meshStandardMaterial color="#222" metalness={0.8} roughness={0.4} />
          </mesh>
          <mesh position={[0.05, -0.1, 0.01]}>
            <boxGeometry args={[0.015, 0.1, 0.015]} />
            <meshStandardMaterial color="#333" metalness={0.9} />
          </mesh>
          <mesh position={[0, -0.13, 0.03]}>
            <boxGeometry args={[0.08, 0.06, 0.06]} />
            <meshStandardMaterial color="#1a1a1a" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.13, 0.07]} rotation={[Math.PI/2, 0, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.03, 24]} />
            <meshStandardMaterial color="#111" metalness={0.9} />
          </mesh>
          <mesh position={[0, -0.13, 0.086]} rotation={[Math.PI/2, 0, 0]}>
            <cylinderGeometry args={[0.018, 0.018, 0.005, 24]} />
            <meshPhysicalMaterial 
               color="#0d6efd" 
               metalness={0.9} 
               roughness={0} 
               transmission={1} 
               thickness={0.5} 
               clearcoat={1} 
            />
          </mesh>
        </group>

        {/* Utsedha Paint Payload Module */}
        <group position={[0, -0.1, -0.05]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.06, 0.06, 0.15, 24]} />
            <meshStandardMaterial color="#111" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.09, 0]}>
            <coneGeometry args={[0.06, 0.05, 24]} />
            <meshStandardMaterial color="#111" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.13, 0]}>
            <cylinderGeometry args={[0.01, 0.003, 0.06, 16]} />
            <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.1} />
          </mesh>
        </group>
        
      </Float>
    </group>
  );
};

export default function Drone3D() {
  return (
    <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0, zIndex: 1, pointerEvents: 'none' }}>
      <Canvas shadows camera={{ position: [0, 1.5, 6], fov: 35 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 15, 10]} intensity={1.5} castShadow />
        <spotLight position={[-10, 10, -10]} intensity={1} angle={0.3} penumbra={1} castShadow />
        <pointLight position={[0, -5, 5]} intensity={0.5} color="#5B88B2" />
        
        <Environment preset="city" />
        
        {/* We wrap the imported model in an ErrorBoundary and Suspense 
            so it gracefully falls back to the generated quadcopter if the user hasn't
            downloaded the drone.glb file to their public folder yet. */}
        <ModelErrorBoundary fallback={<HyperrealisticQuadcopter />}>
          <Suspense fallback={null}>
            <ImportedDroneModel />
          </Suspense>
        </ModelErrorBoundary>
        
        <ContactShadows position={[0, -1.5, 0]} opacity={0.6} scale={15} blur={2.5} far={4} color="#5B88B2" />

        <OrbitControls 
          enablePan={false} 
          enableZoom={false} 
          minPolarAngle={Math.PI / 4} 
          maxPolarAngle={Math.PI / 1.5}
          target={[0, 1.0, 0]}
          makeDefault
        />
      </Canvas>
    </div>
  );
}
