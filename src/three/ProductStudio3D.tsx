import { Component, Suspense, useState, type ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei'
import { Moon, Sun } from 'lucide-react'
import * as THREE from 'three'
import type { FurnitureModelKey } from '../data/siteData'
import {
  AureliaDiningSculpted,
  FormaTVWallSculpted,
  MilanoSofaSculpted,
  NeroCoffeeTableSculpted,
  PrismaChandelierSculpted,
  SienaSofaSculpted,
  VegaSofaSculpted,
  VetroPietraSculpted,
} from './SculptedFurniture'

interface ProductStudio3DProps {
  modelKey: FurnitureModelKey
  accentColor?: string
  defaultTheme?: 'light' | 'dark'
}

class StudioErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    if (this.state.failed) {
      return (
        <div className="flex h-full w-full items-center justify-center bg-stone-100 p-6 text-center text-xs text-zinc-600">
          3D görüntüleyici bu tarayıcıda başlatılamadı; gerçek fotoğraflar sekmesinden inceleyebilirsiniz.
        </div>
      )
    }
    return this.props.children
  }
}

function StudioModel({ modelKey, accentColor }: { modelKey: FurnitureModelKey; accentColor?: string }) {
  switch (modelKey) {
    case 'siena':
      return <SienaSofaSculpted position={[0, -0.44, 0]} accentColor={accentColor} />
    case 'vega':
      return <VegaSofaSculpted position={[0, -0.44, 0]} accentColor={accentColor} />
    case 'nero':
      return <NeroCoffeeTableSculpted position={[0, -0.26, 0]} woodColor={accentColor} scale={1.15} />
    case 'prisma':
      return <PrismaChandelierSculpted position={[0, 1.55, 0]} accentColor={accentColor} scale={0.95} />
    case 'milano':
      return <MilanoSofaSculpted position={[0, -0.44, 0]} accentColor={accentColor} />
    case 'aurelia':
      return <AureliaDiningSculpted position={[0, -0.45, 0]} accentColor={accentColor} scale={0.78} />
    case 'forma':
      return <FormaTVWallSculpted position={[0, -1.12, 0]} accentColor={accentColor} scale={0.62} />
    case 'vetroPietra':
      return <VetroPietraSculpted position={[0, -0.32, 0]} accentColor={accentColor} scale={1.38} />
  }
}

/**
 * Milan Architectural Gallery 3D Product Studio
 * Features high-poly sculpted models mapped with REAL cropped showroom photo textures,
 * selectable Light Cyclorama / Dark Gallery lighting, and silky 360° OrbitControls.
 */
export function ProductStudio3D({
  modelKey,
  accentColor,
  defaultTheme = 'light',
}: ProductStudio3DProps) {
  const [studioTheme, setStudioTheme] = useState<'light' | 'dark'>(defaultTheme)
  const isLight = studioTheme === 'light'

  const camPos: [number, number, number] =
    modelKey === 'forma'
      ? [0.4, 0.25, 4.15]
      : modelKey === 'aurelia'
        ? [2.65, 1.65, 2.85]
        : [2.45, 1.25, 2.65]

  return (
    <div
      className={`relative h-full w-full transition-colors duration-300 ${
        isLight ? 'bg-[#F3EFE9]' : 'bg-[#121211]'
      }`}
    >
      <StudioErrorBoundary>
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: camPos, fov: 38, near: 0.1, far: 30 }}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: isLight ? 1.04 : 1.1,
          }}
        >
          <color attach="background" args={[isLight ? '#F3EFE9' : '#121211']} />

          <Environment resolution={128}>
            <color attach="background" args={[isLight ? '#EFEAE2' : '#171615']} />
            <Lightformer
              form="rect"
              intensity={isLight ? 2.2 : 2.8}
              color="#FFF6EA"
              position={[4, 6, 4]}
              rotation={[Math.PI / 3, 0.4, 0]}
              scale={[8, 6, 1]}
            />
            <Lightformer
              form="rect"
              intensity={isLight ? 1.8 : 2.2}
              color="#FFE6C2"
              position={[-5, 3, -3]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[6, 3, 1]}
            />
            <Lightformer
              form="ring"
              intensity={isLight ? 1.2 : 0.8}
              color="#E5EDF5"
              position={[0, 4, -5]}
              scale={[6, 6, 1]}
            />
          </Environment>

          <ambientLight intensity={isLight ? 0.58 : 0.42} color="#FAF4EA" />
          <directionalLight
            position={[4.5, 6.5, 5]}
            intensity={isLight ? 1.35 : 1.55}
            castShadow
            color="#FFF4E2"
          />

          <Suspense fallback={null}>
            <StudioModel modelKey={modelKey} accentColor={accentColor} />
            <ContactShadows
              position={[
                0,
                modelKey === 'forma' ? -1.11 : modelKey === 'aurelia' ? -0.44 : -0.43,
                0,
              ]}
              opacity={isLight ? 0.42 : 0.65}
              scale={7.5}
              blur={2.4}
              far={3}
              resolution={256}
              frames={1}
            />
          </Suspense>

          <OrbitControls
            autoRotate
            autoRotateSpeed={1.0}
            enableDamping
            dampingFactor={0.07}
            enablePan={false}
            minDistance={1.55}
            maxDistance={6.2}
            maxPolarAngle={Math.PI * 0.49}
          />
        </Canvas>
      </StudioErrorBoundary>

      {/* Studio Lighting Toggle */}
      <button
        type="button"
        onClick={() => setStudioTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        aria-label="Stüdyo ışığını değiştir"
        className={`absolute right-3 top-3 inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase backdrop-blur-md transition-colors cursor-pointer ${
          isLight
            ? 'border-stone-300 bg-white/85 text-zinc-800 hover:border-zinc-950'
            : 'border-white/20 bg-zinc-950/75 text-white hover:border-white/50'
        }`}
      >
        {isLight ? <Moon className="h-3 w-3" /> : <Sun className="h-3 w-3 text-[#C5A072]" />}
        <span>{isLight ? 'Gece Stüdyo' : 'Gün Işığı'}</span>
      </button>

      {/* Subtle 360° Drag Hint */}
      <div
        className={`pointer-events-none absolute bottom-3 left-3 border px-3 py-1.5 text-[10px] font-semibold tracking-[0.15em] uppercase backdrop-blur-md ${
          isLight
            ? 'border-stone-300 bg-white/85 text-zinc-700'
            : 'border-white/15 bg-zinc-950/75 text-white/85'
        }`}
      >
        360° Sürükleyip Çevirin · Yakınlaştırın
      </div>
    </div>
  )
}
