"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Edges, Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function LumennPrismMesh() {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.28;
      outerRef.current.rotation.x = Math.sin(t * 0.4) * 0.22 + state.pointer.y * 0.25;
      outerRef.current.rotation.z = Math.cos(t * 0.3) * 0.12 - state.pointer.x * 0.2;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.55;
      innerRef.current.rotation.x += delta * 0.35;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.22;
      ring1Ref.current.rotation.x = 1.15 + state.pointer.y * 0.18;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.18;
      ring2Ref.current.rotation.y = 0.7 + state.pointer.x * 0.22;
    }
  });

  return (
    <group>
      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.6}>
        {/* Outer Machined Obsidian-Plum Faceted Prism */}
        <mesh ref={outerRef} scale={1.48}>
          <octahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color="#2A103D"
            emissive="#190826"
            emissiveIntensity={0.55}
            metalness={0.78}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.08}
            iridescence={1}
            iridescenceIOR={1.35}
            flatShading
          />
          <Edges scale={1.005} threshold={15} color="#D01452" />
        </mesh>

        {/* Inner Glowing Crimson Core */}
        <mesh ref={innerRef} scale={0.62}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#D01452"
            emissive="#D01452"
            emissiveIntensity={2.2}
            roughness={0.2}
            metalness={0.8}
            wireframe
          />
        </mesh>
      </Float>

      {/* Machined Orbital Rings */}
      <mesh ref={ring1Ref} scale={2.15}>
        <torusGeometry args={[1, 0.012, 16, 96]} />
        <meshStandardMaterial
          color="#39FF14"
          emissive="#39FF14"
          emissiveIntensity={1.6}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      <mesh ref={ring2Ref} scale={2.55}>
        <torusGeometry args={[1, 0.008, 16, 96]} />
        <meshStandardMaterial
          color="#D01452"
          emissive="#D01452"
          emissiveIntensity={1.1}
          roughness={0.2}
          metalness={0.85}
        />
      </mesh>

      <Sparkles
        count={48}
        scale={5.5}
        size={1.8}
        speed={0.35}
        opacity={0.65}
        color="#39FF14"
      />
      <Sparkles
        count={36}
        scale={5}
        size={2.2}
        speed={0.25}
        opacity={0.6}
        color="#D01452"
      />
    </group>
  );
}

export default function HeroPrism3D() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.6], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.45} color="#c4b5fd" />
      <directionalLight position={[4, 5, 4]} intensity={2.4} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={5.5} color="#D01452" />
      <pointLight position={[3, -3, 2]} intensity={3.2} color="#39FF14" />
      <LumennPrismMesh />
    </Canvas>
  );
}
