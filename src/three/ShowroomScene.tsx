import { Component, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Html, Lightformer, OrbitControls } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import * as THREE from 'three'
import {
  SHOWROOM_3D_PRODUCTS,
  type Showroom3DProduct,
} from '../data/siteData'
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
import { ShowroomArchitecture } from './ShowroomArchitecture'

export type Showroom3DMode = 'entry' | 'loop' | 'focused'

interface ShowroomSceneProps {
  mode: Showroom3DMode
  focusedProduct: Showroom3DProduct | null
  customColors: Record<string, string>
  onEntryComplete: () => void
  onEntryProgress: (progress: number) => void
  onSelectProduct: (product: Showroom3DProduct) => void
}

/** Graceful WebGL Error Boundary */
class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

/**
 * 60FPS 3D Drone Camera Flight Rig:
 * - 'entry': Starts outside the glass entrance doors -> slides doors open -> swoops cleanly inside!
 * - 'loop': Continuous infinite closed-spline architectural drone orbit showcasing all 8 3D models.
 * - 'focused': Smoothly flies right up to clicked 3D product, then hands 360° OrbitControls to user!
 */
function DroneCameraRig({
  mode,
  focusedProduct,
  doorOpenRef,
  onEntryComplete,
  onEntryProgress,
}: {
  mode: Showroom3DMode
  focusedProduct: Showroom3DProduct | null
  doorOpenRef: React.MutableRefObject<number>
  onEntryComplete: () => void
  onEntryProgress: (p: number) => void
}) {
  const { camera } = useThree()
  const controlsRef = useRef<OrbitControlsImpl | null>(null)
  const entryTimeRef = useRef(0)
  const entryDoneRef = useRef(false)
  const loopTimeRef = useRef(0)
  const focusArrivedRef = useRef(false)
  const lastProductIdRef = useRef<string | null>(null)
  const currentLookAtRef = useRef(new THREE.Vector3(0, 1.2, -1.5))

  // Smooth Catmull-Rom 3D drone entrance spline: outside street -> through sliding glass doors -> showroom center
  const entryCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.0, 1.58, 9.2),
        new THREE.Vector3(0.12, 1.52, 6.4),
        new THREE.Vector3(-0.35, 1.62, 4.1),
        new THREE.Vector3(0.75, 1.85, 2.5),
        new THREE.Vector3(1.55, 1.98, 2.15),
      ]),
    []
  )

  const entryTargetCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.0, 1.35, 1.5),
        new THREE.Vector3(-0.15, 1.25, 0.2),
        new THREE.Vector3(-0.4, 1.05, -0.8),
        new THREE.Vector3(-0.25, 0.95, -1.1),
        new THREE.Vector3(-0.2, 0.9, -1.1),
      ]),
    []
  )

  // Continuous closed 3D spline orbiting cleanly around ALL 8 3D showroom pieces
  const orbitCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(1.55, 1.98, 2.15),
          new THREE.Vector3(3.6, 1.82, 0.8),
          new THREE.Vector3(2.9, 1.9, 4.1),
          new THREE.Vector3(0.0, 1.85, 4.5),
          new THREE.Vector3(-2.6, 1.92, 4.1),
          new THREE.Vector3(-3.8, 1.85, 0.8),
          new THREE.Vector3(-2.1, 1.95, 0.55),
          new THREE.Vector3(0.2, 2.08, 1.65),
        ],
        true
      ),
    []
  )

  const orbitTargetCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        [
          new THREE.Vector3(-0.2, 0.9, -1.1),
          new THREE.Vector3(0.5, 0.85, -1.5),
          new THREE.Vector3(2.1, 0.8, 1.8),
          new THREE.Vector3(-0.2, 0.72, 2.4),
          new THREE.Vector3(-3.2, 0.88, 1.8),
          new THREE.Vector3(-4.2, 1.12, 0.6),
          new THREE.Vector3(-1.4, 0.85, -1.8),
          new THREE.Vector3(-0.2, 0.9, -1.1),
        ],
        true
      ),
    []
  )

  const tmpPos = useMemo(() => new THREE.Vector3(), [])
  const tmpTarget = useMemo(() => new THREE.Vector3(), [])

  // Reset timers when switching modes
  useEffect(() => {
    if (mode === 'entry') {
      entryTimeRef.current = 0
      entryDoneRef.current = false
      doorOpenRef.current = 0
      camera.position.set(0.0, 1.58, 9.2)
      currentLookAtRef.current.set(0.0, 1.35, 1.5)
      camera.lookAt(currentLookAtRef.current)
    } else if (mode === 'loop') {
      doorOpenRef.current = 1
      focusArrivedRef.current = false
      lastProductIdRef.current = null
    } else if (mode === 'focused' && focusedProduct) {
      doorOpenRef.current = 1
      if (lastProductIdRef.current !== focusedProduct.id) {
        lastProductIdRef.current = focusedProduct.id
        focusArrivedRef.current = false
      }
    }
  }, [mode, focusedProduct, camera, doorOpenRef])

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)

    if (mode === 'entry') {
      const duration = 5.4
      entryTimeRef.current = Math.min(duration, entryTimeRef.current + delta)
      const rawT = entryTimeRef.current / duration
      // Smooth easeInOutCubic flight feel
      const t =
        rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2

      // Open sliding glass doors smoothly as drone approaches
      doorOpenRef.current = rawT > 0.04 ? Math.min(1, (rawT - 0.04) / 0.34) : 0

      entryCurve.getPointAt(t, tmpPos)
      entryTargetCurve.getPointAt(t, tmpTarget)
      camera.position.lerp(tmpPos, 0.16)
      currentLookAtRef.current.lerp(tmpTarget, 0.16)
      camera.lookAt(currentLookAtRef.current)

      onEntryProgress(rawT)

      if (rawT >= 1 && !entryDoneRef.current) {
        entryDoneRef.current = true
        loopTimeRef.current = 0
        onEntryComplete()
      }
      return
    }

    if (mode === 'loop') {
      loopTimeRef.current = (loopTimeRef.current + delta / 38) % 1
      orbitCurve.getPointAt(loopTimeRef.current, tmpPos)
      orbitTargetCurve.getPointAt(loopTimeRef.current, tmpTarget)
      camera.position.lerp(tmpPos, 0.045)
      currentLookAtRef.current.lerp(tmpTarget, 0.055)
      camera.lookAt(currentLookAtRef.current)
      return
    }

    if (mode === 'focused' && focusedProduct) {
      if (!focusArrivedRef.current) {
        tmpPos.set(...focusedProduct.cameraPos)
        tmpTarget.set(...focusedProduct.cameraTarget)
        camera.position.lerp(tmpPos, 0.085)
        currentLookAtRef.current.lerp(tmpTarget, 0.1)
        if (controlsRef.current) {
          controlsRef.current.target.copy(currentLookAtRef.current)
          controlsRef.current.update()
        } else {
          camera.lookAt(currentLookAtRef.current)
        }
        if (camera.position.distanceTo(tmpPos) < 0.09) {
          focusArrivedRef.current = true
        }
      }
    }
  })

  return (
    <OrbitControls
      ref={controlsRef}
      enabled={mode === 'focused' && focusArrivedRef.current}
      enableDamping
      dampingFactor={0.07}
      enablePan={false}
      minDistance={1.35}
      maxDistance={5.6}
      minPolarAngle={Math.PI * 0.15}
      maxPolarAngle={Math.PI * 0.48}
    />
  )
}

