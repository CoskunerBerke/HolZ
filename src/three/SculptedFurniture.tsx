import { useMemo } from 'react'
import * as THREE from 'three'
import { useTexture } from '@react-three/drei'

export interface SculptedModelProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
  accentColor?: string
  woodColor?: string
}

function configureTexture(tex: THREE.Texture, rx: number, ry: number, isColor = true) {
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(rx, ry)
  tex.anisotropy = 8
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace
  tex.needsUpdate = true
  return tex
}

/**
 * Loads REAL cropped PBR diffuse + Sobel normal maps extracted directly
 * from Holz Concept's 1600x1200 showroom product photographs.
 */
function useRealPhotoMaterials() {
  const loaded = useTexture({
    creamMap: '/textures/real-cream-boucle-map.jpg',
    creamNormal: '/textures/real-cream-boucle-normal.jpg',
    greyMap: '/textures/real-grey-nubuck-map.jpg',
    greyNormal: '/textures/real-grey-nubuck-normal.jpg',
    espressoMap: '/textures/real-espresso-leather-map.jpg',
    espressoNormal: '/textures/real-espresso-leather-normal.jpg',
    cognacMap: '/textures/real-cognac-leather-map.jpg',
    cognacNormal: '/textures/real-cognac-leather-normal.jpg',
    walnutMap: '/textures/real-walnut-wood-map.jpg',
    walnutNormal: '/textures/real-walnut-wood-normal.jpg',
    travertineMap: '/textures/real-travertine-map.jpg',
    travertineNormal: '/textures/real-travertine-normal.jpg',
  })

  return useMemo(() => {
    configureTexture(loaded.creamMap, 3, 3, true)
    configureTexture(loaded.creamNormal, 3, 3, false)
    configureTexture(loaded.greyMap, 3, 3, true)
    configureTexture(loaded.greyNormal, 3, 3, false)
    configureTexture(loaded.espressoMap, 2, 2, true)
    configureTexture(loaded.espressoNormal, 2, 2, false)
    configureTexture(loaded.cognacMap, 2.5, 2.5, true)
    configureTexture(loaded.cognacNormal, 2.5, 2.5, false)
    configureTexture(loaded.walnutMap, 2, 1.5, true)
    configureTexture(loaded.walnutNormal, 2, 1.5, false)
    configureTexture(loaded.travertineMap, 2, 1.4, true)
    configureTexture(loaded.travertineNormal, 2, 1.4, false)
    return loaded
  }, [loaded])
}

/**
 * High-polygon organically sculpted upholstery cushion geometry:
 * - Soft superellipsoid corner rounding (no rigid CAD edges)
 * - Natural crown loft / pillowing in the center
 * - Real concave stitched button-tuft dimples sculpted directly into the mesh vertices
 */
function createSculptedCushionGeometry(
  w: number,
  h: number,
  d: number,
  options?: {
    crown?: number
    bulge?: number
    tufts?: [number, number][]
    tuftDepth?: number
  }
) {
  const geo = new THREE.BoxGeometry(w, h, d, 24, 10, 24)
  const pos = geo.attributes.position
  const hw = w / 2
  const hh = h / 2
  const hd = d / 2
  const crown = options?.crown ?? 0.028
  const bulge = options?.bulge ?? 0.022
  const tufts = options?.tufts ?? []
  const tuftDepth = options?.tuftDepth ?? 0.022

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i)
    let y = pos.getY(i)
    let z = pos.getZ(i)

    const nx = x / hw // -1..1
    const ny = y / hh // -1..1
    const nz = z / hd // -1..1

    // Soft superellipsoid edge beveling
    const ax = Math.abs(nx)
    const ay = Math.abs(ny)
    const az = Math.abs(nz)
    const cornerBlend = Math.pow(ax, 6) + Math.pow(ay, 6) + Math.pow(az, 6)
    if (cornerBlend > 1) {
      const shrink = Math.pow(cornerBlend, -1 / 12)
      x *= 0.86 + 0.14 * shrink
      y *= 0.84 + 0.16 * shrink
      z *= 0.86 + 0.14 * shrink
    }

    // Natural center crown puffiness on top & bottom
    const radial = Math.cos(nx * Math.PI * 0.5) * Math.cos(nz * Math.PI * 0.5)
    if (ny > 0) {
      y += radial * crown * ny
    } else {
      y += radial * (crown * 0.35) * ny
    }

    // Soft side pillowing
    const sideMask = Math.cos(ny * Math.PI * 0.5)
    x += Math.sign(nx) * sideMask * Math.cos(nz * Math.PI * 0.5) * bulge * Math.pow(ax, 2)
    z += Math.sign(nz) * sideMask * Math.cos(nx * Math.PI * 0.5) * bulge * Math.pow(az, 2)

    // Real sculpted concave button-tuft dimples on the top cushion face
    if (ny > 0.25 && tufts.length > 0) {
      for (const [tx, tz] of tufts) {
        const dx = x - tx
        const dz = z - tz
        const dist2 = dx * dx + dz * dz
        const dimple = Math.exp(-dist2 / 0.0085) * tuftDepth * ny
        y -= dimple
      }
    }

    pos.setXYZ(i, x, y, z)
  }

  geo.computeVertexNormals()
  return geo
}

