'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

/**
 * Wireframe head with rotation animation
 */
function WireframeHead() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.003
      meshRef.current.rotation.x += 0.0008
      // Add subtle scale pulsing
      meshRef.current.scale.x = 0.8 + Math.sin(Date.now() * 0.001) * 0.05
      meshRef.current.scale.y = 0.8 + Math.sin(Date.now() * 0.001) * 0.05
      meshRef.current.scale.z = 0.8 + Math.sin(Date.now() * 0.001) * 0.05
    }
  })

  return (
    <Sphere ref={meshRef} args={[2, 64, 64]} scale={0.8}>
      <meshStandardMaterial 
        color="#3b82f6" 
        wireframe 
        emissive="#1e40af" 
        emissiveIntensity={0.5}
      />
    </Sphere>
  )
}

/**
 * Floating particle system representing AI analysis
 */
function ParticleSystem() {
  const particlesRef = useRef<THREE.Points>(null)

  const particles = useMemo(() => {
    const particlesGeometry = new THREE.BufferGeometry()
    const particlesCount = 1000
    const positions = new Float32Array(particlesCount * 3)

    for (let i = 0; i < particlesCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 20
      positions[i + 1] = (Math.random() - 0.5) * 20
      positions[i + 2] = (Math.random() - 0.5) * 20
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return particlesGeometry
  }, [])

  useFrame(() => {
    if (particlesRef.current) {
      particlesRef.current.rotation.x += 0.0001
      particlesRef.current.rotation.y += 0.0002
    }
  })

  return (
    <points ref={particlesRef} geometry={particles}>
      <pointsMaterial 
        size={0.1} 
        color="#06b6d4" 
        sizeAttenuation 
        transparent 
        opacity={0.6}
      />
    </points>
  )
}

/**
 * Orbiting analysis rings
 */
function AnalysisRings() {
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)

  useFrame(() => {
    if (ring1Ref.current) ring1Ref.current.rotation.z += 0.003
    if (ring2Ref.current) ring2Ref.current.rotation.z -= 0.002
    if (ring3Ref.current) ring3Ref.current.rotation.x += 0.001
  })

  return (
    <>
      {/* Ring 1 - Purple */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.5, 0, 0]}>
        <torusGeometry args={[3, 0.1, 16, 100]} />
        <meshStandardMaterial color="#a855f7" emissive="#7e22ce" emissiveIntensity={0.6} />
      </mesh>

      {/* Ring 2 - Cyan */}
      <mesh ref={ring2Ref} rotation={[0, Math.PI / 3, 0]}>
        <torusGeometry args={[3.5, 0.08, 16, 100]} />
        <meshStandardMaterial color="#06b6d4" emissive="#0891b2" emissiveIntensity={0.6} />
      </mesh>

      {/* Ring 3 - Pink */}
      <mesh ref={ring3Ref} rotation={[Math.PI / 4, 0, Math.PI / 2]}>
        <torusGeometry args={[2.5, 0.12, 16, 100]} />
        <meshStandardMaterial color="#ec4899" emissive="#be185d" emissiveIntensity={0.5} />
      </mesh>
    </>
  )
}

/**
 * Main 3D canvas container
 */
export function Canvas3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 50 }}
      style={{ width: '100%', height: '100%' }}
      gl={{ 
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true,
      }}
    >
      {/* Lighting setup */}
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#a855f7" />
      <pointLight position={[-10, -10, 10]} intensity={0.8} color="#06b6d4" />
      <pointLight position={[0, 0, -10]} intensity={0.6} color="#ec4899" />

      {/* Background */}
      <color attach="background" args={['#0f172a']} />

      {/* Scene components */}
      <AnalysisRings />
      <WireframeHead />
      <ParticleSystem />

      {/* Controls */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={1}
        maxPolarAngle={Math.PI}
        minPolarAngle={0}
      />
    </Canvas>
  )
}
