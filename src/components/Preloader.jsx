import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Text } from '@react-three/drei';
import * as THREE from 'three';

const Drone = ({ positionRef, sprayRef }) => {
  const group = useRef();
  
  useFrame((state) => {
    if (group.current) {
        group.current.children.forEach(child => {
            if (child.name === 'propeller') {
                child.rotation.y -= 0.8;
            }
        });
        
        // Tilt drone slightly based on movement
        group.current.rotation.z = -0.15;
        group.current.rotation.y = 0.25; 
        group.current.rotation.x = 0.1;
    }
  });

  return (
    <group ref={(el) => { group.current = el; if(positionRef) positionRef.current = el; }} scale={0.8}>
      {/* Main Body - sleek and white */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.1, 32]} />
        <meshStandardMaterial color="#ffffff" metalness={0.1} roughness={0.2} />
      </mesh>
      {/* Central Dome */}
      <mesh position={[0, 0.05, 0]} castShadow>
        <sphereGeometry args={[0.2, 32, 16, 0, Math.PI * 2, 0, Math.PI/2]} />
        <meshStandardMaterial color="#f0f0f0" metalness={0.3} roughness={0.1} />
      </mesh>

      {/* Arms & Props */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i * Math.PI) / 3;
        const radius = 0.8;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        return (
          <group key={i}>
            <mesh position={[x/2, 0, z/2]} rotation={[0, -angle, Math.PI/2]} castShadow>
              <cylinderGeometry args={[0.02, 0.02, radius, 8]} />
              <meshStandardMaterial color="#dddddd" metalness={0.5} roughness={0.3} />
            </mesh>
            <mesh position={[x, 0.08, z]} castShadow>
              <cylinderGeometry args={[0.08, 0.08, 0.1, 16]} />
              <meshStandardMaterial color="#ffffff" metalness={0.4} />
            </mesh>
            <mesh position={[x, 0.14, z]} name="propeller">
              <boxGeometry args={[0.6, 0.01, 0.03]} />
              <meshStandardMaterial color="#D4AF37" transparent opacity={0.6} metalness={0.8} roughness={0.2} />
            </mesh>
          </group>
        );
      })}
      
      {/* Paint Tank */}
      <mesh position={[0, -0.15, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.2, 32]} />
        <meshStandardMaterial color="#ffffff" metalness={0.2} roughness={0.1} />
      </mesh>

      {/* Spray Nozzle */}
      <mesh position={[0, -0.25, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.02, 0.1, 16]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.8} />
      </mesh>

      {/* Paint Spray Cone */}
      <mesh position={[0, -0.25, -0.5]} rotation={[Math.PI/2, 0, 0]} ref={sprayRef}>
        <coneGeometry args={[0.3, 1.0, 16]} />
        <meshBasicMaterial color="#1E3F33" transparent opacity={0.15} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
};

const Scene = ({ onComplete }) => {
  const droneRef = useRef();
  const sprayRef = useRef();
  const planeRef = useRef(new THREE.Plane(new THREE.Vector3(1, 0, 0), -5));

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const duration = 4.0; // Drawing time
    
    if (droneRef.current && t < duration) {
        // Sweep from left to right
        const progress = t / duration; // 0 to 1
        // Ease in out
        const ease = progress < 0.5 ? 2 * progress * progress : -1 + (4 - 2 * progress) * progress;
        
        const xPos = -4 + (ease * 8);
        const yPos = Math.sin(t * Math.PI * 4) * 0.4; // Up/down painting motion
        
        droneRef.current.position.set(xPos, yPos, 2.5);
        planeRef.current.constant = xPos + 0.2; // Lead plane slightly ahead of drone
        
        if (sprayRef.current) {
            sprayRef.current.scale.set(1 + Math.sin(t * 15)*0.1, 1 + Math.sin(t * 15)*0.1, 1); // Pulse
        }
    } else if (droneRef.current && t >= duration && t < duration + 1.5) {
       // Drone gracefully flies away and up
       const exitProgress = (t - duration) / 1.5;
       droneRef.current.position.y += 0.08 + (exitProgress * 0.1);
       droneRef.current.position.z += 0.15;
       droneRef.current.rotation.x -= 0.02;
       
       if(sprayRef.current) sprayRef.current.visible = false;
    } else if (t >= duration + 1.5) {
       onComplete();
    }
  });

  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 10, 5]} intensity={1.5} castShadow />
      <directionalLight position={[-5, 5, 2]} intensity={0.5} />
      <Environment preset="city" />
      
      <color attach="background" args={['#F9F9F9']} />
      
      <Drone positionRef={droneRef} sprayRef={sprayRef} />
      
      <Text
        position={[0, 0, 0]}
        fontSize={1.8}
        letterSpacing={0.15}
        color="#1E3F33"
        material-clippingPlanes={[planeRef.current]}
        material-clipShadows={true}
      >
        UTSEDHA
      </Text>
    </>
  );
};

export default function Preloader({ onComplete }) {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 9999, background: '#F9F9F9' }}>
      <Canvas shadows camera={{ position: [0, 0, 6.5], fov: 40 }} gl={{ localClippingEnabled: true, antialias: true }}>
        <Scene onComplete={onComplete} />
      </Canvas>
      <div style={{ position: 'absolute', bottom: '10%', left: '50%', transform: 'translateX(-50%)', fontFamily: 'Outfit, sans-serif', color: '#1E3F33', letterSpacing: '2px', fontSize: '0.8rem', opacity: 0.6 }}>
        INITIALIZING CORE SYSTEMS...
      </div>
    </div>
  );
}