/**
 * High-polygon organically pinched & puffed throw pillow geometry
 */
function createThrowPillowGeometry(w: number, h: number, d: number) {
  const geo = new THREE.BoxGeometry(w, h, d, 20, 20, 8)
  const pos = geo.attributes.position
  const hw = w / 2
  const hh = h / 2
  const hd = d / 2

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i)
    let y = pos.getY(i)
    let z = pos.getZ(i)

    const nx = x / hw
    const ny = y / hh
    const nz = z / hd

    // Pinched sewn perimeter edges, plush center loft
    const centerLoft = Math.cos(nx * Math.PI * 0.5) * Math.cos(ny * Math.PI * 0.5)
    const seamPinch = 0.22 + 0.78 * Math.pow(Math.max(0, centerLoft), 0.55)
    z *= seamPinch

    // Slight natural corner flare & subtle crease
    const edge = Math.max(Math.abs(nx), Math.abs(ny))
    const cornerFlare = 1 + 0.04 * Math.pow(Math.abs(nx * ny), 2)
    x *= cornerFlare
    y *= cornerFlare
    // Subtle natural fabric slouch ripple
    z += Math.sin(nx * 5.2 + ny * 3.1) * 0.004 * (1 - edge) * Math.sign(nz || 1)

    pos.setXYZ(i, x, y, z)
  }

  geo.computeVertexNormals()
  return geo
}

/** Rounded architectural tabletop ExtrudeGeometry */
function createRoundedSlabGeometry(w: number, d: number, h: number, r: number, bevel = 0.015) {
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
    bevelSegments: 4,
    curveSegments: 20,
  })
  geo.rotateX(-Math.PI / 2)
  geo.center()
  return geo
}

function createOvalTableGeometry(w: number, d: number, h: number) {
  const shape = new THREE.Shape()
  shape.absellipse(0, 0, w / 2, d / 2, 0, Math.PI * 2, false, 0)
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: h,
    bevelEnabled: true,
    bevelThickness: 0.016,
    bevelSize: 0.016,
    bevelSegments: 4,
    curveSegments: 56,
  })
  geo.rotateX(-Math.PI / 2)
  geo.center()
  return geo
}

/** Thick upholstered curved C-shell backrest for Aurelia barrel dining chairs */
function createBarrelShellGeometry(outerR: number, innerR: number, height: number, arc: number) {
  const shape = new THREE.Shape()
  const start = -arc / 2
  const end = arc / 2
  shape.absarc(0, 0, outerR, start, end, false)
  shape.absarc(0, 0, innerR, end, start, true)
  shape.closePath()

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: 0.022,
    bevelSize: 0.016,
    bevelSegments: 4,
    curveSegments: 32,
  })
  geo.rotateX(-Math.PI / 2)
  geo.translate(0, -height / 2, 0)
  return geo
}

function createLathe(points: [number, number][]) {
  return new THREE.LatheGeometry(
    points.map(([r, y]) => new THREE.Vector2(r, y)),
    32
  )
}

/**
 * 01 — SIENA MASİF CEVİZ & KREM OTURMA GRUBU (High-Poly Sculpted + Real Photo Textures)
 */
