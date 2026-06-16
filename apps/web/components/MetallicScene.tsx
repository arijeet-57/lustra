"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, RoundedBox, Icosahedron, Torus, Sphere, Octahedron, Cone } from "@react-three/drei";
import { ACESFilmicToneMapping } from "three";
import type { Mesh } from "three";

function SpinningCube({
  position,
  scale = 1,
  speed = 0.2,
  metalness = 1,
  roughness = 0.05,
  color = "#86868f",
}: {
  position: [number, number, number];
  scale?: number;
  speed?: number;
  metalness?: number;
  roughness?: number;
  color?: string;
}) {
  const ref = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * speed;
    ref.current.rotation.y += delta * speed * 0.7;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.8}>
      <RoundedBox ref={ref} args={[1, 1, 1]} radius={0.06} smoothness={8} scale={scale} position={position}>
        <meshPhysicalMaterial
          color={color}
          metalness={metalness}
          roughness={roughness}
          clearcoat={1}
          clearcoatRoughness={0.04}
          envMapIntensity={3.6}
        />
      </RoundedBox>
    </Float>
  );
}

function SpinningShape({
  position,
  scale = 1,
  speed = 0.15,
  kind = "icosahedron",
  color,
}: {
  position: [number, number, number];
  scale?: number;
  speed?: number;
  kind?: "icosahedron" | "torus" | "sphere" | "octahedron" | "cone";
  color?: string;
}) {
  const ref = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * speed;
    ref.current.rotation.y -= delta * speed * 0.5;
  });

  const material = (fallbackColor: string, metalness: number, roughness: number) => (
    <meshPhysicalMaterial
      color={color ?? fallbackColor}
      metalness={metalness}
      roughness={roughness}
      clearcoat={1}
      clearcoatRoughness={0.04}
      envMapIntensity={3.6}
    />
  );

  return (
    <Float speed={1} rotationIntensity={0.25} floatIntensity={0.6}>
      {kind === "icosahedron" && (
        <Icosahedron ref={ref} args={[1, 0]} scale={scale} position={position}>
          {material("#9d9da6", 1, 0.08)}
        </Icosahedron>
      )}
      {kind === "torus" && (
        <Torus ref={ref} args={[1, 0.32, 64, 128]} scale={scale} position={position}>
          {material("#7e7e87", 1, 0.03)}
        </Torus>
      )}
      {kind === "sphere" && (
        <Sphere ref={ref} args={[1, 96, 96]} scale={scale} position={position}>
          {material("#8c8c95", 1, 0.02)}
        </Sphere>
      )}
      {kind === "octahedron" && (
        <Octahedron ref={ref} args={[1, 0]} scale={scale} position={position}>
          {material("#88888f", 1, 0.06)}
        </Octahedron>
      )}
      {kind === "cone" && (
        <Cone ref={ref} args={[1, 1.6, 64]} scale={scale} position={position}>
          {material("#7e7e87", 1, 0.05)}
        </Cone>
      )}
    </Float>
  );
}

export function MetallicScene() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 9], fov: 42 }}
        gl={{ alpha: true, antialias: true, toneMapping: ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      >
        {/* Soft, even studio ambient — golden off-white diffuse fill rather than hard contrast */}
        <ambientLight intensity={0.5} color="#ffe9c4" />

        {/* Key light: golden yellow softbox, from upper-frame-right */}
        <spotLight
          position={[6, 7, 6]}
          angle={0.55}
          penumbra={0.8}
          intensity={3.4}
          color="#ffcc7a"
          distance={30}
        />

        {/* Studio fill: warm off-white, opposite the key, keeps shadows soft not black */}
        <directionalLight position={[-7, -2, -6]} intensity={0.95} color="#ffe6b8" />

        {/* Overhead golden bounce, like a studio ceiling softbox */}
        <directionalLight position={[0, 8, 2]} intensity={0.8} color="#ffc468" />

        {/* Low front fill: faint, keeps shadow side from going dark */}
        <directionalLight position={[0, -4, 4]} intensity={0.34} color="#ffe1ac" />

        {/* Lower environment intensity so the neutral studio HDRI doesn't wash out the golden cast */}
        <Environment preset="studio" environmentIntensity={0.55} resolution={1024} />
        <fog attach="fog" args={["#c9cad1", 10, 26]} />

        {/* Five-point spread: four corners + top-center, kept off-axis from the camera so nothing overlaps */}
        <SpinningCube position={[-5, 2.4, -4]} scale={2.3} speed={0.216} />
        <SpinningShape position={[5, -2.4, -4]} scale={1.8} speed={0.144} kind="sphere" color="#76767f" />
        <SpinningShape position={[5, 2.6, -6]} scale={1.7} speed={0.312} kind="octahedron" color="#9a9aa2" />
        <SpinningShape position={[-5, -2.6, -6]} scale={1.9} speed={0.24} kind="icosahedron" />
        <SpinningShape position={[0, 3.6, -8]} scale={2.1} speed={0.12} kind="torus" />
      </Canvas>

      {/* Cinematic vignette + fade into the page background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 40%, transparent 35%, rgba(15,15,20,0.16) 100%), linear-gradient(180deg, var(--bg) 0%, transparent 18%, transparent 75%, var(--bg) 100%)",
        }}
      />
    </div>
  );
}
