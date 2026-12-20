"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useBox } from "@react-three/cannon";
import * as THREE from "three";
import { determineTopFace } from "@/lib/dice-geometry";

interface DiceProps {
  onResult?: (value: number) => void;
  throwTrigger: number;
  size?: number;
}

export default function Dice({ onResult, throwTrigger, size = 1 }: DiceProps) {
  const [rolling, setRolling] = useState(false);
  const settled = useRef(false);
  const throwCount = useRef(0);
  const settleTimer = useRef<NodeJS.Timeout | null>(null);

  const [ref, api] = useBox(() => ({
    mass: 1,
    args: [size, size, size],
    position: [0, 4, 0],
    rotation: [
      Math.random() * Math.PI * 2,
      Math.random() * Math.PI * 2,
      Math.random() * Math.PI * 2,
    ],
    linearDamping: 0.3,
    angularDamping: 0.25,
    sleepSpeedLimit: 0.15,
    sleepTimeLimit: 0.2,
    material: { friction: 0.6, restitution: 0.35 },
  }));

  useEffect(() => {
    const unsubVelocity = api.velocity.subscribe((v) => {
      const speed = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);

      if (speed < 0.15 && rolling && !settled.current) {
        if (!settleTimer.current) {
          settleTimer.current = setTimeout(() => {
            settled.current = true;
            setRolling(false);

            const unsubRotation = api.rotation.subscribe((r) => {
              const quat = new THREE.Quaternion();
              quat.setFromEuler(new THREE.Euler(r[0], r[1], r[2]));
              const result = determineTopFace({
                x: quat.x,
                y: quat.y,
                z: quat.z,
                w: quat.w,
              }, size);
              onResult?.(result);
              unsubRotation();
            });
            settleTimer.current = null;
          }, 300);
        }
      } else if (speed > 0.5) {
        if (settleTimer.current) {
          clearTimeout(settleTimer.current);
          settleTimer.current = null;
        }
      }
    });

    return () => {
      unsubVelocity();
      if (settleTimer.current) clearTimeout(settleTimer.current);
    };
  }, [api, rolling, onResult, size]);

  useEffect(() => {
    if (throwTrigger === 0) return;
    if (throwTrigger === throwCount.current) return;

    throwCount.current = throwTrigger;
    settled.current = false;
    setRolling(true);

    if (settleTimer.current) {
      clearTimeout(settleTimer.current);
      settleTimer.current = null;
    }

    api.wakeUp();
    api.position.set(0, 5, 0);
    api.velocity.set(0, 0, 0);
    api.angularVelocity.set(0, 0, 0);
    api.rotation.set(
      Math.random() * Math.PI * 2,
      Math.random() * Math.PI * 2,
      Math.random() * Math.PI * 2
    );

    const forceX = (Math.random() - 0.5) * 8;
    const forceY = -12 - Math.random() * 6;
    const forceZ = (Math.random() - 0.5) * 8;
    api.applyImpulse([forceX, forceY, forceZ], [0, 0, 0]);

    const torqueX = (Math.random() - 0.5) * 20;
    const torqueY = (Math.random() - 0.5) * 20;
    const torqueZ = (Math.random() - 0.5) * 20;
    api.applyTorque([torqueX, torqueY, torqueZ]);
  }, [throwTrigger, api]);

  useFrame(() => {
    if (ref.current) {
      ref.current.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });
    }
  });

  const faceColors = ["#D01452", "#00D4F5", "#C8A84B", "#46D369", "#FF6B35", "#9B59B6"];

  return (
    <group ref={ref}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[size, size, size]} />
        <meshPhysicalMaterial
          color="#e8e8e8"
          roughness={0.15}
          metalness={0.05}
          clearcoat={0.8}
          clearcoatRoughness={0.1}
        />
      </mesh>
      {(() => {
        const normals: [number, number, number][] = [
          [0, 0, 1], [0, 0, -1], [1, 0, 0],
          [-1, 0, 0], [0, 1, 0], [0, -1, 0],
        ];
        const faceValues = [2, 5, 3, 4, 1, 6];
        const half = size / 2 + 0.001;

        return faceValues.map((faceVal, idx) => {
          const n = normals[idx];
          return (
            <mesh
              key={faceVal}
              position={[n[0] * half, n[1] * half, n[2] * half]}
              rotation={[
                n[1] !== 0 ? (n[1] > 0 ? -Math.PI / 2 : Math.PI / 2) : 0,
                n[0] !== 0 ? (n[0] > 0 ? Math.PI / 2 : -Math.PI / 2) : 0,
                0,
              ]}
            >
              <planeGeometry args={[size * 0.75, size * 0.75]} />
              <meshStandardMaterial
                color={faceColors[faceVal - 1]}
                transparent
                opacity={0.95}
                side={THREE.DoubleSide}
              />
            </mesh>
          );
        });
      })()}
    </group>
  );
}
