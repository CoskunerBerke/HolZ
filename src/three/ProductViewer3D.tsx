import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import * as THREE from 'three'
import type { FurnitureModelKey } from '../data/siteData'
import { ProductModel } from './ProductModel'

interface ProductViewer3DProps {
  modelKey: FurnitureModelKey
  accentColor?: string
  /** Static render shown while the 3D scene boots (and as the failure fallback) */
  poster: string
  tint: string
}

class ViewerBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

const VIEW_DIR = new THREE.Vector3(0.78, 0.42, 1.0).normalize()

function FitControls({
  target,
  onReady,
}: {
  target: React.RefObject<THREE.Group | null>
  onReady: () => void
}) {
  const { camera } = useThree()
  const controls = useThree((s) => s.controls) as OrbitControlsImpl | null
  const frames = useRef(0)
  const fitted = useRef(false)

  useFrame(() => {
    frames.current += 1
    if (fitted.current || frames.current < 8 || !controls) return

    if (!target.current) return
    const box = new THREE.Box3().setFromObject(target.current)
    if (box.isEmpty()) return

    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    const cam = camera as THREE.PerspectiveCamera
    const vFov = THREE.MathUtils.degToRad(cam.fov)
    const aspect = Math.max(cam.aspect || 1, 0.45)
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect)

    // Fit both vertical height and horizontal diagonal extent so wide sofas & tall fixtures never crop
    const fitV = (size.y * 0.65) / Math.tan(vFov / 2)
    const fitH = (Math.hypot(size.x, size.z) * 0.54) / Math.tan(hFov / 2)
    const dist = Math.max(fitV, fitH) * 1.15 + Math.max(size.x, size.z) * 0.18

    cam.position.copy(center).addScaledVector(VIEW_DIR, dist)
    controls.target.copy(center)
    controls.minDistance = dist * 0.55
    controls.maxDistance = dist * 1.85
    controls.update()
    fitted.current = true
    onReady()
  })
  return null
}

export function ProductViewer3D({ modelKey, accentColor, poster, tint }: ProductViewer3DProps) {
  const [ready, setReady] = useState(false)
  const modelRef = useRef<THREE.Group | null>(null)

  useEffect(() => setReady(false), [modelKey])

  return (
    <div className="relative h-full w-full" style={{ backgroundColor: tint }}>
      {/* Static render – visible instantly, fades once the live scene is ready */}
      <img
        src={poster}
        alt=""
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full object-contain p-6 transition-opacity duration-700 ${
          ready ? 'opacity-0' : 'opacity-100'
        }`}
      />

      <ViewerBoundary fallback={null}>
        <Canvas
          key={modelKey}
          dpr={[1, 2]}
          camera={{ position: [3, 2, 4], fov: 30, near: 0.05, far: 60 }}
          gl={{
            alpha: true,
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.2,
          }}
          style={{ background: 'transparent' }}
          className={`transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}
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
            <group ref={modelRef}>
              <ProductModel modelKey={modelKey} accentColor={accentColor} />
            </group>
            {modelKey !== 'prisma' && modelKey !== 'forma' && (
              <ContactShadows
                position={[0, 0.002, 0]}
                opacity={0.5}
                scale={9}
                blur={2.6}
                far={3}
                resolution={512}
                frames={1}
              />
            )}
            <FitControls target={modelRef} onReady={() => setReady(true)} />
          </Suspense>

          <OrbitControls
            makeDefault
            autoRotate
            autoRotateSpeed={0.8}
            enableDamping
            dampingFactor={0.07}
            enablePan={false}
            maxPolarAngle={Math.PI * 0.49}
          />
        </Canvas>
      </ViewerBoundary>

      <div className="pointer-events-none absolute bottom-3 left-3 text-[10px] font-medium tracking-[0.18em] uppercase text-black/45">
        Sürükleyerek çevirin · Kaydırarak yakınlaştırın
      </div>
    </div>
  )
}
