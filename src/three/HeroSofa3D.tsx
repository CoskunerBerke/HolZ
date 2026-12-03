import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import type { MotionValue } from 'framer-motion'
import * as THREE from 'three'
import { IvorySofaGLB } from './IvorySofaGLB'

interface HeroSofa3DProps {
  color: string
  /** Extra yaw (radians) driven by page scroll */
  scrollYaw: MotionValue<number>
  onReady: () => void
}

function Rig({
  color,
  scrollYaw,
  onReady,
}: {
  color: string
  scrollYaw: MotionValue<number>
  onReady: () => void
}) {
  const group = useRef<THREE.Group | null>(null)
  const pointer = useThree((s) => s.pointer)
  const camera = useThree((s) => s.camera)
  const frames = useRef(0)
  const yaw = useRef(-0.14)

  useEffect(() => {
    camera.position.set(1.75, 1.24, 4.65)
    camera.lookAt(0, 0.24, 0)
  }, [camera])

  useFrame(() => {
    const g = group.current
    if (!g) return
    frames.current += 1
    const target = -0.14 + scrollYaw.get() + pointer.x * 0.28
    yaw.current += (target - yaw.current) * 0.06
    g.rotation.y = yaw.current
    camera.position.y += (1.24 + pointer.y * 0.16 - camera.position.y) * 0.05
    camera.lookAt(0, 0.24, 0)
    if (frames.current === 12) onReady()
  })

  return (
    <group ref={group}>
      <IvorySofaGLB upholsteryColor={color} />
      <ContactShadows
        position={[0, 0.002, 0]}
        opacity={0.42}
        scale={7}
        blur={2.4}
        far={2.5}
        resolution={256}
        frames={2}
      />
    </group>
  )
}

export function HeroSofa3D({ color, scrollYaw, onReady }: HeroSofa3DProps) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [1.75, 1.24, 4.65], fov: 28, near: 0.1, far: 40 }}
      gl={{
        alpha: true,
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
      }}
      style={{ background: 'transparent' }}
    >
      <Environment resolution={128}>
        <color attach="background" args={['#7E7A73']} />
        <Lightformer
          form="rect"
          intensity={1.9}
          color="#FFFDF8"
          position={[0, 7, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[14, 14, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.0}
          color="#FFF6E8"
          position={[5, 4.5, 5]}
          rotation={[Math.PI / 4, 0.65, 0]}
          scale={[7, 5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          color="#FFE3BF"
          position={[-6, 3, -2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[6, 3, 1]}
        />
      </Environment>
      <hemisphereLight args={['#FFFDF9', '#A39B90', 0.8]} />
      <directionalLight position={[4.2, 6.8, 4.8]} intensity={1.25} color="#FFF6EA" />
      <directionalLight position={[-4, 3.8, -3.2]} intensity={0.4} color="#E8EFF8" />

      <Suspense fallback={null}>
        <Rig color={color} scrollYaw={scrollYaw} onReady={onReady} />
      </Suspense>
    </Canvas>
  )
}
