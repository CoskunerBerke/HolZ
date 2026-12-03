import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import type { FurnitureModelKey } from '../data/siteData'
import { ProductModel } from '../three/ProductModel'

declare global {
  interface Window {
    __RENDER_READY?: boolean
  }
}

type ViewName = 'three' | 'front' | 'side' | 'low'

const VIEW_DIRS: Record<ViewName, [number, number, number]> = {
  three: [0.78, 0.42, 1.0],
  front: [0.0, 0.2, 1.0],
  side: [1.0, 0.28, 0.25],
  low: [-0.7, 0.2, 1.0],
}

function FitAndSignal({
  groupRef,
  view,
  margin,
  onFloor,
}: {
  groupRef: React.RefObject<THREE.Group | null>
  view: ViewName
  margin: number
  onFloor: (y: number) => void
}) {
  const { camera } = useThree()
  const frames = useRef(0)

  useFrame(() => {
    frames.current += 1
    const group = groupRef.current
    if (!group || frames.current < 4) return

    const box = new THREE.Box3().setFromObject(group)
    if (box.isEmpty()) return

    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    const cam = camera as THREE.PerspectiveCamera
    const fov = THREE.MathUtils.degToRad(cam.fov)
    const radius = Math.max(size.x, size.y * 1.15, size.z) * 0.5
    const dist = (radius / Math.tan(fov / 2)) * margin + size.z * 0.1

    const dir = new THREE.Vector3(...VIEW_DIRS[view]).normalize()
    cam.position.copy(center).addScaledVector(dir, dist)
    cam.lookAt(center)
    cam.updateProjectionMatrix()
    onFloor(box.min.y)

    if (frames.current === 40) {
      window.__RENDER_READY = true
    }
  })
  return null
}

export function RenderPage() {
  const params = new URLSearchParams(window.location.search)
  const modelKey = (params.get('render') ?? 'siena') as FurnitureModelKey
  const view = (params.get('view') ?? 'three') as ViewName
  const color = params.get('color') ?? undefined
  const margin = Number(params.get('margin') ?? 0.9)
  const groupRef = useRef<THREE.Group | null>(null)
  const [floorY, setFloorY] = useState(0)

  useEffect(() => {
    document.body.style.background = 'transparent'
    document.documentElement.style.background = 'transparent'
  }, [])

  const noShadow = modelKey === 'prisma' || modelKey === 'forma'

  return (
    <div style={{ width: '100vw', height: '100vh', background: 'transparent' }}>
      <Canvas
        dpr={window.devicePixelRatio}
        shadows
        camera={{ position: [3, 2, 4], fov: 30, near: 0.05, far: 60 }}
        gl={{
          alpha: true,
          antialias: true,
          preserveDrawingBuffer: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
        style={{ background: 'transparent' }}
      >
        <Environment resolution={256}>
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
        <directionalLight
          position={[4.2, 6.8, 4.8]}
          intensity={1.25}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0004}
          color="#FFF6EA"
        />
        <directionalLight position={[-4, 3.8, -3.2]} intensity={0.4} color="#E8EFF8" />

        <Suspense fallback={null}>
          <group ref={groupRef}>
            <ProductModel modelKey={modelKey} accentColor={color ? `#${color}` : undefined} />
          </group>
          {!noShadow && (
            <ContactShadows
              position={[0, floorY + 0.002, 0]}
              opacity={0.5}
              scale={9}
              blur={2.6}
              far={3}
              resolution={1024}
              frames={Infinity}
            />
          )}
          <FitAndSignal
            groupRef={groupRef}
            view={view}
            margin={margin}
            onFloor={setFloorY}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