/** Whisper-quiet fixed-size 3D Spatial Pin (never blows up oversized near camera) */
function SpatialProductPin({
  product,
  hovered,
  onSelect,
}: {
  product: Showroom3DProduct
  hovered: boolean
  onSelect: () => void
}) {
  return (
    <Html
      position={product.labelPos}
      center
      zIndexRange={[10, 0]}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onSelect()
        }}
        aria-label={`${product.name} — ${product.price}`}
        className="group relative flex items-center focus:outline-none cursor-pointer"
      >
        <span
          className={`flex h-6 w-6 items-center justify-center border backdrop-blur-md transition-all duration-200 ${
            hovered
              ? 'scale-110 border-[#C5A072] bg-[#C5A072] text-zinc-950'
              : 'border-white/75 bg-zinc-950/75 text-[#C5A072] group-hover:scale-110 group-hover:border-[#C5A072] group-hover:bg-[#C5A072] group-hover:text-zinc-950'
          }`}
        >
          <span className="h-1.5 w-1.5 bg-current" />
        </span>

        {/* Crisp tooltip revealed cleanly on hover (desktop) */}
        <span
          className={`pointer-events-none ml-2 hidden sm:flex items-center gap-2 border border-[#C5A072]/70 bg-zinc-950/92 px-2.5 py-1 text-left backdrop-blur-md whitespace-nowrap transition-all duration-200 ${
            hovered
              ? 'opacity-100 translate-x-0'
              : 'opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0'
          }`}
        >
          <span className="font-display text-[11px] font-semibold tracking-wide text-white">
            {product.name.split(' ').slice(0, 3).join(' ')}
          </span>
          <span className="font-display text-[11px] font-bold text-[#C5A072]">
            {product.price}
          </span>
        </span>
      </button>
    </Html>
  )
}

