import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import type { FurnitureModelKey } from '../data/siteData'
import {
  AureliaDiningSet3D,
  FormaTVWall3D,
  MilanoCognacSofa3D,
  NeroCoffeeTable3D,
  PrismaChandelier3D,
  SienaSofa3D,
  VegaSofa3D,
  VetroPietraCorner3D,
} from './FurnitureModels'

interface ProductStudio3DProps {
  modelKey: FurnitureModelKey
  accentColor?: string
}

function StudioModel({ modelKey, accentColor }: ProductStudio3DProps) {
  switch (modelKey) {
    case 'siena':
      return <SienaSofa3D position={[0, -0.42, 0]} accentColor={accentColor} />
    case 'vega':
      return <VegaSofa3D position={[0, -0.42, 0]} accentColor={accentColor} />
    case 'nero':
      return <NeroCoffeeTable3D position={[0, -0.25, 0]} woodColor={accentColor} scale={1.15} />
    case 'prisma':
      return <PrismaChandelier3D position={[0, 1.65, 0]} accentColor={accentColor} scale={0.95} />
    case 'milano':
      return <MilanoCognacSofa3D position={[0, -0.42, 0]} accentColor={accentColor} />
    case 'aurelia':
      return <AureliaDiningSet3D position={[0, -0.45, 0]} accentColor={accentColor} scale={0.78} />
    case 'forma':
      return <FormaTVWall3D position={[0, -1.15, 0]} accentColor={accentColor} scale={0.62} />
    case 'vetroPietra':
      return <VetroPietraCorner3D position={[0, -0.32, 0]} accentColor={accentColor} scale={1.4} />
  }
}

/**
 * Standalone Studio-Lit 360° Interactive 3D Product Turntable
 * Embedded inside the #urunler Collection Detail Modal
 */
export function ProductStudio3D({ modelKey, accentColor }: ProductStudio3DProps) {
  const camPos: [number, number, number] =
    modelKey === 'forma'
      ? [0.4, 0.3, 4.1]
      : modelKey === 'aurelia'
        ? [2.6, 1.65, 2.8]
        : [2.4, 1.25, 2.6]

  return (
    <div className="relative h-full w-full bg-[#121211]">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: camPos, fov: 40, near: 0.1, far: 30 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
      >
        <color attach="background" args={['#141413']} />
        <Environment resolution={128}>
          <color attach="background" args={['#171615']} />
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#FFF2DF"
            position={[4, 6, 4]}
            rotation={[Math.PI / 3, 0.4, 0]}
            scale={[8, 6, 1]}
          />
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#FFE0B0"
            position={[-5, 3, -3]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[6, 3, 1]}
          />
        </Environment>
        <ambientLight intensity={0.45} color="#FAF3E8" />
        <directionalLight position={[4, 6, 5]} intensity={1.45} castShadow color="#FFF2DD" />
        <Suspense fallback={null}>
          <StudioModel modelKey={modelKey} accentColor={accentColor} />
          <ContactShadows
            position={[0, modelKey === 'forma' ? -1.14 : modelKey === 'aurelia' ? -0.44 : -0.41, 0]}
            opacity={0.62}
            scale={7}
            blur={2.2}
            far={3}
            resolution={256}
            frames={1}
          />
        </Suspense>
        <OrbitControls
          autoRotate
          autoRotateSpeed={1.2}
          enableDamping
          dampingFactor={0.07}
          enablePan={false}
          minDistance={1.6}
          maxDistance={6}
          maxPolarAngle={Math.PI * 0.49}
        />
      </Canvas>
      <div className="pointer-events-none absolute bottom-3 left-3 border border-white/15 bg-zinc-950/75 px-3 py-1.5 text-[10.5px] font-medium tracking-[0.14em] uppercase text-white/85 backdrop-blur-md">
        360° Sürükleyerek İnceleyin · Yakınlaştırın
      </div>
    </div>
  )
}
