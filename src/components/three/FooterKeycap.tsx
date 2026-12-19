import { useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { useCursor } from '@react-three/drei'
import { easing } from 'maath'
import { Keycap } from './Keycap'
import { useRoomEnv } from './env'
import { colourways } from '../../content'
import { reducedMotion } from '../../lib/motion'

/** Slowly spinning sign-off keycap; click (or hover) to spin it faster and swap colourway. */
function Spinner() {
  const g = useRef<THREE.Group>(null!)
  const speed = useRef(0.5)
  const [i, setI] = useState(0)
  const [hover, setHover] = useState(false)
  const env = useRoomEnv()
  useCursor(hover)
  useFrame((state, dt) => {
    const target = reducedMotion ? 0 : hover ? 2.4 : 0.5
    speed.current = THREE.MathUtils.damp(speed.current, target, 3, dt)
    g.current.rotation.y += dt * speed.current
    easing.damp(g.current.rotation, 'x', 0.5 + state.pointer.y * 0.25, 0.3, dt)
  })
  return (
    <group
      ref={g}
      scale={1.6}
      onPointerOver={() => setHover(true)}
      onPointerOut={() => setHover(false)}
      onClick={() => setI((n) => (n + 1) % colourways.length)}
    >
      <Keycap way={colourways[i]} legend="</>" legendSize={0.27} envMap={env} />
    </group>
  )
}

export default function FooterKeycap() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6], fov: 30 }}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.NeutralToneMapping }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 6]} intensity={1.4} />
      <Spinner />
    </Canvas>
  )
}