export function SienaSofaSculpted({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  accentColor,
  woodColor = '#B89578',
}: SculptedModelProps) {
  const t = useRealPhotoMaterials()

  const geos = useMemo(() => {
    const tufts: [number, number][] = [
      [-0.17, -0.15],
      [0.17, -0.15],
      [-0.17, 0.15],
      [0.17, 0.15],
    ]
    return {
      plinth: createRoundedSlabGeometry(2.74, 1.03, 0.095, 0.03, 0.008),
      baseDeck: createSculptedCushionGeometry(2.68, 0.17, 0.98, { crown: 0.006, bulge: 0.008 }),
      arm: createSculptedCushionGeometry(0.24, 0.56, 0.98, { crown: 0.016, bulge: 0.012 }),
      back: createSculptedCushionGeometry(2.68, 0.57, 0.24, { crown: 0.014, bulge: 0.01 }),
      seat: createSculptedCushionGeometry(0.79, 0.19, 0.79, {
        crown: 0.03,
        bulge: 0.02,
        tufts,
        tuftDepth: 0.026,
      }),
      bigPillow: createThrowPillowGeometry(0.5, 0.45, 0.17),
      smallPillow: createThrowPillowGeometry(0.4, 0.37, 0.15),
      leatherLumbar: createThrowPillowGeometry(0.58, 0.33, 0.17),
    }
  }, [])

  const tintColor = accentColor ?? '#FFFFFF'

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Brushed Dark Gunmetal Sled Blade Feet */}
      {[
        [-1.12, 0.055, 0.37],
        [1.12, 0.055, 0.37],
        [-1.12, 0.055, -0.37],
        [1.12, 0.055, -0.37],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} castShadow receiveShadow>
          <boxGeometry args={[0.035, 0.11, 0.18]} />
          <meshStandardMaterial color="#252422" metalness={0.85} roughness={0.26} />
        </mesh>
      ))}

      {/* Real Walnut-Photo-Textured Solid Plinth Frame */}
      <mesh geometry={geos.plinth} position={[0, 0.155, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial
          map={t.walnutMap}
          normalMap={t.walnutNormal}
          normalScale={new THREE.Vector2(0.45, 0.45)}
          color={woodColor}
          roughness={0.4}
          clearcoat={0.18}
          clearcoatRoughness={0.35}
        />
      </mesh>

      {/* Lower Upholstered Deck */}
      <mesh geometry={geos.baseDeck} position={[0, 0.28, 0]} castShadow receiveShadow>
        <meshStandardMaterial
          map={t.creamMap}
          normalMap={t.creamNormal}
          normalScale={new THREE.Vector2(0.7, 0.7)}
          color={tintColor}
          roughness={0.9}
        />
      </mesh>

      {/* Left & Right Sculpted Armrests */}
      {[-1.23, 1.23].map((x, idx) => (
        <mesh key={idx} geometry={geos.arm} position={[x, 0.49, 0]} castShadow receiveShadow>
          <meshStandardMaterial
            map={t.creamMap}
            normalMap={t.creamNormal}
            normalScale={new THREE.Vector2(0.75, 0.75)}
            color={tintColor}
            roughness={0.9}
          />
        </mesh>
      ))}

      {/* Structured Backrest */}
      <mesh geometry={geos.back} position={[0, 0.5, -0.37]} castShadow receiveShadow>
        <meshStandardMaterial
          map={t.creamMap}
          normalMap={t.creamNormal}
          normalScale={new THREE.Vector2(0.75, 0.75)}
          color={tintColor}
          roughness={0.9}
        />
      </mesh>

      {/* 3 Deep Sculpted Tufted Seat Cushions */}
      {[-0.8, 0, 0.8].map((cx, i) => (
        <mesh key={i} geometry={geos.seat} position={[cx, 0.435, 0.08]} castShadow receiveShadow>
          <meshStandardMaterial
            map={t.creamMap}
            normalMap={t.creamNormal}
            normalScale={new THREE.Vector2(0.85, 0.85)}
            color={tintColor}
            roughness={0.92}
          />
        </mesh>
      ))}

      {/* 4 Plush Organic Bouclé Throw Pillows */}
      <mesh geometry={geos.bigPillow} position={[-0.94, 0.67, -0.14]} rotation={[-0.22, 0.34, 0.05]} castShadow receiveShadow>
        <meshStandardMaterial map={t.creamMap} normalMap={t.creamNormal} normalScale={new THREE.Vector2(0.9, 0.9)} color={tintColor} roughness={0.92} />
      </mesh>
      <mesh geometry={geos.smallPillow} position={[-0.65, 0.64, -0.06]} rotation={[-0.26, 0.16, -0.05]} castShadow receiveShadow>
        <meshStandardMaterial map={t.creamMap} normalMap={t.creamNormal} normalScale={new THREE.Vector2(0.9, 0.9)} color={tintColor} roughness={0.92} />
      </mesh>
      <mesh geometry={geos.bigPillow} position={[0.94, 0.67, -0.14]} rotation={[-0.22, -0.34, -0.05]} castShadow receiveShadow>
        <meshStandardMaterial map={t.creamMap} normalMap={t.creamNormal} normalScale={new THREE.Vector2(0.9, 0.9)} color={tintColor} roughness={0.92} />
      </mesh>
      <mesh geometry={geos.smallPillow} position={[0.65, 0.64, -0.06]} rotation={[-0.26, -0.16, 0.05]} castShadow receiveShadow>
        <meshStandardMaterial map={t.creamMap} normalMap={t.creamNormal} normalScale={new THREE.Vector2(0.9, 0.9)} color={tintColor} roughness={0.92} />
      </mesh>

      {/* Authentic Glossy Espresso Leather Lumbar Pillow (Real Photo Texture!) */}
      <mesh geometry={geos.leatherLumbar} position={[0, 0.63, -0.16]} rotation={[-0.22, 0, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial
          map={t.espressoMap}
          normalMap={t.espressoNormal}
          normalScale={new THREE.Vector2(0.5, 0.5)}
          roughness={0.28}
          clearcoat={0.45}
          clearcoatRoughness={0.24}
        />
      </mesh>
    </group>
  )
}

/**
 * 02 — VEGA ANTRASİT MODÜLER KOLTUK (Real Cropped Grey Nubuck Photo Texture)
 */
export function VegaSofaSculpted(props: SculptedModelProps) {
  return (
    <SienaSofaSculpted
      {...props}
      accentColor={props.accentColor ?? '#6E7177'}
      woodColor={props.woodColor ?? '#C79B74'}
    />
  )
}

/**
 * 03 — NERO ÇİFT KATLI MASİF CEVİZ ORTA SEHPA
 */
export function NeroCoffeeTableSculpted({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  woodColor = '#C4A080',
}: SculptedModelProps) {
  const t = useRealPhotoMaterials()

  const geos = useMemo(() => ({
    bigRim: createRoundedSlabGeometry(1.42, 1.38, 0.08, 0.22, 0.016),
    bigTop: createRoundedSlabGeometry(1.34, 1.3, 0.028, 0.19, 0.008),
    smallRim: createRoundedSlabGeometry(0.92, 0.62, 0.072, 0.16, 0.014),
    smallTop: createRoundedSlabGeometry(0.85, 0.55, 0.026, 0.14, 0.008),
    thirdRim: createRoundedSlabGeometry(0.56, 0.56, 0.062, 0.12, 0.012),
    thirdTop: createRoundedSlabGeometry(0.5, 0.5, 0.024, 0.1, 0.007),
    candle: createLathe([
      [0.055, 0],
      [0.048, 0.025],
      [0.02, 0.075],
      [0.036, 0.14],
      [0.016, 0.22],
      [0.042, 0.3],
      [0.048, 0.34],
      [0.03, 0.34],
    ]),
    bust: createLathe([
      [0.08, 0],
      [0.055, 0.04],
      [0.04, 0.1],
      [0.115, 0.22],
      [0.095, 0.33],
      [0.052, 0.39],
      [0.088, 0.48],
      [0.065, 0.55],
      [0.012, 0.57],
    ]),
  }), [])

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Large Lower Rounded-Square Walnut Table */}
      <group position={[0.2, 0, 0.14]}>
        <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.76, 0.24, 0.76]} />
          <meshStandardMaterial color="#27272A" roughness={0.62} />
        </mesh>
        <mesh geometry={geos.bigRim} position={[0, 0.26, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#313135" roughness={0.52} />
        </mesh>
        <mesh geometry={geos.bigTop} position={[0, 0.295, 0]} castShadow receiveShadow>
          <meshPhysicalMaterial
            map={t.walnutMap}
            normalMap={t.walnutNormal}
            normalScale={new THREE.Vector2(0.5, 0.5)}
            color={woodColor}
            roughness={0.36}
            clearcoat={0.22}
          />
        </mesh>
        {/* Central Dark Leather Pad */}
        <mesh position={[0.04, 0.315, -0.02]} receiveShadow>
          <boxGeometry args={[0.62, 0.012, 0.58]} />
          <meshStandardMaterial color="#242322" roughness={0.55} />
        </mesh>
        {/* Sculpted Glossy Obsidian Bust */}
        <mesh geometry={geos.bust} position={[0.06, 0.322, -0.06]} castShadow>
          <meshPhysicalMaterial color="#121215" roughness={0.12} metalness={0.25} clearcoat={0.95} />
        </mesh>
        {/* Editorial Magazines */}
        <mesh position={[-0.22, 0.324, 0.37]} rotation={[0, 0.18, 0]} castShadow>
          <boxGeometry args={[0.24, 0.014, 0.32]} />
          <meshStandardMaterial color="#EAE4DA" roughness={0.38} />
        </mesh>
        <mesh position={[0.06, 0.324, 0.35]} rotation={[0, -0.14, 0]} castShadow>
          <boxGeometry args={[0.24, 0.014, 0.32]} />
          <meshStandardMaterial color="#C89E74" roughness={0.42} />
        </mesh>
      </group>

      {/* Stepped Overlapping Upper Table */}
      <group position={[-0.56, 0, -0.12]}>
        <mesh position={[0, 0.165, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.5, 0.33, 0.36]} />
          <meshStandardMaterial color="#232326" roughness={0.62} />
        </mesh>
        <mesh geometry={geos.smallRim} position={[0, 0.35, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#313135" roughness={0.52} />
        </mesh>
        <mesh geometry={geos.smallTop} position={[0, 0.382, 0]} castShadow receiveShadow>
          <meshPhysicalMaterial
            map={t.walnutMap}
            normalMap={t.walnutNormal}
            normalScale={new THREE.Vector2(0.5, 0.5)}
            color={woodColor}
            roughness={0.36}
            clearcoat={0.22}
          />
        </mesh>
        {/* Antique Brass Candlesticks */}
        <mesh geometry={geos.candle} position={[0.18, 0.398, -0.1]} castShadow>
          <meshStandardMaterial color="#B99153" metalness={0.86} roughness={0.26} />
        </mesh>
        <mesh geometry={geos.candle} position={[0.04, 0.398, -0.16]} scale={0.78} castShadow>
          <meshStandardMaterial color="#A07B46" metalness={0.84} roughness={0.3} />
        </mesh>
      </group>

      {/* Third Accent Walnut Table */}
      <group position={[0.45, 0, -0.78]}>
        <mesh position={[0, 0.17, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.28, 0.34, 0.28]} />
          <meshStandardMaterial color="#272729" roughness={0.6} />
        </mesh>
        <mesh geometry={geos.thirdRim} position={[0, 0.36, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#313135" roughness={0.52} />
        </mesh>
        <mesh geometry={geos.thirdTop} position={[0, 0.39, 0]} castShadow receiveShadow>
          <meshPhysicalMaterial
            map={t.walnutMap}
            normalMap={t.walnutNormal}
            normalScale={new THREE.Vector2(0.5, 0.5)}
            color={woodColor}
            roughness={0.36}
            clearcoat={0.22}
          />
        </mesh>
      </group>
    </group>
  )
}

/**
 * 04 — PRİSMA PİRİNÇ SARKIT AYDINLATMA
 */
export function PrismaChandelierSculpted({
  position = [0, 1.65, 0],
  scale = 1,
  accentColor = '#D4AF6A',
}: SculptedModelProps) {
  const pendants = [
    { pos: [-0.26, -0.95, 0.08] as [number, number, number], s: 0.24, cable: 0.78 },
    { pos: [0.06, -1.28, -0.18] as [number, number, number], s: 0.22, cable: 1.1 },
    { pos: [0.24, -1.52, 0.16] as [number, number, number], s: 0.28, cable: 1.34 },
    { pos: [-0.05, -1.9, 0.04] as [number, number, number], s: 0.23, cable: 1.72 },
  ]

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, -0.03, 0]}>
        <cylinderGeometry args={[0.38, 0.38, 0.05, 36]} />
        <meshStandardMaterial color="#222120" metalness={0.65} roughness={0.38} />
      </mesh>
      {pendants.map((p, idx) => (
        <group key={idx}>
          <mesh position={[p.pos[0], -p.cable / 2, p.pos[2]]}>
            <cylinderGeometry args={[0.004, 0.004, p.cable, 8]} />
            <meshStandardMaterial color={accentColor} metalness={0.92} roughness={0.2} />
          </mesh>
          <group position={p.pos}>
            <mesh scale={[p.s, p.s * 1.9, p.s]} castShadow>
              <octahedronGeometry args={[1, 0]} />
              <meshPhysicalMaterial
                color={accentColor}
                metalness={0.88}
                roughness={0.25}
                transparent
                opacity={0.44}
                side={THREE.DoubleSide}
              />
            </mesh>
            <mesh scale={[p.s * 1.01, p.s * 1.91, p.s * 1.01]}>
              <octahedronGeometry args={[1, 1]} />
              <meshStandardMaterial color={accentColor} metalness={0.92} roughness={0.18} wireframe />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.048, 16, 16]} />
              <meshStandardMaterial color="#FFF4D6" emissive="#FFB95A" emissiveIntensity={4.5} />
            </mesh>
          </group>
        </group>
      ))}
      <pointLight position={[0, -1.5, 0]} color="#FFD69C" intensity={10} distance={8} decay={2} />
    </group>
  )
}

