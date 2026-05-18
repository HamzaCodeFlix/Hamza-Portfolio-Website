import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Particles({ count = 500 }) {
  const mesh = useRef()

  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 20
      const y = (Math.random() - 0.5) * 20
      const z = (Math.random() - 0.5) * 20
      temp.push({ x, y, z, speed: Math.random() * 0.01 + 0.005 })
    }
    return temp
  }, [count])

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    particles.forEach((p, i) => {
      pos[i * 3] = p.x
      pos[i * 3 + 1] = p.y
      pos[i * 3 + 2] = p.z
    })
    return pos
  }, [count, particles])

  useFrame(() => {
    if (mesh.current) {
      mesh.current.rotation.y += 0.0005
      mesh.current.rotation.x += 0.0002
    }
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#3b82f6"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

function FloatingOrbs() {
  const group = useRef()

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.1
    }
  })

  return (
    <group ref={group}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[Math.sin(i * 2) * 3, Math.cos(i * 3) * 2, -5]}>
          <sphereGeometry args={[0.3, 32, 32]} />
          <meshStandardMaterial
            color={i === 0 ? '#3b82f6' : i === 1 ? '#06b6d4' : '#8b5cf6'}
            transparent
            opacity={0.3}
            emissive={i === 0 ? '#3b82f6' : i === 1 ? '#06b6d4' : '#8b5cf6'}
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
    </group>
  )
}

export default function ParticleBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={0.5} />
        <Particles count={300} />
        <FloatingOrbs />
      </Canvas>
    </div>
  )
}
