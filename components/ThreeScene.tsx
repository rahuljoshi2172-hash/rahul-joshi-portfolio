"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, RoundedBox, Sphere, Icosahedron } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Objects() {
  const group = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * .035;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * .08, .025);
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, state.pointer.x * .18, .025);
  });
  return <group ref={group}>
    <Float speed={1.1} rotationIntensity={.35} floatIntensity={.5}>
      <Icosahedron args={[.72, 1]} position={[-2.2, 1.1, -1]}>
        <meshPhysicalMaterial color="#FF6F61" roughness={.16} metalness={.25} transmission={.25} thickness={.7} />
      </Icosahedron>
    </Float>
    <Float speed={1.4} rotationIntensity={.5} floatIntensity={.7}>
      <mesh position={[2.1, .4, -1.8]} rotation={[.6,.2,.4]}>
        <torusGeometry args={[.8, .19, 24, 90]} />
        <meshPhysicalMaterial color="#6B5B95" roughness={.12} metalness={.55} clearcoat={1} />
      </mesh>
    </Float>
    <Float speed={.9} rotationIntensity={.4} floatIntensity={.6}>
      <Sphere args={[.42, 32, 32]} position={[1.55,-1.35,-.7]}>
        <MeshDistortMaterial color="#92A8D1" speed={1.5} distort={.2} roughness={.2} metalness={.3}/>
      </Sphere>
    </Float>
    <Float speed={1.2} rotationIntensity={.4} floatIntensity={.5}>
      <RoundedBox args={[.75,.75,.75]} radius={.12} smoothness={4} position={[-1.7,-1.1,-1.2]}>
        <meshPhysicalMaterial color="#88B04B" roughness={.2} metalness={.3} clearcoat={1}/>
      </RoundedBox>
    </Float>
  </group>;
}
export default function ThreeScene() {
  return <div aria-hidden="true" className="absolute inset-0 pointer-events-none opacity-80">
    <Canvas camera={{position:[0,0,6],fov:50}} dpr={[1,1.5]} gl={{alpha:true,antialias:true}} fallback={<div className="absolute inset-0 bg-gradient-to-br from-purple/20 to-coral/10"/>}>
      <ambientLight intensity={1.2}/><pointLight position={[3,4,4]} intensity={2.5} color="#F7CAC9"/><pointLight position={[-4,-2,3]} intensity={1.8} color="#92A8D1"/>
      <Objects/>
    </Canvas>
  </div>;
}
