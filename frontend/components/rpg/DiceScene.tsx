"use client";

import { Canvas } from "@react-three/fiber";
import { Physics, usePlane } from "@react-three/cannon";
import { Environment, ContactShadows } from "@react-three/drei";
import { Suspense } from "react";
import Dice from "./Dice";

function Floor() {
  const [ref] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, 0, 0],
    material: { friction: 0.8, restitution: 0.2 },
  }));

  return (
    <mesh ref={ref} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[20, 20]} />
      <meshStandardMaterial
        color="#0a0a1a"
        roughness={0.9}
        metalness={0.1}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}

function GridFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
      <planeGeometry args={[20, 20]} />
      <meshStandardMaterial
        color="#0d1117"
        roughness={0.95}
        metalness={0.05}
      />
    </mesh>
  );
}

interface DiceSceneProps {
  onResult?: (value: number) => void;
  throwTrigger: number;
}

export default function DiceScene({ onResult, throwTrigger }: DiceSceneProps) {
  return (
    <div className="w-full h-[400px] md:h-[500px] rounded-xl overflow-hidden border border-white/5 bg-[#060a10]">
      <Canvas
        shadows
        camera={{ position: [0, 6, 8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <directionalLight
            position={[5, 8, 5]}
            intensity={1.2}
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-camera-far={20}
            shadow-camera-left={-5}
            shadow-camera-right={5}
            shadow-camera-top={5}
            shadow-camera-bottom={-5}
          />
          <pointLight position={[-3, 5, -3]} intensity={0.5} color="#00D4F5" />
          <pointLight position={[3, 5, 3]} intensity={0.3} color="#D01452" />

          <Physics
            gravity={[0, -40, 0]}
            defaultContactMaterial={{ restitution: 0.3, friction: 0.6 }}
            allowSleep
          >
            <Dice onResult={onResult} throwTrigger={throwTrigger} />
            <Floor />
          </Physics>

          <GridFloor />

          <ContactShadows
            position={[0, 0.01, 0]}
            opacity={0.6}
            scale={10}
            blur={2}
            far={4}
          />

          <Environment preset="night" />

          <fog attach="fog" args={["#060a10", 8, 25]} />
        </Suspense>
      </Canvas>
    </div>
  );
}
