import { useEffect, useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

export interface IvorySofaGLBProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
  /** Tint applied to 'Ivory | woven upholstery' & 'Ivory | welt and stitching' */
  upholsteryColor?: string
  /** Optional tint for the walnut plinth ('Walnut | base rail') */
  woodColor?: string
  /** Optional tint for the espresso leather lumbar pillow */
  leatherColor?: string
}

const GLB_URL = '/models/ivory-sofa.glb'

/**
 * Real Blender 4.3 sculpted 3D model (70,634 triangles, 44 named meshes, 7 PBR materials):
 * Grounded at y = 0 in meters (2.50m W x 1.00m D x 1.02m H).
 * Supports real-time non-destructive upholstery, welt, walnut, and leather swatch tinting.
 */
export function IvorySofaGLB({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  upholsteryColor = '#FFFFFF',
  woodColor,
  leatherColor,
}: IvorySofaGLBProps) {
  const { scene } = useGLTF(GLB_URL)

  // Deep-clone scene + materials per mount so multiple instances never share mutated materials
  const clonedScene = useMemo(() => {
    const clone = scene.clone(true)
    clone.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh
        mesh.castShadow = true
        mesh.receiveShadow = true
        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map((m) => m.clone())
        } else if (mesh.material) {
          mesh.material = mesh.material.clone()
        }
      }
    })
    return clone
  }, [scene])

  // Apply live swatch color tinting cleanly to the exact named Blender materials
  useEffect(() => {
    const fabricTint = new THREE.Color(upholsteryColor)
    const weltTint = fabricTint.clone().multiplyScalar(0.96)
    const woodTint = woodColor ? new THREE.Color(woodColor) : null
    const leatherTint = leatherColor ? new THREE.Color(leatherColor) : null

    clonedScene.traverse((obj) => {
      if (!(obj as THREE.Mesh).isMesh) return
      const mesh = obj as THREE.Mesh
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]

      for (const mat of mats) {
        if (!mat || !(mat instanceof THREE.MeshStandardMaterial)) continue

        mat.envMapIntensity = 1.15

        if (mat.name === 'Ivory | woven upholstery') {
          mat.color.copy(fabricTint)
          mat.roughness = 0.92
          mat.envMapIntensity = 0.75
          mat.needsUpdate = true
        } else if (mat.name === 'Ivory | welt and stitching') {
          mat.color.copy(weltTint)
          mat.roughness = 0.94
          mat.envMapIntensity = 0.72
          mat.needsUpdate = true
        } else if (mat.name === 'Walnut | base rail') {
          if (woodTint) {
            mat.color.copy(woodTint)
          } else {
            mat.color.set('#FFFFFF')
          }
          mat.roughness = 0.42
          mat.envMapIntensity = 0.85
          mat.needsUpdate = true
        } else if (
          mat.name === 'Espresso | leather accent cushion' ||
          mat.name === 'Espresso | leather welt'
        ) {
          if (leatherTint) {
            mat.color.copy(leatherTint)
          } else {
            mat.color.set('#FFFFFF')
          }
          mat.roughness = 0.36
          mat.metalness = 0.02
          mat.envMapIntensity = 0.55
          mat.needsUpdate = true
        } else if (mat.name === 'Dark bronze | blade feet') {
          mat.metalness = 0.85
          mat.roughness = 0.28
          mat.envMapIntensity = 1.1
          mat.needsUpdate = true
        }
      }
    })
  }, [clonedScene, upholsteryColor, woodColor, leatherColor])

  // Dispose cloned materials cleanly on unmount
  useEffect(() => {
    return () => {
      clonedScene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
          mats.forEach((m) => m?.dispose())
        }
      })
    }
  }, [clonedScene])

  return (
    <primitive
      object={clonedScene}
      position={position}
      rotation={rotation}
      scale={scale}
    />
  )
}

useGLTF.preload(GLB_URL)
