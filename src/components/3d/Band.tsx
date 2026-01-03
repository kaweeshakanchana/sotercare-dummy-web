"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh } from "three";

interface BandProps {
    position: [number, number, number];
    color: string;
    radius: number;
    tube: number;
    rotationSpeed?: number;
}

export function Band({ position, color, radius, tube, rotationSpeed = 0.5 }: BandProps) {
    const meshRef = useRef<Mesh>(null);

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * rotationSpeed * 0.2;
            meshRef.current.rotation.y += delta * rotationSpeed;
        }
    });

    return (
        <mesh ref={meshRef} position={position}>
            <torusGeometry args={[radius, tube, 64, 100]} />
            <meshStandardMaterial
                color={color}
                metalness={0.9}
                roughness={0.1}
                emissive={color}
                emissiveIntensity={0.4}
            />
        </mesh>
    );
}