/**
 * 05 — MİLANO KONYAK DERİ SALON TAKIMI (Real Cognac Leather + Sculpted Bouclé Cushions)
 */
export function MilanoSofaSculpted({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  accentColor,
}: SculptedModelProps) {
  const t = useRealPhotoMaterials()

  const geos = useMemo(() => ({
    base: createSculptedCushionGeometry(2.52, 0.16, 0.96, { crown: 0.01, bulge: 0.015 }),
    backShell: createSculptedCushionGeometry(2.52, 0.56, 0.17, { crown: 0.018, bulge: 0.018 }),
    armShell: createSculptedCushionGeometry(0.21, 0.45, 0.92, { crown: 0.025, bulge: 0.024 }),
    seat: createSculptedCushionGeometry(0.71, 0.18, 0.78, { crown: 0.028, bulge: 0.018 }),
    backCushion: createThrowPillowGeometry(0.68, 0.42, 0.2),
    accentPillow: createThrowPillowGeometry(0.44, 0.29, 0.14),
  }), [])

  const leatherTint = accentColor ?? '#D6996A'

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Tapered Champagne-Brass Conical Legs */}
      {[
        [-1.08, 0.09, 0.36],
        [1.08, 0.09, 0.36],
        [-1.08, 0.09, -0.36],
        [1.08, 0.09, -0.36],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <cylinderGeometry args={[0.022, 0.011, 0.18, 16]} />
          <meshStandardMaterial color="#CCA56B" metalness={0.88} roughness={0.22} />
        </mesh>
      ))}

      {/* Sculpted Cognac Leather Outer Frame */}
      <mesh geometry={geos.base} position={[0, 0.25, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial
          map={t.cognacMap}
          normalMap={t.cognacNormal}
          normalScale={new THREE.Vector2(0.55, 0.55)}
          color={leatherTint}
          roughness={0.34}
          clearcoat={0.28}
        />
      </mesh>
      <mesh geometry={geos.backShell} position={[0, 0.52, -0.4]} castShadow receiveShadow>
        <meshPhysicalMaterial
          map={t.cognacMap}
          normalMap={t.cognacNormal}
          normalScale={new THREE.Vector2(0.55, 0.55)}
          color={leatherTint}
          roughness={0.34}
          clearcoat={0.28}
        />
      </mesh>
      {[-1.16, 1.16].map((x, idx) => (
        <mesh key={idx} geometry={geos.armShell} position={[x, 0.46, 0]} castShadow receiveShadow>
          <meshPhysicalMaterial
            map={t.cognacMap}
            normalMap={t.cognacNormal}
            normalScale={new THREE.Vector2(0.55, 0.55)}
            color={leatherTint}
            roughness={0.32}
            clearcoat={0.3}
          />
        </mesh>
      ))}

      {/* Oatmeal Sculpted Bouclé Cushions */}
      {[-0.72, 0, 0.72].map((cx, i) => (
        <group key={i}>
          <mesh geometry={geos.seat} position={[cx, 0.41, 0.06]} castShadow receiveShadow>
            <meshStandardMaterial map={t.creamMap} normalMap={t.creamNormal} normalScale={new THREE.Vector2(0.85, 0.85)} color="#EAE3D8" roughness={0.92} />
          </mesh>
          <mesh geometry={geos.backCushion} position={[cx, 0.67, -0.21]} rotation={[-0.18, 0, 0]} castShadow receiveShadow>
            <meshStandardMaterial map={t.creamMap} normalMap={t.creamNormal} normalScale={new THREE.Vector2(0.85, 0.85)} color="#EDE6DC" roughness={0.92} />
          </mesh>
        </group>
      ))}

      {/* Terracotta Accent Lumbar Pillow */}
      <mesh geometry={geos.accentPillow} position={[0.14, 0.59, -0.08]} rotation={[-0.24, -0.14, 0.04]} castShadow>
        <meshStandardMaterial map={t.creamMap} normalMap={t.creamNormal} normalScale={new THREE.Vector2(0.7, 0.7)} color="#A85234" roughness={0.86} />
      </mesh>
    </group>
  )
}

