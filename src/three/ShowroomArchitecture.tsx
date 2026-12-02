import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { getShowroomTextures } from './textures'

interface ShowroomArchitectureProps {
  /** 0 = closed entrance doors, 1 = wide open sliding glass doors */
  doorOpenRef: React.MutableRefObject<number>
}

/**
 * Architectural 3D replica of HOLZ Concept's Ankara Siteler Showroom:
 * - Polished Calacatta marble tile floor
 * - Double animated sliding glass entrance doors + exterior twilight promenade
 * - 8 signature vertical brass-framed mirror divider panels along the right wall
 * - Botanical smoked-glass tropical atrium behind the main salon
 * - Circular geometric salon rug & Nero Marquina veined marble rug
 * - Matte charcoal track-lit architectural ceiling
 */
export function ShowroomArchitecture({ doorOpenRef }: ShowroomArchitectureProps) {
  const tex = useMemo(() => getShowroomTextures(), [])
  const leftDoorRef = useRef<THREE.Group | null>(null)
  const rightDoorRef = useRef<THREE.Group | null>(null)

  useFrame(() => {
    const open = doorOpenRef.current
    if (leftDoorRef.current) {
      leftDoorRef.current.position.x = THREE.MathUtils.lerp(
        leftDoorRef.current.position.x,
        -0.78 - open * 1.48,
        0.1
      )
    }
    if (rightDoorRef.current) {
      rightDoorRef.current.position.x = THREE.MathUtils.lerp(
        rightDoorRef.current.position.x,
        0.78 + open * 1.48,
        0.1
      )
    }
  })

  return (
    <group>
      {/* Polished Calacatta Marble Showroom Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0.5]} receiveShadow>
        <planeGeometry args={[18, 22]} />
        <meshPhysicalMaterial
          map={tex.marbleFloorMap}
          roughness={0.18}
          metalness={0.04}
          clearcoat={0.62}
          clearcoatRoughness={0.14}
          envMapIntensity={1.25}
        />
      </mesh>

      {/* Exterior Twilight Stone Promenade Outside Entrance Doors */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 9.2]} receiveShadow>
        <planeGeometry args={[20, 7]} />
        <meshStandardMaterial color="#232428" roughness={0.82} />
      </mesh>

      {/* Zone 1: Signature Circular Geometric Charcoal & Champagne Salon Rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.2, 0.008, -1.1]} receiveShadow>
        <circleGeometry args={[2.35, 64]} />
        <meshStandardMaterial map={tex.circularRugMap} roughness={0.94} />
      </mesh>

      {/* Zone 2: Black Nero Marquina Veined Marble Rug Under Cognac Lounge */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-2.1, 0.008, 2.3]} receiveShadow>
        <planeGeometry args={[3.4, 2.6]} />
        <meshStandardMaterial map={tex.marbleRugMap} roughness={0.92} />
      </mesh>

      {/* Matte Charcoal Architectural Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 3.85, 0]}>
        <planeGeometry args={[16, 15]} />
        <meshStandardMaterial color="#121211" roughness={0.92} />
      </mesh>

      {/* Linear Track Lighting Rails & Warm Architectural Downlight Halos */}
      {[-3.4, 0, 3.4].map((x, idx) => (
        <group key={idx} position={[x, 3.78, 0]}>
          <mesh>
            <boxGeometry args={[0.05, 0.04, 11.2]} />
            <meshStandardMaterial color="#0A0A0A" metalness={0.7} roughness={0.35} />
          </mesh>
          {[-3.6, -1.2, 1.2, 3.6].map((z, si) => (
            <group key={si} position={[0, -0.05, z]}>
              <mesh>
                <cylinderGeometry args={[0.042, 0.042, 0.1, 14]} />
                <meshStandardMaterial color="#171717" metalness={0.7} roughness={0.35} />
              </mesh>
              <mesh position={[0, -0.052, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.036, 12]} />
                <meshStandardMaterial
                  color="#FFF2D6"
                  emissive="#FFD18A"
                  emissiveIntensity={3.5}
                />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {/* Back Architectural Warm Venetian Plaster Wall */}
      <mesh position={[0, 1.92, -6.2]} receiveShadow>
        <boxGeometry args={[14.4, 3.9, 0.25]} />
        <meshStandardMaterial color="#262422" roughness={0.86} />
      </mesh>
      {/* Subtle Warm Cove Wash Behind Botanical Wall */}
      <pointLight position={[-2.2, 2.1, -5.2]} intensity={5.5} distance={7} decay={2} color="#FFD7A6" />

      {/* Left Architectural Warm Concrete/Plaster Wall (Behind TV Unit) */}
      <mesh position={[-6.45, 1.92, 0]} receiveShadow>
        <boxGeometry args={[0.25, 3.9, 12.6]} />
        <meshStandardMaterial color="#3A3936" roughness={0.86} />
      </mesh>

      {/* Right Wall Structural Backing Behind Mirror Dividers */}
      <mesh position={[6.55, 1.92, 0]} receiveShadow>
        <boxGeometry args={[0.25, 3.9, 12.6]} />
        <meshStandardMaterial color="#161616" roughness={0.9} />
      </mesh>

      {/* 8 Iconic Vertical Brass-Framed Full-Height Mirror Divider Panels (Right Wall) */}
      {Array.from({ length: 8 }).map((_, i) => {
        const z = -4.2 + i * 1.15
        return (
          <group key={i} position={[6.15, 1.95, z]} rotation={[0, -Math.PI / 2, 0]}>
            {/* Brushed Brass Perimeter Frame */}
            <mesh castShadow>
              <boxGeometry args={[0.72, 3.2, 0.045]} />
              <meshStandardMaterial color="#C8A267" metalness={0.88} roughness={0.24} />
            </mesh>
            {/* Dark Reflective Architectural Mirror Glass */}
            <mesh position={[0, 0, 0.025]}>
              <planeGeometry args={[0.66, 3.12]} />
              <meshPhysicalMaterial
                color="#262A30"
                metalness={0.92}
                roughness={0.07}
                clearcoat={1}
                envMapIntensity={1.6}
              />
            </mesh>
            {/* Ceiling Brass Hanger Stem */}
            <mesh position={[0, 1.78, 0]}>
              <cylinderGeometry args={[0.012, 0.012, 0.42, 8]} />
              <meshStandardMaterial color="#C8A267" metalness={0.9} roughness={0.2} />
            </mesh>
          </group>
        )
      })}

      {/* Botanical Smoked-Glass Atrium Planter Wall Behind Siena Cream Sofa */}
      <group position={[-2.2, 0, -4.8]}>
        {/* Dark Planter Trough */}
        <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
          <boxGeometry args={[5.4, 0.48, 0.68]} />
          <meshStandardMaterial color="#1A1A19" roughness={0.72} />
        </mesh>
        {/* Smoked Glass Partition Backdrop */}
        <mesh position={[0, 1.95, -0.35]}>
          <boxGeometry args={[5.5, 3.6, 0.04]} />
          <meshPhysicalMaterial
            color="#161A18"
            roughness={0.14}
            metalness={0.1}
            transmission={0.35}
          />
        </mesh>
        {/* Refined Multi-Tier Architectural Botanical Planters */}
        {[-2.15, -1.25, -0.35, 0.6, 1.5, 2.2].map((px, pi) => (
          <group key={pi} position={[px, 0.45, 0]}>
            {[0, 1, 2, 3, 4, 5, 6].map((li) => {
              const ang = (li / 7) * Math.PI * 2 + pi * 0.65
              const h = 0.68 + ((pi * 2 + li) % 4) * 0.24
              return (
                <group
                  key={li}
                  rotation={[0.3 + (li % 3) * 0.14, ang, 0.12]}
                >
                  <mesh position={[0, h / 2, 0]}>
                    <cylinderGeometry args={[0.008, 0.013, h, 6]} />
                    <meshStandardMaterial color="#243822" roughness={0.88} />
                  </mesh>
                  {/* Tapered Layered Leaf Blades */}
                  <mesh position={[0, h * 0.88, 0.06]} rotation={[0.58, 0, 0]} scale={[0.58, 1.55, 0.12]}>
                    <dodecahedronGeometry args={[0.16, 1]} />
                    <meshStandardMaterial
                      color={li % 3 === 0 ? '#1E3921' : li % 3 === 1 ? '#29492A' : '#192E1C'}
                      roughness={0.78}
                    />
                  </mesh>
                </group>
              )
            })}
          </group>
        ))}
      </group>

      {/* Architectural Vertical Dark-Wood Slat Divider Behind Dining Zone */}
      <group position={[2.8, 1.92, -4.4]}>
        {Array.from({ length: 11 }).map((_, i) => (
          <mesh key={i} position={[-1.4 + i * 0.28, 0, 0]} castShadow>
            <boxGeometry args={[0.08, 3.8, 0.16]} />
            <meshStandardMaterial
              map={tex.walnutMap}
              color="#68472D"
              roughness={0.58}
            />
          </mesh>
        ))}
      </group>

      {/* ==================================================================== */}
      {/* FRONT ARCHITECTURAL GLASS STOREFRONT & ANIMATED SLIDING ENTRY DOORS  */}
      {/* ==================================================================== */}
      <group position={[0, 0, 5.8]}>
        {/* Top Anodized Fascia Beam + Subtle Illuminated Brass Accent Strip */}
        <mesh position={[0, 3.45, 0]}>
          <boxGeometry args={[13.2, 0.76, 0.32]} />
          <meshStandardMaterial color="#111110" roughness={0.45} metalness={0.5} />
        </mesh>
        <mesh position={[0, 3.12, 0.17]}>
          <boxGeometry args={[12.8, 0.025, 0.02]} />
          <meshStandardMaterial
            color="#D8B378"
            emissive="#C5A072"
            emissiveIntensity={1.6}
          />
        </mesh>

        {/* Left & Right Fixed Showroom Display Windows */}
        {[-4.1, 4.1].map((x, idx) => (
          <group key={idx} position={[x, 1.54, 0]}>
            <mesh>
              <boxGeometry args={[4.95, 3.08, 0.04]} />
              <meshPhysicalMaterial
                color="#D9E2EA"
                roughness={0.05}
                transmission={0.86}
                ior={1.45}
                thickness={0.05}
              />
            </mesh>
            {/* Dark Anodized Mullions */}
            <mesh position={[-2.48, 0, 0]}>
              <boxGeometry args={[0.1, 3.12, 0.12]} />
              <meshStandardMaterial color="#141414" metalness={0.75} roughness={0.32} />
            </mesh>
            <mesh position={[2.48, 0, 0]}>
              <boxGeometry args={[0.1, 3.12, 0.12]} />
              <meshStandardMaterial color="#141414" metalness={0.75} roughness={0.32} />
            </mesh>
          </group>
        ))}

        {/* Animated Left Sliding Glass Door */}
        <group ref={leftDoorRef} position={[-0.78, 1.52, 0.04]}>
          <mesh>
            <boxGeometry args={[1.52, 3.02, 0.035]} />
            <meshPhysicalMaterial
              color="#DDE5EC"
              roughness={0.05}
              transmission={0.82}
              ior={1.45}
              thickness={0.04}
            />
          </mesh>
          {/* Slim Anodized Frame + Brushed Brass Handle */}
          <mesh position={[0.74, 0, 0]}>
            <boxGeometry args={[0.05, 3.04, 0.07]} />
            <meshStandardMaterial color="#161616" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0.62, -0.1, 0.06]}>
            <cylinderGeometry args={[0.014, 0.014, 0.9, 12]} />
            <meshStandardMaterial color="#CFA664" metalness={0.92} roughness={0.2} />
          </mesh>
        </group>

        {/* Animated Right Sliding Glass Door */}
        <group ref={rightDoorRef} position={[0.78, 1.52, 0.04]}>
          <mesh>
            <boxGeometry args={[1.52, 3.02, 0.035]} />
            <meshPhysicalMaterial
              color="#DDE5EC"
              roughness={0.05}
              transmission={0.82}
              ior={1.45}
              thickness={0.04}
            />
          </mesh>
          <mesh position={[-0.74, 0, 0]}>
            <boxGeometry args={[0.05, 3.04, 0.07]} />
            <meshStandardMaterial color="#161616" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[-0.62, -0.1, 0.06]}>
            <cylinderGeometry args={[0.014, 0.014, 0.9, 12]} />
            <meshStandardMaterial color="#CFA664" metalness={0.92} roughness={0.2} />
          </mesh>
        </group>
      </group>
    </group>
  )
}
