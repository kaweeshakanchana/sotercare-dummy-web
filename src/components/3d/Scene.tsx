"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, PerspectiveCamera, Float, Stars, Sparkles } from "@react-three/drei";
import { Band } from "./Band";
import { Suspense } from "react";

export default function Scene() {
    return (
        <div className="absolute inset-0 z-0 h-screen w-full pointer-events-none">
            <Canvas className="pointer-events-auto">
                <Suspense fallback={null}>
                    <PerspectiveCamera makeDefault position={[0, 0, 8]} />

                    <ambientLight intensity={0.5} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#0066FF" />
                    <pointLight position={[-10, -10, -10]} intensity={1} color="#10B981" />

                    <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                    <Sparkles count={50} scale={10} size={4} speed={0.4} opacity={0.5} color="#0066FF" />

                    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
                        {/* Wrist Band - Blue */}
                        <Band position={[-1.5, 0.5, 0]} color="#0066FF" radius={1.2} tube={0.15} />
                    </Float>

                    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.8}>
                        {/* Thigh Band - Green/Teal indicating motion/bio */}
                        <Band position={[2, -0.5, -1]} color="#10B981" radius={1.8} tube={0.2} />
                    </Float>

                    <Environment preset="city" />
                    <OrbitControls
                        enableZoom={false}
                        enablePan={false}
                        autoRotate
                        autoRotateSpeed={0.5}
                        maxPolarAngle={Math.PI / 1.5}
                        minPolarAngle={Math.PI / 3}
                    />
                </Suspense>
            </Canvas>
        </div>
    );
}