/**
 * 06 — AURELİA HEYKELSİ OVAL YEMEK ODASI TAKIMI (Thick Curved Upholstered Barrel Chairs)
 */
export function AureliaDiningSculpted({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  accentColor = '#EFEAE2',
}: SculptedModelProps) {
  const t = useRealPhotoMaterials()

  const geos = useMemo(() => ({
    tableTop: createOvalTableGeometry(2.25, 1.08, 0.055),
    barrelShell: createBarrelShellGeometry(0.295, 0.235, 0.34, Math.PI * 1.32),
    seatPad: createSculptedCushionGeometry(0.46, 0.09, 0.46, { crown: 0.018, bulge: 0.015 }),
    vase: createLathe([
      [0.05, 0],
      [0.095, 0.11],
      [0.085, 0.24],
      [0.042, 0.34],
      [0.055, 0.37],
    ]),
  }), [])

  const chairs = [
    { pos: [-0.54, 0, 0.72] as [number, number, number], rotY: Math.PI, isLeather: false },
    { pos: [0.54, 0, 0.72] as [number, number, number], rotY: Math.PI, isLeather: false },
    { pos: [-0.54, 0, -0.72] as [number, number, number], rotY: 0, isLeather: false },
    { pos: [0.54, 0, -0.72] as [number, number, number], rotY: 0, isLeather: false },
    { pos: [-1.28, 0, 0] as [number, number, number], rotY: Math.PI / 2, isLeather: true },
    { pos: [1.28, 0, 0] as [number, number, number], rotY: -Math.PI / 2, isLeather: true },
  ]

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Twin Sculptural Fluted Pedestal Columns */}
      {[-0.56, 0.56].map((x, idx) => (
        <mesh key={idx} position={[x, 0.37, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.18, 0.215, 0.74, 32]} />
          <meshStandardMaterial color="#36373A" roughness={0.6} />
        </mesh>
      ))}

      {/* Oval Matte Espresso Tabletop */}
      <mesh geometry={geos.tableTop} position={[0, 0.76, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial color="#2A2725" roughness={0.32} clearcoat={0.24} clearcoatRoughness={0.34} />
      </mesh>

      {/* Amber Glass Vases */}
      <mesh geometry={geos.vase} position={[0.18, 0.79, 0.04]} castShadow>
        <meshPhysicalMaterial color="#DAA84E" roughness={0.18} transmission={0.38} thickness={0.15} />
      </mesh>
      <mesh geometry={geos.vase} position={[-0.06, 0.79, -0.08]} scale={0.72} castShadow>
        <meshPhysicalMaterial color="#E6BA5E" roughness={0.2} transmission={0.32} thickness={0.12} />
      </mesh>

      {/* 6 Sculptural Thick-Walled Barrel Pedestal Chairs */}
      {chairs.map((c, idx) => (
        <group key={idx} position={c.pos} rotation={[0, c.rotY, 0]}>
          <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.165, 0.225, 0.44, 28]} />
            {c.isLeather ? (
              <meshPhysicalMaterial map={t.cognacMap} normalMap={t.cognacNormal} roughness={0.36} clearcoat={0.22} />
            ) : (
              <meshStandardMaterial map={t.creamMap} normalMap={t.creamNormal} color={accentColor} roughness={0.9} />
            )}
          </mesh>
          <mesh geometry={geos.seatPad} position={[0, 0.46, 0.02]} castShadow receiveShadow>
            {c.isLeather ? (
              <meshPhysicalMaterial map={t.cognacMap} normalMap={t.cognacNormal} roughness={0.36} clearcoat={0.22} />
            ) : (
              <meshStandardMaterial map={t.creamMap} normalMap={t.creamNormal} color={accentColor} roughness={0.92} />
            )}
          </mesh>
          <mesh geometry={geos.barrelShell} position={[0, 0.65, 0]} rotation={[0, Math.PI, 0]} castShadow receiveShadow>
            {c.isLeather ? (
              <meshPhysicalMaterial map={t.cognacMap} normalMap={t.cognacNormal} roughness={0.36} clearcoat={0.22} />
            ) : (
              <meshStandardMaterial map={t.creamMap} normalMap={t.creamNormal} color={accentColor} roughness={0.9} />
            )}
          </mesh>
        </group>
      ))}
    </group>
  )
}