function ShowroomWorld({
  mode,
  focusedProduct,
  customColors,
  onEntryComplete,
  onEntryProgress,
  onSelectProduct,
}: ShowroomSceneProps) {
  const doorOpenRef = useRef(0)
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  useEffect(() => {
    document.body.style.cursor = hoveredId ? 'pointer' : 'auto'
    return () => {
      document.body.style.cursor = 'auto'
    }
  }, [hoveredId])

  const byId = useMemo(
    () =>
      Object.fromEntries(SHOWROOM_3D_PRODUCTS.map((p) => [p.id, p])) as Record<
        string,
        Showroom3DProduct
      >,
    []
  )

  return (
    <>
      <color attach="background" args={['#0E0E0D']} />
      <fog attach="fog" args={['#0E0E0D', 15, 29]} />

      {/* Custom Photographer Softbox HDRI Environment (Zero External Network Downloads) */}
      <Environment resolution={256}>
        <color attach="background" args={['#141312']} />
        {/* Warm Architectural Ceiling Softbox */}
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#FFF1DC"
          position={[0, 6, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[12, 10, 1]}
        />
        {/* Golden Right Strip Reflection Light */}
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#FFE0B3"
          position={[8, 2.5, 1]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[10, 3.5, 1]}
        />
        {/* Cool-Neutral Left Architectural Fill */}
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#DCE5F2"
          position={[-8, 2.5, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[10, 3.5, 1]}
        />
        {/* Front Twilight Entrance Sky Fill */}
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#8BA6C8"
          position={[0, 3, 12]}
          rotation={[0, Math.PI, 0]}
          scale={[12, 5, 1]}
        />
      </Environment>

      {/* Primary Architectural Showroom Lighting */}
      <ambientLight intensity={0.42} color="#F7EFE4" />
      <directionalLight
        position={[4.5, 7.5, 4.5]}
        intensity={1.55}
        color="#FFF3E0"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={24}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
        shadow-bias={-0.0005}
      />
      <pointLight position={[-2.6, 3.2, 2.3]} intensity={10} distance={9} decay={2} color="#FFE2B8" />
      <pointLight position={[2.6, 3.2, 2.3]} intensity={10} distance={9} decay={2} color="#FFE6C2" />
      <pointLight position={[-4.5, 2.4, 1.3]} intensity={6} distance={7} decay={2} color="#FFD6A0" />
      {/* Warm Entrance Storefront Accent Light so Frame 1 glows immediately */}
      <pointLight position={[0, 3.1, 7.6]} intensity={11} distance={10} decay={2} color="#FFE3BC" />

      {/* Baked Contact Shadows Grounding All Furniture to the Marble Floor */}
      <ContactShadows
        position={[0, 0.012, 0]}
        opacity={0.58}
        scale={16}
        blur={2.1}
        far={3.5}
        resolution={512}
        frames={1}
      />

      {/* Complete Architectural 3D HOLZ Concept Showroom Shell */}
      <ShowroomArchitecture doorOpenRef={doorOpenRef} />

      {/* ==================================================================== */}
      {/* ALL 8 INTERACTIVE 3D FURNITURE MODELS IN THEIR SHOWROOM POSITIONS    */}
      {/* ==================================================================== */}
      <SienaSofa3D
        position={[-2.1, 0, -2.5]}
        rotation={[0, 0.05, 0]}
        accentColor={customColors['siena-krem-koltuk']}
        onSelect={() => onSelectProduct(byId['siena-krem-koltuk'])}
        onHover={(h) => setHoveredId(h ? 'siena-krem-koltuk' : null)}
      />

      <VegaSofa3D
        position={[2.7, 0, -1.3]}
        rotation={[0, -Math.PI / 2, 0]}
        accentColor={customColors['vega-antrasit-koltuk']}
        onSelect={() => onSelectProduct(byId['vega-antrasit-koltuk'])}
        onHover={(h) => setHoveredId(h ? 'vega-antrasit-koltuk' : null)}
      />

      <NeroCoffeeTable3D
        position={[-0.2, 0, -1.05]}
        woodColor={customColors['nero-ceviz-orta-sehpa']}
        onSelect={() => onSelectProduct(byId['nero-ceviz-orta-sehpa'])}
        onHover={(h) => setHoveredId(h ? 'nero-ceviz-orta-sehpa' : null)}
      />

      <PrismaChandelier3D
        position={[-0.2, 3.82, -1.1]}
        accentColor={customColors['prisma-pirinc-avize']}
        onSelect={() => onSelectProduct(byId['prisma-pirinc-avize'])}
        onHover={(h) => setHoveredId(h ? 'prisma-pirinc-avize' : null)}
      />

      <MilanoCognacSofa3D
        position={[-2.65, 0, 2.35]}
        rotation={[0, 0.42, 0]}
        accentColor={customColors['milano-konyak-koltuk']}
        onSelect={() => onSelectProduct(byId['milano-konyak-koltuk'])}
        onHover={(h) => setHoveredId(h ? 'milano-konyak-koltuk' : null)}
      />

      <AureliaDiningSet3D
        position={[2.6, 0, 2.3]}
        rotation={[0, -0.25, 0]}
        accentColor={customColors['aurelia-oval-yemek']}
        onSelect={() => onSelectProduct(byId['aurelia-oval-yemek'])}
        onHover={(h) => setHoveredId(h ? 'aurelia-oval-yemek' : null)}
      />

      <FormaTVWall3D
        position={[-6.05, 0, 1.3]}
        rotation={[0, Math.PI / 2, 0]}
        accentColor={customColors['forma-tv-duvar']}
        onSelect={() => onSelectProduct(byId['forma-tv-duvar'])}
        onHover={(h) => setHoveredId(h ? 'forma-tv-duvar' : null)}
      />

      <VetroPietraCorner3D
        position={[0.15, 0, 3.15]}
        rotation={[0, -0.15, 0]}
        accentColor={customColors['vetro-pietra-sehpa']}
        onSelect={() => onSelectProduct(byId['vetro-pietra-sehpa'])}
        onHover={(h) => setHoveredId(h ? 'vetro-pietra-sehpa' : null)}
      />

      {/* Interactive Floating 3D Product Pins (visible in Loop Mode) */}
      {mode === 'loop' &&
        SHOWROOM_3D_PRODUCTS.map((product) => (
          <SpatialProductPin
            key={product.id}
            product={product}
            hovered={hoveredId === product.id}
            onSelect={() => onSelectProduct(product)}
          />
        ))}

      {/* 60FPS Drone Flight & Interactive 360° Product Orbit Camera Rig */}
      <DroneCameraRig
        mode={mode}
        focusedProduct={focusedProduct}
        doorOpenRef={doorOpenRef}
        onEntryComplete={onEntryComplete}
        onEntryProgress={onEntryProgress}
      />
    </>
  )
}

export function ShowroomScene(props: ShowroomSceneProps) {
  return (
    <WebGLErrorBoundary
      fallback={
        <div className="relative h-full w-full">
          <img
            src="/images/showroom-panorama.jpg"
            alt="Holz Concept Ankara Siteler Showroom"
            className="h-full w-full object-cover"
          />
        </div>
      }
    >
      <Canvas
        shadows="percentage"
        dpr={[1, 2]}
        camera={{ position: [0, 1.58, 9.2], fov: 46, near: 0.1, far: 60 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
        className="h-full w-full"
      >
        <Suspense fallback={null}>
          <ShowroomWorld {...props} />
        </Suspense>
      </Canvas>
    </WebGLErrorBoundary>
  )
}
