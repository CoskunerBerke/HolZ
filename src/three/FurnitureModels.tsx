import { useMemo } from 'react'
import * as THREE from 'three'
import { RoundedBox } from '@react-three/drei'
import { getShowroomTextures } from './textures'

export interface Model3DProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
  accentColor?: string
  woodColor?: string
  highlighted?: boolean
  onSelect?: () => void
  onHover?: (hovered: boolean) => void
}

/** Helper to create rounded-rectangle ExtrudeGeometry lying flat on XZ */
function createRoundedSlabGeometry(w: number, d: number, h: number, r: number, bevel = 0.014) {
  const shape = new THREE.Shape()
  const x = -w / 2
  const y = -d / 2
  shape.moveTo(x + r, y)
  shape.lineTo(x + w - r, y)
  shape.quadraticCurveTo(x + w, y, x + w, y + r)
  shape.lineTo(x + w, y + d - r)
  shape.quadraticCurveTo(x + w, y + d, x + w - r, y + d)
  shape.lineTo(x + r, y + d)
  shape.quadraticCurveTo(x, y + d, x, y + d - r)
  shape.lineTo(x, y + r)
  shape.quadraticCurveTo(x, y, x + r, y)

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: h,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments: 16,
  })
  geo.rotateX(-Math.PI / 2)
  geo.center()
  return geo
}

/** Helper to create an oval/stadium tabletop ExtrudeGeometry lying flat on XZ */
function createOvalTableGeometry(w: number, d: number, h: number) {
  const shape = new THREE.Shape()
  const rx = w / 2
  const rz = d / 2
  shape.absellipse(0, 0, rx, rz, 0, Math.PI * 2, false, 0)
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: h,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 4,
    curveSegments: 48,
  })
  geo.rotateX(-Math.PI / 2)
  geo.center()
  return geo
}

function createVaseLathe(points: [number, number][]) {
  return new THREE.LatheGeometry(
    points.map(([r, y]) => new THREE.Vector2(r, y)),
    28
  )
}

/**
 * 01 — SIENA MASİF CEVİZ & KREM OTURMA GRUBU
 * Faithful to HOLZ showroom cream tufted bouclé sofa with solid walnut plinth & glossy espresso leather pillow
 */
