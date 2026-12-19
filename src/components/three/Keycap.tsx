import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import { easing } from 'maath'
import { createKeycapGeometry } from './keycapGeometry'

const FONT = '/fonts/jbm-700.woff'
export const cap = createKeycapGeometry()

export type Way = { body: string; legend: string; roughness: number; metalness: number }

/** Legend size that keeps longer words inside the keycap's top face. */
export const legendSizeFor = (legend: string) =>
  legend.length <= 2 ? 0.34 : legend.length === 3 ? 0.27 : legend.length === 4 ? 0.22 : 0.18

/** Shared keycap mesh + legend. Material values are damped toward `way`. */
export function Keycap({
  way,
  legend,
  legendSize,
  envMap,
  shape = cap,
}: {
  way: Way
  legend: string
  legendSize?: number
  envMap?: THREE.Texture | null
  shape?: { geometry: THREE.BufferGeometry; top: number }
}) {
  const mat = useRef<THREE.MeshPhysicalMaterial>(null!)
  const target = useMemo(() => new THREE.Color(), [])
  useFrame((_, dt) => {
    target.set(way.body)
    easing.dampC(mat.current.color, target, 0.18, dt)
    easing.damp(mat.current, 'roughness', way.roughness, 0.2, dt)
    easing.damp(mat.current, 'metalness', way.metalness, 0.2, dt)
  })
  return (
    <group>
      <mesh geometry={shape.geometry}>
        <meshPhysicalMaterial
          ref={mat}
          color={way.body}
          roughness={way.roughness}
          metalness={way.metalness}
          clearcoat={1}
          clearcoatRoughness={0.08}
          envMap={envMap ?? null}
          envMapIntensity={1.15}
        />
      </mesh>
      <Text
        font={FONT}
        fontSize={legendSize ?? legendSizeFor(legend)}
        position={[0, shape.top + 0.002, 0.03]}
        rotation={[-Math.PI / 2, 0, 0]}
        anchorX="center"
        anchorY="middle"
        letterSpacing={-0.04}
        color={way.legend}
      >
        {legend}
      </Text>
    </group>
  )
}