/**
 * 07 — FORMA MİMARİ TV & DUVAR SİSTEMİ
 */
export function FormaTVWallSculpted({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  accentColor = '#7F807A',
}: SculptedModelProps) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh position={[0, 1.32, -0.18]} receiveShadow>
        <boxGeometry args={[4.4, 2.64, 0.08]} />
        <meshStandardMaterial color={accentColor} roughness={0.7} />
      </mesh>
      {Array.from({ length: 28 }).map((_, i) => (
        <mesh key={i} position={[-2.05 + i * 0.152, 2.34, -0.12]}>
          <boxGeometry args={[0.04, 0.44, 0.03]} />
          <meshStandardMaterial color="#6D6E68" roughness={0.75} />
        </mesh>
      ))}
      <mesh position={[0, 0.24, 0.04]} castShadow receiveShadow>
        <boxGeometry args={[2.1, 0.34, 0.44]} />
        <meshStandardMaterial color="#8A8B84" roughness={0.48} />
      </mesh>
      <mesh position={[0, 1.28, -0.09]} castShadow>
        <boxGeometry args={[1.64, 0.94, 0.035]} />
        <meshPhysicalMaterial color="#0A0A0C" roughness={0.08} metalness={0.2} clearcoat={0.9} />
      </mesh>
      {/* Left Open Display Column */}
      <group position={[-1.6, 1.15, 0.02]}>
        <mesh position={[-0.5, 0, 0]} castShadow><boxGeometry args={[0.05, 2.2, 0.38]} /><meshStandardMaterial color="#4D4A45" roughness={0.55} /></mesh>
        <mesh position={[0.45, 0, 0]} castShadow><boxGeometry args={[0.05, 2.2, 0.38]} /><meshStandardMaterial color="#4D4A45" roughness={0.55} /></mesh>
        {[-0.8, -0.22, 0.36, 0.94].map((sy, idx) => (
          <group key={idx} position={[0, sy, 0]}>
            <mesh castShadow><boxGeometry args={[0.96, 0.04, 0.36]} /><meshStandardMaterial color={accentColor} roughness={0.55} /></mesh>
            <mesh position={[0, -0.025, -0.1]}>
              <boxGeometry args={[0.82, 0.012, 0.015]} />
              <meshStandardMaterial color="#FFE0AE" emissive="#FFBA63" emissiveIntensity={3.2} />
            </mesh>
          </group>
        ))}
        <mesh position={[-0.12, 0.56, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.075, 0.34, 18]} />
          <meshStandardMaterial color="#C89E54" metalness={0.88} roughness={0.22} />
        </mesh>
      </group>
      {/* Right Vitrine Column */}
      <group position={[1.6, 1.15, 0.02]}>
        <mesh position={[-0.48, 0, 0]} castShadow><boxGeometry args={[0.05, 2.2, 0.38]} /><meshStandardMaterial color="#4D4A45" roughness={0.55} /></mesh>
        <mesh position={[0.52, 0, 0]} castShadow><boxGeometry args={[0.05, 2.2, 0.38]} /><meshStandardMaterial color="#4D4A45" roughness={0.55} /></mesh>
        <mesh position={[0.08, -0.25, 0.19]} castShadow>
          <boxGeometry args={[0.84, 1.55, 0.025]} />
          <meshPhysicalMaterial color="#2D241C" roughness={0.1} metalness={0.25} transmission={0.48} thickness={0.05} />
        </mesh>
        <mesh position={[-0.28, -0.12, 0.22]}>
          <cylinderGeometry args={[0.01, 0.01, 0.32, 12]} />
          <meshStandardMaterial color="#CFA664" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0.02, 0.65, 0]} castShadow><boxGeometry args={[1.0, 0.04, 0.36]} /><meshStandardMaterial color={accentColor} roughness={0.55} /></mesh>
      </group>
    </group>
  )
}