export function SienaSofa3D({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  accentColor = '#E6DDD0',
  woodColor = '#8A5D3B',
  onSelect,
  onHover,
}: Model3DProps) {
  const tex = useMemo(() => getShowroomTextures(), [])
  const tuftColor = useMemo(
    () => '#' + new THREE.Color(accentColor).multiplyScalar(0.76).getHexString(),
    [accentColor]
  )
  const seatPositions = [-0.8, 0, 0.8]

  return (
    <group
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={(e) => {
        e.stopPropagation()
        onSelect?.()
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        onHover?.(true)
      }}
      onPointerOut={() => onHover?.(false)}
    >
      {/* Sleek recessed gunmetal steel blade legs */}
      {[
        [-1.12, 0.055, 0.38],
        [1.12, 0.055, 0.38],
        [-1.12, 0.055, -0.38],
        [1.12, 0.055, -0.38],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} castShadow receiveShadow>
          <boxGeometry args={[0.04, 0.11, 0.16]} />
          <meshStandardMaterial color="#232220" metalness={0.82} roughness={0.28} />
        </mesh>
      ))}

      {/* Continuous Solid Walnut Plinth Frame */}
      <RoundedBox args={[2.76, 0.11, 1.04]} radius={0.015} smoothness={3} position={[0, 0.16, 0]} castShadow receiveShadow>
        <meshStandardMaterial
          map={tex.walnutMap}
          bumpMap={tex.walnutBump}
          bumpScale={0.008}
          color={woodColor}
          roughness={0.42}
          metalness={0.05}
        />
      </RoundedBox>

      {/* Main Upholstered Lower Deck */}
      <RoundedBox args={[2.68, 0.18, 0.98]} radius={0.03} smoothness={4} position={[0, 0.29, 0]} castShadow receiveShadow>
        <meshStandardMaterial
          color={accentColor}
          bumpMap={tex.fabricBump}
          bumpScale={0.012}
          roughness={0.88}
        />
      </RoundedBox>

      {/* Left & Right Wide Architectural Armrests */}
      {[-1.24, 1.24].map((x, idx) => (
        <RoundedBox
          key={idx}
          args={[0.24, 0.56, 0.98]}
          radius={0.045}
          smoothness={4}
          position={[x, 0.49, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color={accentColor}
            bumpMap={tex.fabricBump}
            bumpScale={0.012}
            roughness={0.88}
          />
        </RoundedBox>
      ))}

      {/* Structured Rear Backrest */}
      <RoundedBox args={[2.7, 0.58, 0.24]} radius={0.045} smoothness={4} position={[0, 0.5, -0.37]} castShadow receiveShadow>
        <meshStandardMaterial
          color={accentColor}
          bumpMap={tex.fabricBump}
          bumpScale={0.012}
          roughness={0.88}
        />
      </RoundedBox>

      {/* 3 Plush Tufted Seat Cushions */}
      {seatPositions.map((cx, i) => (
        <group key={i} position={[cx, 0.43, 0.08]}>
          <RoundedBox args={[0.78, 0.18, 0.78]} radius={0.055} smoothness={4} castShadow receiveShadow>
            <meshStandardMaterial
              color={accentColor}
              bumpMap={tex.fabricBump}
              bumpScale={0.014}
              roughness={0.9}
            />
          </RoundedBox>
          {/* Subtle button-tuft indentation dots */}
          {[
            [-0.18, 0.086, -0.16],
            [0.18, 0.086, -0.16],
            [-0.18, 0.086, 0.16],
            [0.18, 0.086, 0.16],
          ].map(([tx, ty, tz], ti) => (
            <mesh key={ti} position={[tx, ty, tz]}>
              <cylinderGeometry args={[0.015, 0.01, 0.008, 10]} />
              <meshStandardMaterial color={tuftColor} roughness={0.96} />
            </mesh>
          ))}
        </group>
      ))}

      {/* 4 Angled Bouclé Throw Pillows */}
      {[
        { pos: [-0.94, 0.67, -0.14] as [number, number, number], rot: [-0.22, 0.34, 0.06] as [number, number, number], size: [0.48, 0.44, 0.15] as [number, number, number] },
        { pos: [-0.66, 0.64, -0.07] as [number, number, number], rot: [-0.25, 0.18, -0.04] as [number, number, number], size: [0.38, 0.36, 0.13] as [number, number, number] },
        { pos: [0.94, 0.67, -0.14] as [number, number, number], rot: [-0.22, -0.34, -0.06] as [number, number, number], size: [0.48, 0.44, 0.15] as [number, number, number] },
        { pos: [0.66, 0.64, -0.07] as [number, number, number], rot: [-0.25, -0.18, 0.04] as [number, number, number], size: [0.38, 0.36, 0.13] as [number, number, number] },
      ].map((p, idx) => (
        <RoundedBox
          key={idx}
          args={p.size}
          radius={0.055}
          smoothness={4}
          position={p.pos}
          rotation={p.rot}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color={accentColor}
            bumpMap={tex.fabricBump}
            bumpScale={0.015}
            roughness={0.92}
          />
        </RoundedBox>
      ))}

      {/* Signature Glossy Espresso Leather Center Lumbar Pillow */}
      <RoundedBox
        args={[0.56, 0.32, 0.15]}
        radius={0.055}
        smoothness={4}
        position={[0, 0.63, -0.17]}
        rotation={[-0.22, 0, 0]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color="#382317"
          bumpMap={tex.leatherBump}
          bumpScale={0.008}
          roughness={0.28}
          clearcoat={0.38}
          clearcoatRoughness={0.26}
        />
      </RoundedBox>
    </group>
  )
}

/**
 * 02 — VEGA ANTRASİT MODÜLER KOLTUK TAKIMI
 * Charcoal grey nubuck modular sofa with solid walnut plinth & saddle-brown leather lumbar pillow
 */
export function VegaSofa3D(props: Model3DProps) {
  return (
    <SienaSofa3D
      {...props}
      accentColor={props.accentColor ?? '#4A4D53'}
      woodColor={props.woodColor ?? '#9E6E44'}
    />
  )
}

/**
 * 03 — NERO ÇİFT KATLI MASİF CEVİZ ORTA SEHPA + SHOWROOM DEKOR
 * Iconic overlapping rounded-square walnut coffee tables on dark plinths with obsidian bust & brass candlesticks
 */
export function NeroCoffeeTable3D({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  woodColor = '#8E623D',
  onSelect,
  onHover,
}: Model3DProps) {
  const tex = useMemo(() => getShowroomTextures(), [])
  const bigRimGeo = useMemo(() => createRoundedSlabGeometry(1.42, 1.38, 0.085, 0.22, 0.016), [])
  const bigTopGeo = useMemo(() => createRoundedSlabGeometry(1.34, 1.3, 0.032, 0.19, 0.008), [])
  const smallRimGeo = useMemo(() => createRoundedSlabGeometry(0.92, 0.62, 0.075, 0.16, 0.014), [])
  const smallTopGeo = useMemo(() => createRoundedSlabGeometry(0.85, 0.55, 0.03, 0.14, 0.008), [])
  const thirdRimGeo = useMemo(() => createRoundedSlabGeometry(0.56, 0.56, 0.065, 0.12, 0.012), [])
  const thirdTopGeo = useMemo(() => createRoundedSlabGeometry(0.5, 0.5, 0.028, 0.1, 0.007), [])
  const candleGeo = useMemo(
    () =>
      createVaseLathe([
        [0.055, 0],
        [0.048, 0.025],
        [0.02, 0.07],
        [0.034, 0.14],
        [0.016, 0.22],
        [0.042, 0.3],
        [0.048, 0.34],
        [0.032, 0.34],
      ]),
    []
  )
  const bustPedestalGeo = useMemo(
    () =>
      createVaseLathe([
        [0.08, 0],
        [0.055, 0.04],
        [0.04, 0.1],
        [0.11, 0.22],
        [0.095, 0.32],
        [0.05, 0.38],
        [0.085, 0.47],
        [0.065, 0.54],
        [0.01, 0.56],
      ]),
    []
  )

  return (
    <group
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={(e) => {
        e.stopPropagation()
        onSelect?.()
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        onHover?.(true)
      }}
      onPointerOut={() => onHover?.(false)}
    >
      {/* Large Lower Square-Rounded Walnut Table */}
      <group position={[0.2, 0, 0.15]}>
        <RoundedBox args={[0.78, 0.24, 0.78]} radius={0.04} smoothness={3} position={[0, 0.12, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#272729" roughness={0.62} />
        </RoundedBox>
        <mesh geometry={bigRimGeo} position={[0, 0.26, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#313134" roughness={0.55} />
        </mesh>
        <mesh geometry={bigTopGeo} position={[0, 0.295, 0]} castShadow receiveShadow>
          <meshStandardMaterial
            map={tex.walnutMap}
            bumpMap={tex.walnutBump}
            bumpScale={0.008}
            color={woodColor}
            roughness={0.38}
          />
        </mesh>

        {/* Central Dark Leather Tray Pad */}
        <RoundedBox args={[0.62, 0.012, 0.58]} radius={0.02} smoothness={2} position={[0.04, 0.32, -0.02]} receiveShadow>
          <meshStandardMaterial color="#252423" roughness={0.52} />
        </RoundedBox>

        {/* Sculpted Glossy Obsidian Bust */}
        <mesh geometry={bustPedestalGeo} position={[0.06, 0.325, -0.06]} castShadow>
          <meshPhysicalMaterial color="#121215" roughness={0.14} metalness={0.25} clearcoat={0.9} />
        </mesh>

        {/* Two Editorial Architecture Magazines */}
        <mesh position={[-0.22, 0.326, 0.38]} rotation={[0, 0.18, 0]} castShadow>
          <boxGeometry args={[0.24, 0.014, 0.32]} />
          <meshStandardMaterial color="#DCD4C8" roughness={0.4} />
        </mesh>
        <mesh position={[0.06, 0.326, 0.36]} rotation={[0, -0.14, 0]} castShadow>
          <boxGeometry args={[0.24, 0.014, 0.32]} />
          <meshStandardMaterial color="#C89E74" roughness={0.42} />
        </mesh>
      </group>

      {/* Stepped Overlapping Upper Rectangular Walnut Table */}
      <group position={[-0.56, 0, -0.12]}>
        <RoundedBox args={[0.52, 0.33, 0.38]} radius={0.03} smoothness={3} position={[0, 0.165, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#232326" roughness={0.62} />
        </RoundedBox>
        <mesh geometry={smallRimGeo} position={[0, 0.35, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#313134" roughness={0.55} />
        </mesh>
        <mesh geometry={smallTopGeo} position={[0, 0.382, 0]} castShadow receiveShadow>
          <meshStandardMaterial
            map={tex.walnutMap}
            bumpMap={tex.walnutBump}
            bumpScale={0.008}
            color={woodColor}
            roughness={0.38}
          />
        </mesh>

        {/* Turned Antique Brass Candlesticks */}
        <mesh geometry={candleGeo} position={[0.18, 0.398, -0.1]} castShadow>
          <meshStandardMaterial color="#B58E52" metalness={0.85} roughness={0.28} />
        </mesh>
        <mesh geometry={candleGeo} position={[0.04, 0.398, -0.16]} scale={0.78} castShadow>
          <meshStandardMaterial color="#9E7945" metalness={0.82} roughness={0.32} />
        </mesh>
      </group>

      {/* Third Matching Walnut Accent Table */}
      <group position={[0.45, 0, -0.78]}>
        <RoundedBox args={[0.3, 0.34, 0.3]} radius={0.03} smoothness={3} position={[0, 0.17, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#272729" roughness={0.6} />
        </RoundedBox>
        <mesh geometry={thirdRimGeo} position={[0, 0.36, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#313134" roughness={0.55} />
        </mesh>
        <mesh geometry={thirdTopGeo} position={[0, 0.39, 0]} castShadow receiveShadow>
          <meshStandardMaterial
            map={tex.walnutMap}
            bumpMap={tex.walnutBump}
            bumpScale={0.008}
            color={woodColor}
            roughness={0.38}
          />
        </mesh>
      </group>
    </group>
  )
}

/**
 * 04 — PRİSMA PİRİNÇ SARKIT AYDINLATMA
 * 4 cascading geometric perforated brushed-brass diamond pendants with glowing warm Edison bulbs
 */
export function PrismaChandelier3D({
  position = [0, 3.82, 0],
  scale = 1,
  accentColor = '#D4AF6A',
  onSelect,
  onHover,
}: Model3DProps) {
  const pendants = [
    { pos: [-0.26, -1.05, 0.08] as [number, number, number], s: 0.24, cable: 0.85 },
    { pos: [0.06, -1.38, -0.18] as [number, number, number], s: 0.22, cable: 1.18 },
    { pos: [0.24, -1.62, 0.16] as [number, number, number], s: 0.28, cable: 1.42 },
    { pos: [-0.05, -2.02, 0.04] as [number, number, number], s: 0.23, cable: 1.82 },
  ]

  return (
    <group
      position={position}
      scale={scale}
      onClick={(e) => {
        e.stopPropagation()
        onSelect?.()
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        onHover?.(true)
      }}
      onPointerOut={() => onHover?.(false)}
    >
      {/* Matte Ceiling Canopy */}
      <mesh position={[0, -0.03, 0]}>
        <cylinderGeometry args={[0.38, 0.38, 0.05, 32]} />
        <meshStandardMaterial color="#222120" metalness={0.6} roughness={0.4} />
      </mesh>

      {pendants.map((p, idx) => (
        <group key={idx}>
          {/* Slender Brass Suspension Wire */}
          <mesh position={[p.pos[0], -p.cable / 2, p.pos[2]]}>
            <cylinderGeometry args={[0.004, 0.004, p.cable, 8]} />
            <meshStandardMaterial color={accentColor} metalness={0.9} roughness={0.2} />
          </mesh>

          {/* Geometric Elongated Diamond Brass Cage */}
          <group position={p.pos}>
            <mesh scale={[p.s, p.s * 1.9, p.s]} castShadow>
              <octahedronGeometry args={[1, 0]} />
              <meshPhysicalMaterial
                color={accentColor}
                metalness={0.86}
                roughness={0.28}
                transparent
                opacity={0.42}
                side={THREE.DoubleSide}
              />
            </mesh>
            <mesh scale={[p.s * 1.01, p.s * 1.91, p.s * 1.01]}>
              <octahedronGeometry args={[1, 1]} />
              <meshStandardMaterial
                color={accentColor}
                metalness={0.92}
                roughness={0.2}
                wireframe
              />
            </mesh>
            {/* Warm Glowing Filament Bulb Core */}
            <mesh>
              <sphereGeometry args={[0.048, 16, 16]} />
              <meshStandardMaterial
                color="#FFF4D6"
                emissive="#FFB95A"
                emissiveIntensity={4.2}
              />
            </mesh>
          </group>
        </group>
      ))}

      {/* Warm Architectural Chandelier Downlight */}
      <pointLight
        position={[0, -1.7, 0]}
        color="#FFD69C"
        intensity={14}
        distance={9}
        decay={2}
      />
    </group>
  )
}

/**
 * 05 — MİLANO KONYAK HAKİKİ DERİ SALON TAKIMI
 * Sculpted wraparound cognac leather shell & armrests with oatmeal bouclé cushions & brass legs
 */
export function MilanoCognacSofa3D({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  accentColor = '#9B562B',
  onSelect,
  onHover,
}: Model3DProps) {
  const tex = useMemo(() => getShowroomTextures(), [])

  return (
    <group
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={(e) => {
        e.stopPropagation()
        onSelect?.()
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        onHover?.(true)
      }}
      onPointerOut={() => onHover?.(false)}
    >
      {/* Tapered Champagne-Brass Conical Legs */}
      {[
        [-1.08, 0.09, 0.36],
        [1.08, 0.09, 0.36],
        [-1.08, 0.09, -0.36],
        [1.08, 0.09, -0.36],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <cylinderGeometry args={[0.022, 0.011, 0.18, 14]} />
          <meshStandardMaterial color="#C8A26A" metalness={0.88} roughness={0.22} />
        </mesh>
      ))}

      {/* Cognac Leather Lower Base Shell */}
      <RoundedBox args={[2.52, 0.16, 0.96]} radius={0.04} smoothness={4} position={[0, 0.25, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={accentColor}
          bumpMap={tex.leatherBump}
          bumpScale={0.008}
          roughness={0.34}
          clearcoat={0.26}
          clearcoatRoughness={0.32}
        />
      </RoundedBox>

      {/* Sculpted Cognac Leather Wraparound Outer Back */}
      <RoundedBox args={[2.52, 0.56, 0.16]} radius={0.055} smoothness={4} position={[0, 0.52, -0.4]} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={accentColor}
          bumpMap={tex.leatherBump}
          bumpScale={0.008}
          roughness={0.34}
          clearcoat={0.26}
          clearcoatRoughness={0.32}
        />
      </RoundedBox>

      {/* Curved Cognac Leather Armrests */}
      {[-1.16, 1.16].map((x, idx) => (
        <RoundedBox
          key={idx}
          args={[0.2, 0.44, 0.92]}
          radius={0.075}
          smoothness={5}
          position={[x, 0.46, 0]}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            color={accentColor}
            bumpMap={tex.leatherBump}
            bumpScale={0.008}
            roughness={0.32}
            clearcoat={0.28}
            clearcoatRoughness={0.3}
          />
        </RoundedBox>
      ))}

      {/* Oatmeal Woven Bouclé Seat Cushions */}
      {[-0.72, 0, 0.72].map((cx, i) => (
        <RoundedBox
          key={i}
          args={[0.7, 0.17, 0.78]}
          radius={0.05}
          smoothness={4}
          position={[cx, 0.41, 0.06]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#DDD7CB"
            bumpMap={tex.fabricBump}
            bumpScale={0.015}
            roughness={0.92}
          />
        </RoundedBox>
      ))}

      {/* Structured Back Cushions + Terracotta Accent Cushion */}
      {[-0.72, 0, 0.72].map((cx, i) => (
        <RoundedBox
          key={i}
          args={[0.68, 0.39, 0.18]}
          radius={0.06}
          smoothness={4}
          position={[cx, 0.66, -0.22]}
          rotation={[-0.18, 0, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#E2DCD1"
            bumpMap={tex.fabricBump}
            bumpScale={0.015}
            roughness={0.92}
          />
        </RoundedBox>
      ))}

      <RoundedBox
        args={[0.42, 0.28, 0.13]}
        radius={0.05}
        smoothness={4}
        position={[0.14, 0.59, -0.08]}
        rotation={[-0.24, -0.14, 0.04]}
        castShadow
      >
        <meshStandardMaterial
          color="#9E4F33"
          bumpMap={tex.fabricBump}
          bumpScale={0.014}
          roughness={0.86}
        />
      </RoundedBox>
    </group>
  )
}

/**
 * 06 — AURELİA HEYKELSİ OVAL YEMEK ODASI TAKIMI
 * Matte dark oval tabletop on dual cylindrical pedestals + 6 curved sculptural barrel chairs
 */
export function AureliaDiningSet3D({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  accentColor = '#E2DDD4',
  onSelect,
  onHover,
}: Model3DProps) {
  const tex = useMemo(() => getShowroomTextures(), [])
  const tableTopGeo = useMemo(() => createOvalTableGeometry(2.25, 1.08, 0.055), [])
  const vaseGeo = useMemo(
    () =>
      createVaseLathe([
        [0.05, 0],
        [0.095, 0.11],
        [0.085, 0.24],
        [0.042, 0.34],
        [0.055, 0.37],
      ]),
    []
  )

  const chairs = [
    { pos: [-0.54, 0, 0.72] as [number, number, number], rotY: Math.PI, color: accentColor },
    { pos: [0.54, 0, 0.72] as [number, number, number], rotY: Math.PI, color: accentColor },
    { pos: [-0.54, 0, -0.72] as [number, number, number], rotY: 0, color: accentColor },
    { pos: [0.54, 0, -0.72] as [number, number, number], rotY: 0, color: accentColor },
    { pos: [-1.28, 0, 0] as [number, number, number], rotY: Math.PI / 2, color: '#9D572B' },
    { pos: [1.28, 0, 0] as [number, number, number], rotY: -Math.PI / 2, color: '#9D572B' },
  ]

  return (
    <group
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={(e) => {
        e.stopPropagation()
        onSelect?.()
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        onHover?.(true)
      }}
      onPointerOut={() => onHover?.(false)}
    >
      {/* Twin Sculptural Fluted Pedestal Columns */}
      {[-0.56, 0.56].map((x, idx) => (
        <mesh key={idx} position={[x, 0.37, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.18, 0.21, 0.74, 28]} />
          <meshStandardMaterial color="#38393B" roughness={0.62} />
        </mesh>
      ))}

      {/* Oval Matte Espresso Tabletop */}
      <mesh geometry={tableTopGeo} position={[0, 0.76, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#2B2826"
          roughness={0.34}
          clearcoat={0.22}
          clearcoatRoughness={0.35}
        />
      </mesh>

      {/* Amber Glass Table Vases */}
      <mesh geometry={vaseGeo} position={[0.18, 0.79, 0.04]} castShadow>
        <meshPhysicalMaterial color="#D9A84E" roughness={0.18} transmission={0.35} thickness={0.15} />
      </mesh>
      <mesh geometry={vaseGeo} position={[-0.06, 0.79, -0.08]} scale={0.72} castShadow>
        <meshPhysicalMaterial color="#E6BA5E" roughness={0.2} transmission={0.3} thickness={0.12} />
      </mesh>

      {/* 6 Sculptural Pedestal Barrel Dining Chairs */}
      {chairs.map((c, idx) => (
        <group key={idx} position={c.pos} rotation={[0, c.rotY, 0]}>
          {/* Flared Pedestal Drum Base */}
          <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.16, 0.22, 0.44, 24]} />
            <meshStandardMaterial
              color={c.color}
              bumpMap={tex.fabricBump}
              bumpScale={0.012}
              roughness={0.88}
            />
          </mesh>
          {/* Plush Seat Cushion */}
          <mesh position={[0, 0.46, 0.02]} castShadow receiveShadow>
            <cylinderGeometry args={[0.26, 0.24, 0.09, 24]} />
            <meshStandardMaterial
              color={c.color}
              bumpMap={tex.fabricBump}
              bumpScale={0.014}
              roughness={0.9}
            />
          </mesh>
          {/* Curved Wraparound Barrel Backrest Shell */}
          <mesh position={[0, 0.65, 0]} rotation={[0, Math.PI * 0.62, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.28, 0.26, 0.34, 24, 1, true, 0, Math.PI * 1.25]} />
            <meshStandardMaterial
              color={c.color}
              bumpMap={tex.fabricBump}
              bumpScale={0.014}
              roughness={0.86}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Thick Rounded Top Rim on Barrel Chair */}
          <mesh position={[0, 0.82, 0]} rotation={[Math.PI / 2, 0, Math.PI * 0.12]} castShadow>
            <torusGeometry args={[0.27, 0.032, 12, 24, Math.PI * 1.25]} />
            <meshStandardMaterial color={c.color} roughness={0.88} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/**
 * 07 — FORMA MİMARİ TV & DUVAR SİSTEMİ
 * Full-height stone-grey lacquered architectural wall unit with fluted acoustic panel, OLED TV, LED niches & bronze glass vitrine
 */
export function FormaTVWall3D({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  accentColor = '#7F807A',
  onSelect,
  onHover,
}: Model3DProps) {
  return (
    <group
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={(e) => {
        e.stopPropagation()
        onSelect?.()
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        onHover?.(true)
      }}
      onPointerOut={() => onHover?.(false)}
    >
      {/* Full Architectural Back Panel */}
      <mesh position={[0, 1.32, -0.18]} receiveShadow>
        <boxGeometry args={[4.4, 2.64, 0.08]} />
        <meshStandardMaterial color={accentColor} roughness={0.72} />
      </mesh>

      {/* Upper Fluted Acoustic Vertical Slats */}
      {Array.from({ length: 28 }).map((_, i) => (
        <mesh key={i} position={[-2.05 + i * 0.152, 2.34, -0.12]}>
          <boxGeometry args={[0.04, 0.44, 0.03]} />
          <meshStandardMaterial color="#6D6E68" roughness={0.75} />
        </mesh>
      ))}

      {/* Floating Low Media Console with Recessed Drawer Gaps */}
      <RoundedBox args={[2.1, 0.34, 0.44]} radius={0.015} smoothness={2} position={[0, 0.24, 0.04]} castShadow receiveShadow>
        <meshStandardMaterial color="#8A8B84" roughness={0.48} />
      </RoundedBox>

      {/* Ultra-Thin Matte Black 75" OLED Display */}
      <group position={[0, 1.28, -0.09]}>
        <mesh castShadow>
          <boxGeometry args={[1.64, 0.94, 0.035]} />
          <meshPhysicalMaterial color="#0A0A0C" roughness={0.1} metalness={0.2} clearcoat={0.85} />
        </mesh>
      </group>

      {/* Left Architectural Open Shelving Column */}
      <group position={[-1.6, 1.15, 0.02]}>
        <mesh position={[-0.5, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.05, 2.2, 0.38]} />
          <meshStandardMaterial color="#4D4A45" roughness={0.55} />
        </mesh>
        <mesh position={[0.45, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.05, 2.2, 0.38]} />
          <meshStandardMaterial color="#4D4A45" roughness={0.55} />
        </mesh>
        {[-0.8, -0.22, 0.36, 0.94].map((sy, idx) => (
          <group key={idx} position={[0, sy, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.96, 0.04, 0.36]} />
              <meshStandardMaterial color={accentColor} roughness={0.55} />
            </mesh>
            {/* Subtle Warm Architectural LED Strip Under Shelf */}
            <mesh position={[0, -0.025, -0.1]}>
              <boxGeometry args={[0.82, 0.012, 0.015]} />
              <meshStandardMaterial color="#FFE0AE" emissive="#FFBA63" emissiveIntensity={3.2} />
            </mesh>
          </group>
        ))}
        {/* Golden Sculptural Art Objects in Niches */}
        <mesh position={[-0.12, 0.56, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.075, 0.34, 16]} />
          <meshStandardMaterial color="#C89E54" metalness={0.88} roughness={0.22} />
        </mesh>
        <mesh position={[0.14, -0.02, 0]} castShadow>
          <sphereGeometry args={[0.11, 20, 20]} />
          <meshStandardMaterial color="#3A3A3D" metalness={0.45} roughness={0.35} />
        </mesh>
      </group>

      {/* Right Shelving + Bronze Smoked-Glass Vitrine Cabinet */}
      <group position={[1.6, 1.15, 0.02]}>
        <mesh position={[-0.48, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.05, 2.2, 0.38]} />
          <meshStandardMaterial color="#4D4A45" roughness={0.55} />
        </mesh>
        <mesh position={[0.52, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.05, 2.2, 0.38]} />
          <meshStandardMaterial color="#4D4A45" roughness={0.55} />
        </mesh>
        {/* Bronze Smoked-Glass Vitrine Door */}
        <mesh position={[0.08, -0.25, 0.19]} castShadow>
          <boxGeometry args={[0.84, 1.55, 0.025]} />
          <meshPhysicalMaterial
            color="#2D241C"
            roughness={0.12}
            metalness={0.25}
            transmission={0.48}
            thickness={0.05}
          />
        </mesh>
        {/* Brushed Brass Vertical Door Handle */}
        <mesh position={[-0.28, -0.12, 0.22]}>
          <cylinderGeometry args={[0.01, 0.01, 0.32, 12]} />
          <meshStandardMaterial color="#CFA664" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Top Open Bookshelf */}
        <mesh position={[0.02, 0.65, 0]} castShadow>
          <boxGeometry args={[1.0, 0.04, 0.36]} />
          <meshStandardMaterial color={accentColor} roughness={0.55} />
        </mesh>
      </group>
    </group>
  )
}

/**
 * 08 — VETRO FÜME CAM & PİETRA TRAVERTEN SEHPA KÖŞESİ
 * Matte black tubular steel side table with smoked glass top & slung cognac leather magazine rack + twin carved travertine drums
 */
export function VetroPietraCorner3D({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  accentColor = '#9B562B',
  onSelect,
  onHover,
}: Model3DProps) {
  const tex = useMemo(() => getShowroomTextures(), [])
  const emeraldVaseGeo = useMemo(
    () =>
      createVaseLathe([
        [0.055, 0],
        [0.12, 0.09],
        [0.11, 0.18],
        [0.042, 0.24],
        [0.05, 0.27],
      ]),
    []
  )

  return (
    <group
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={(e) => {
        e.stopPropagation()
        onSelect?.()
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        onHover?.(true)
      }}
      onPointerOut={() => onHover?.(false)}
    >
      {/* Vetro Smoked Glass & Cognac Leather Sling Side Table */}
      <group position={[-0.36, 0, 0]}>
        {/* Matte Black Tubular Steel Frame Posts */}
        {[
          [-0.31, 0.28, -0.16],
          [0.31, 0.28, -0.16],
          [-0.31, 0.28, 0.16],
          [0.31, 0.28, 0.16],
        ].map(([x, y, z], i) => (
          <mesh key={i} position={[x, y, z]} castShadow>
            <cylinderGeometry args={[0.012, 0.012, 0.56, 12]} />
            <meshStandardMaterial color="#18181A" metalness={0.75} roughness={0.35} />
          </mesh>
        ))}
        {/* Lower Horizontal Rails */}
        {[-0.16, 0.16].map((z, idx) => (
          <mesh key={idx} position={[0, 0.02, z]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.012, 0.012, 0.62, 12]} />
            <meshStandardMaterial color="#18181A" metalness={0.75} roughness={0.35} />
          </mesh>
        ))}

        {/* Tempered Smoked Glass Tabletop */}
        <RoundedBox args={[0.72, 0.016, 0.4]} radius={0.006} smoothness={2} position={[0, 0.54, 0]} castShadow>
          <meshPhysicalMaterial
            color="#15191C"
            roughness={0.07}
            metalness={0.12}
            transmission={0.58}
            ior={1.5}
            thickness={0.04}
          />
        </RoundedBox>

        {/* Suspended Cognac Leather Magazine Sling */}
        <mesh position={[0, 0.34, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.155, 0.155, 0.58, 18, 1, true, Math.PI * 0.15, Math.PI * 0.7]} />
          <meshPhysicalMaterial
            color={accentColor}
            bumpMap={tex.leatherBump}
            bumpScale={0.008}
            roughness={0.35}
            clearcoat={0.22}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Ribbed White Ceramic Vase */}
        <mesh position={[-0.14, 0.67, 0.02]} castShadow>
          <cylinderGeometry args={[0.052, 0.058, 0.24, 18]} />
          <meshStandardMaterial color="#F2EFEA" roughness={0.35} />
        </mesh>
      </group>

      {/* Pietra Twin Natural Carved Travertine Stone Cylinder Tables */}
      <group position={[0.38, 0, 0.06]}>
        <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.26, 0.26, 0.48, 36]} />
          <meshStandardMaterial
            map={tex.travertineMap}
            bumpMap={tex.travertineBump}
            bumpScale={0.018}
            roughness={0.82}
          />
        </mesh>
        {/* HOLZ CONCEPT Dark Espresso Catalog Book */}
        <mesh position={[0.02, 0.492, 0.03]} rotation={[0, -0.32, 0]} castShadow>
          <boxGeometry args={[0.26, 0.022, 0.32]} />
          <meshStandardMaterial color="#383432" roughness={0.55} />
        </mesh>
        {/* Glossy Emerald Ceramic Vase */}
        <mesh geometry={emeraldVaseGeo} position={[-0.03, 0.504, -0.04]} castShadow>
          <meshPhysicalMaterial color="#0F4B36" roughness={0.12} clearcoat={0.92} />
        </mesh>

        {/* Lower Companion Travertine Drum */}
        <mesh position={[0.42, 0.19, 0.22]} castShadow receiveShadow>
          <cylinderGeometry args={[0.23, 0.23, 0.38, 36]} />
          <meshStandardMaterial
            map={tex.travertineMap}
            bumpMap={tex.travertineBump}
            bumpScale={0.018}
            roughness={0.84}
          />
        </mesh>
      </group>
    </group>
  )
}
