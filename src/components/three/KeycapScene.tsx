import { useEffect, useRef, useState, type RefObject } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Float, Lightformer, useCursor } from '@react-three/drei'
import { easing } from 'maath'
import { Keycap } from './Keycap'
import { colourways } from '../../content'
import { heroState, reducedMotion } from '../../lib/motion'

function HeroKeycap({ index, onCycle }: { index: number; onCycle: () => void }) {
  const group = useRef<THREE.Group>(null!)
  const tilt = useRef<THREE.Group>(null!)
  const press = useRef<THREE.Group>(null!)
  const pressed = useRef(false)
  const [hovered, setHovered] = useState(false)
  const { viewport, size } = useThree()
  useCursor(hovered)

  const mobile = size.width < 900
  const scale = mobile ? 0.78 : 1.25

  useFrame((state, dt) => {
    const { intro, scroll } = heroState
    const p = reducedMotion ? { x: 0, y: 0 } : state.pointer
    const baseX = mobile ? viewport.width * 0.26 : viewport.width * 0.25
    const baseY = mobile ? viewport.height * 0.14 : -viewport.height * 0.08
    const y = baseY + (1 - intro) * viewport.height * 1.1 + scroll * viewport.height * 0.75
    easing.damp3(group.current.position, [baseX + p.x * 0.18 - scroll * 0.6, y + p.y * 0.12, 0], 0.2, dt)
    easing.dampE(
      tilt.current.rotation,
      [
        0.62 - p.y * 0.42 + scroll * 1.6,
        -0.55 + p.x * 0.75 + (1 - intro) * 2.6 + scroll * 2.2,
        0.16 - p.x * 0.12 - (1 - intro) * 0.6,
      ],
      0.28,
      dt,
    )
    easing.damp(press.current.position, 'y', pressed.current ? -0.14 : hovered ? -0.04 : 0, 0.05, dt)
    if (!reducedMotion) group.current.position.y += Math.sin(state.clock.elapsedTime * 1.3) * 0.0016
  })

  const release = () => {
    if (!pressed.current) return
    pressed.current = false
    onCycle()
  }

  return (
    <group ref={group} scale={scale}>
      <group ref={tilt}>
        <group
          ref={press}
          onPointerOver={(e) => (e.stopPropagation(), setHovered(true))}
          onPointerOut={() => {
            setHovered(false)
            pressed.current = false
          }}
          onPointerDown={(e) => (e.stopPropagation(), (pressed.current = true))}
          onPointerUp={release}
        >
          <Keycap way={colourways[index]} legend="</>" legendSize={0.27} />
        </group>
      </group>
    </group>
  )
}

const SATELLITES = [
  { legend: 'esc', way: colourways[1], x: -0.36, y: 0.02, s: 0.42, rot: [0.7, 0.5, -0.2], d: 0.9, desktopOnly: false },
  { legend: '{ }', way: colourways[2], x: 0.43, y: -0.2, s: 0.36, rot: [0.5, -0.8, 0.25], d: 1.1, desktopOnly: true },
  { legend: 'fn', way: colourways[1], x: -0.07, y: -0.31, s: 0.3, rot: [0.9, 0.3, 0.1], d: 1.3, desktopOnly: true },
] as const

function Satellite({ cfg, index }: { cfg: (typeof SATELLITES)[number]; index: number }) {
  const ref = useRef<THREE.Group>(null!)
  const { viewport } = useThree()
  useFrame((state, dt) => {
    const { intro, scroll } = heroState
    const p = reducedMotion ? { x: 0, y: 0 } : state.pointer
    const depth = 0.35 + index * 0.15
    const tx = cfg.x * viewport.width + p.x * depth * 0.4 + Math.sign(cfg.x || -1) * scroll * 2
    const ty = cfg.y * viewport.height + p.y * depth * 0.3 + (1 - intro) * -viewport.height + scroll * viewport.height * (0.4 + index * 0.25)
    easing.damp3(ref.current.position, [tx, ty, -0.5 - index * 0.4], 0.35 + index * 0.08, dt)
    ref.current.rotation.y += dt * 0.1 * (index % 2 ? -1 : 1)
  })
  return (
    <group ref={ref} scale={cfg.s}>
      <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={0.5} floatIntensity={0.6}>
        <group rotation={cfg.rot as unknown as [number, number, number]}>
          <Keycap way={cfg.way} legend={cfg.legend} legendSize={0.3} />
        </group>
      </Float>
    </group>
  )
}

function Studio() {
  return (
    <Environment resolution={256} frames={1}>
      <group rotation={[-Math.PI / 2, 0, 0]}>
        <Lightformer intensity={4} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={[10, 10, 1]} />
        {[2, 0, 2, 0, 2, 0, 2, 0].map((x, i) => (
          <Lightformer key={i} form="circle" intensity={3} rotation={[Math.PI / 2, 0, 0]} position={[x, 4, i * 4]} scale={[4, 1, 1]} />
        ))}
        <Lightformer intensity={2} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={[50, 2, 1]} />
        <Lightformer intensity={2} rotation-y={-Math.PI / 2} position={[10, 1, 0]} scale={[50, 2, 1]} />
        <Lightformer form="ring" color="#ff2a2a" intensity={6} scale={4} position={[-12, 4, 6]} onUpdate={(self) => self.lookAt(0, 0, 0)} />
      </group>
    </Environment>
  )
}

function Satellites() {
  const { size } = useThree()
  const mobile = size.width < 900
  return (
    <>
      {SATELLITES.map((cfg, i) => (mobile && cfg.desktopOnly ? null : <Satellite key={cfg.legend} cfg={cfg} index={i} />))}
    </>
  )
}

export default function KeycapScene({
  eventSource,
  index,
  onCycle,
}: {
  eventSource: RefObject<HTMLElement | null>
  index: number
  onCycle: () => void
}) {
  const [visible, setVisible] = useState(true)

  // Stop rendering when the hero is off-screen.
  useEffect(() => {
    const el = eventSource.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: '100px' })
    io.observe(el)
    return () => io.disconnect()
  }, [eventSource])

  return (
    <Canvas
      className="hero__canvas"
      eventSource={eventSource as RefObject<HTMLElement>}
      eventPrefix="client"
      frameloop={visible ? 'always' : 'never'}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 9], fov: 30 }}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.NeutralToneMapping, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 5, 6]} intensity={1.2} />
      <HeroKeycap index={index} onCycle={onCycle} />
      <Satellites />
      <Studio />
    </Canvas>
  )
}