/**
 * 08 — VETRO FÜME CAM & PİETRA DOĞAL TRAVERTEN SET (Real Travertine + Cognac Leather Photo Textures)
 */
export function VetroPietraSculpted({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  accentColor = '#D6996A',
}: SculptedModelProps) {
  const t = useRealPhotoMaterials()

  const geos = useMemo(() => ({
    glassTop: createRoundedSlabGeometry(0.72, 0.4, 0.014, 0.05, 0.004),
    emeraldVase: createLathe([
      [0.055, 0],
      [0.12, 0.09],
      [0.11, 0.18],
      [0.042, 0.24],
      [0.05, 0.27],
    ]),
  }), [])

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Vetro Smoked Glass & Cognac Leather Sling Side Table */}
      <group position={[-0.36, 0, 0]}>
        {[
          [-0.31, 0.28, -0.16],
          [0.31, 0.28, -0.16],
          [-0.31, 0.28, 0.16],
          [0.31, 0.28, 0.16],
        ].map(([x, y, z], i) => (
          <mesh key={i} position={[x, y, z]} castShadow>
            <cylinderGeometry args={[0.012, 0.012, 0.56, 12]} />
            <meshStandardMaterial color="#18181A" metalness={0.78} roughness={0.32} />
          </mesh>
        ))}
        {[-0.16, 0.16].map((z, idx) => (
          <mesh key={idx} position={[0, 0.02, z]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.012, 0.012, 0.62, 12]} />
            <meshStandardMaterial color="#18181A" metalness={0.78} roughness={0.32} />
          </mesh>
        ))}
        <mesh geometry={geos.glassTop} position={[0, 0.54, 0]} castShadow>
          <meshPhysicalMaterial color="#161A1E" roughness={0.06} metalness={0.12} transmission={0.62} ior={1.5} thickness={0.04} />
        </mesh>
        <mesh position={[0, 0.34, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.155, 0.155, 0.58, 22, 1, true, Math.PI * 0.15, Math.PI * 0.7]} />
          <meshPhysicalMaterial
            map={t.cognacMap}
            normalMap={t.cognacNormal}
            color={accentColor}
            roughness={0.34}
            clearcoat={0.24}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[-0.14, 0.67, 0.02]} castShadow>
          <cylinderGeometry args={[0.052, 0.058, 0.24, 24]} />
          <meshStandardMaterial color="#F2EFEA" roughness={0.35} />
        </mesh>
      </group>

      {/* Pietra Carved Natural Travertine Drum Side Tables (Real Cropped Travertine Texture!) */}
      <group position={[0.38, 0, 0.06]}>
        <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.26, 0.26, 0.48, 40]} />
          <meshStandardMaterial
            map={t.travertineMap}
            normalMap={t.travertineNormal}
            normalScale={new THREE.Vector2(0.85, 0.85)}
            roughness={0.82}
          />
        </mesh>
        {/* HOLZ CONCEPT Dark Espresso Catalog */}
        <mesh position={[0.02, 0.492, 0.03]} rotation={[0, -0.32, 0]} castShadow>
          <boxGeometry args={[0.26, 0.022, 0.32]} />
          <meshStandardMaterial color="#383432" roughness={0.55} />
        </mesh>
        {/* Glossy Emerald Ceramic Vase */}
        <mesh geometry={geos.emeraldVase} position={[-0.03, 0.504, -0.04]} castShadow>
          <meshPhysicalMaterial color="#0F4B36" roughness={0.1} clearcoat={0.95} />
        </mesh>
        <mesh position={[0.42, 0.19, 0.22]} castShadow receiveShadow>
          <cylinderGeometry args={[0.23, 0.23, 0.38, 40]} />
          <meshStandardMaterial
            map={t.travertineMap}
            normalMap={t.travertineNormal}
            normalScale={new THREE.Vector2(0.85, 0.85)}
            roughness={0.84}
          />
        </mesh>
      </group>
    </group>
  )
}
