import { Component, Suspense, useState, type ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, Html, Lightformer, OrbitControls } from '@react-three/drei'
import { Moon, Sun } from 'lucide-react'
import * as THREE from 'three'
import type { FurnitureModelKey } from '../data/siteData'
import { IvorySofaGLB } from './IvorySofaGLB'
import {
  AureliaDiningSculpted,
  FormaTVWallSculpted,
  MilanoSofaSculpted,
  NeroCoffeeTableSculpted,
  PrismaChandelierSculpted,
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

function LoadingIndicator() {
  return (
    <Html center>
      <div className="border border-stone-300 bg-white/90 px-4 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-zinc-800 backdrop-blur-md whitespace-nowrap">
        3D Model Yükleniyor...
      </div>
    </Html>
  )
}

function StudioModel({ modelKey, accentColor }: { modelKey: FurnitureModelKey; accentColor?: string }) {
  switch (modelKey) {
    case 'siena':
      return (
        <IvorySofaGLB
          position={[0, -0.44, 0]}
          upholsteryColor={accentColor ?? '#FFFFFF'}
        />
      )
    case 'vega':
      return (
        <IvorySofaGLB
          position={[0, -0.44, 0]}
          upholsteryColor={accentColor ?? '#6D7077'}
          leatherColor="#B88766"
        />
      )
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
 * Renders the user's real Blender 4.3 GLB sofa model (70K tris, 44 named meshes)
 * plus real-photo-textured 3D collection models with soft studio lighting & 360° OrbitControls.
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
        : modelKey === 'siena' || modelKey === 'vega'
          ? [2.15, 1.12, 2.35]
          : [2.45, 1.25, 2.65]

  return (
    <div
      className={`relative h-full w-full transition-colors duration-300 ${
        isLight ? 'bg-[#ECEAE5]' : 'bg-[#121211]'
      }`}
    >
      <StudioErrorBoundary>
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: camPos, fov: 36, near: 0.1, far: 30 }}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: isLight ? 1.02 : 1.08,
          }}
        >
          <color attach="background" args={[isLight ? '#ECEAE5' : '#121211']} />

          {/* Balanced Architectural Cyclorama Lighting: overhead softbox + hemisphere bounce + sculpted key */}
          <Environment resolution={128}>
            <color attach="background" args={[isLight ? '#A8A39B' : '#191817']} />
            {/* Overhead Soft Diffuser Box (illuminates horizontal cushions & pillows cleanly) */}
            <Lightformer
              form="rect"
              intensity={isLight ? 2.1 : 2.5}
              color="#FFFDF8"
              position={[0, 7, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[14, 14, 1]}
            />
            {/* Front-Right Key Softbox */}
            <Lightformer
              form="rect"
              intensity={isLight ? 2.4 : 2.8}
              color="#FFF7EB"
              position={[5, 4.5, 5]}
              rotation={[Math.PI / 4, 0.65, 0]}
              scale={[7, 5, 1]}
            />
            {/* Warm Rim Strip */}
            <Lightformer
              form="rect"
              intensity={isLight ? 1.4 : 1.9}
              color="#FFE5C4"
              position={[-6, 3, -2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[6, 3, 1]}
            />
          </Environment>

          <hemisphereLight
            args={[isLight ? '#FFFDF9' : '#2C2A28', isLight ? '#9E968C' : '#141312', isLight ? 0.72 : 0.35]}
          />
          <directionalLight
            position={[4.2, 6.8, 4.8]}
            intensity={isLight ? 1.55 : 1.75}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-bias={-0.0004}
            color="#FFF6EA"
          />
          <directionalLight
            position={[-4.0, 3.8, -3.2]}
            intensity={isLight ? 0.45 : 0.6}
            color="#E8EFF8"
          />

          <Suspense fallback={<LoadingIndicator />}>
            <StudioModel modelKey={modelKey} accentColor={accentColor} />
            <ContactShadows
              position={[
                0,
                modelKey === 'forma' ? -1.11 : modelKey === 'aurelia' ? -0.44 : -0.438,
                0,
              ]}
              opacity={isLight ? 0.46 : 0.68}
              scale={7.2}
              blur={2.2}
              far={2.6}
              resolution={512}
              frames={1}
            />
          </Suspense>

          <OrbitControls
            autoRotate
            autoRotateSpeed={0.9}
            enableDamping
            dampingFactor={0.07}
            enablePan={false}
            minDistance={1.5}
            maxDistance={6.0}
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
