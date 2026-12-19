import { useMemo, useRef, useState, type RefObject } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { RoundedBox, useCursor } from '@react-three/drei'
import { Keycap, type Way } from './Keycap'
import { createKeycapGeometry } from './keycapGeometry'
import { useRoomEnv } from './env'
import { reducedMotion } from '../../lib/motion'

export type KbState = { assemble: number }
type KeyDef = { legend: string; way: Way }

const PITCH = 1.3
const SPACE_W = 5.2
const spaceShape = createKeycapGeometry(SPACE_W)
const SPACE_WAY: Way = { body: '#1B1B1C', legend: '#8D8A85', roughness: 0.6, metalness: 0 }

/** Key slots: staggered rows like a real board, plus a spacebar row. */
function useLayout(count: number, compact: boolean) {
  return useMemo(() => {
    const rows = compact ? [5, 5, 5, 5] : [7, 7, 6]
    const offsets = compact ? [0, 0, 0, 0] : [0, 0.3, 0.6]
    const slots: THREE.Vector3[] = []
    let k = 0
    rows.forEach((n, r) => {
      for (let c = 0; c < n && k < count; c++, k++) {
        const x = (c - (rows[0] - 1) / 2) * PITCH + offsets[r] - (compact ? 0 : 0.3)
        const z = (r - rows.length / 2) * PITCH
        slots.push(new THREE.Vector3(x, 0, z))
      }
    })
    const space = new THREE.Vector3(0, 0, (rows.length - rows.length / 2) * PITCH)
    const width = rows[0] * PITCH + (compact ? 0 : 0.6)
    const depth = (rows.length + 1) * PITCH
    const zMin = slots[0].z - PITCH / 2 - 0.25
    const zMax = space.z + PITCH / 2 + 0.5
    const box = new THREE.Box3(new THREE.Vector3(-width / 2 - 0.3, -0.8, zMin), new THREE.Vector3(width / 2 + 0.3, 0.45, zMax))
    return { slots, space, width, depth, box }
  }, [count, compact])
}

/** Deterministic "random" scatter so the assembly looks the same every visit. */
function scatter(i: number) {
  const r = (n: number) => {
    const x = Math.sin(i * 127.1 + n * 311.7) * 43758.5453
    return x - Math.floor(x)
  }
  return {
    pos: new THREE.Vector3((r(1) - 0.5) * 18, 3 + r(2) * 7, (r(3) - 0.5) * 10 - 2),
    rot: new THREE.Quaternion().setFromEuler(new THREE.Euler((r(4) - 0.5) * 6, (r(5) - 0.5) * 6, (r(6) - 0.5) * 6)),
    delay: r(7) * 0.45,
  }
}

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
const ID = new THREE.Quaternion()

function Key({
  index,
  def,
  slot,
  active,
  state,
  onHover,
  onSelect,
  env,
  shape,
  legendSize,
}: {
  index: number
  def: KeyDef
  slot: THREE.Vector3
  active: boolean
  state: RefObject<KbState>
  onHover?: (i: number) => void
  onSelect: (i: number) => void
  env: THREE.Texture
  shape?: { geometry: THREE.BufferGeometry; top: number }
  legendSize?: number
}) {
  const g = useRef<THREE.Group>(null!)
  const press = useRef(0)
  const [hover, setHover] = useState(false)
  const s = useMemo(() => scatter(index), [index])
  const q = useMemo(() => new THREE.Quaternion(), [])
  useCursor(hover)

  useFrame((_, dt) => {
    const a = reducedMotion ? 1 : state.current.assemble
    const t = easeOut(THREE.MathUtils.clamp((a * 1.45 - s.delay) / 0.55, 0, 1))
    const target = active ? -0.16 : hover ? -0.07 : 0
    press.current = THREE.MathUtils.damp(press.current, target, 18, dt)
    g.current.position.lerpVectors(s.pos, slot, t)
    g.current.position.y += press.current + Math.sin(t * Math.PI) * 1.2
    q.slerpQuaternions(s.rot, ID, t)
    g.current.quaternion.copy(q)
  })

  return (
    <group
      ref={g}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHover(true)
        if (e.pointerType === 'mouse') onHover?.(index)
      }}
      onPointerOut={() => setHover(false)}
      onClick={(e) => {
        e.stopPropagation()
        onSelect(index)
      }}
    >
      <Keycap way={def.way} legend={def.legend} envMap={env} shape={shape} legendSize={legendSize} />
    </group>
  )
}

/**
 * Frames the whole board from a fixed downward angle: binary-searches the
 * camera distance until every corner of the board's bounding box is on screen.
 */
function Rig({ box }: { box: THREE.Box3 }) {
  const { camera } = useThree()
  const pointer = useRef(new THREE.Vector2())
  const corners = useMemo(() => {
    const out: THREE.Vector3[] = []
    for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) out.push(new THREE.Vector3(x, y, z))
    return out
  }, [box])
  const target = useMemo(() => box.getCenter(new THREE.Vector3()), [box])
  const v = useMemo(() => new THREE.Vector3(), [])
  useFrame((state, dt) => {
    const cam = camera as THREE.PerspectiveCamera
    if (!reducedMotion) pointer.current.lerp(state.pointer, 1 - Math.exp(-3 * dt))
    const elev = THREE.MathUtils.degToRad(58)
    const yaw = pointer.current.x * 0.05
    const dir = new THREE.Vector3(Math.sin(yaw) * Math.cos(elev), Math.sin(elev), Math.cos(yaw) * Math.cos(elev))
    let lo = 2
    let hi = 80
    for (let k = 0; k < 18; k++) {
      const mid = (lo + hi) / 2
      cam.position.copy(target).addScaledVector(dir, mid)
      cam.lookAt(target)
      cam.updateMatrixWorld()
      const fits = corners.every((c) => {
        v.copy(c).project(cam)
        return Math.abs(v.x) < 0.94 && v.y < 0.9 && v.y > -0.94
      })
      if (fits) hi = mid
      else lo = mid
    }
    cam.position.copy(target).addScaledVector(dir, hi)
    cam.lookAt(target)
  })
  return null
}

function Board({
  keys,
  active,
  state,
  onHover,
  onSelect,
  onSpace,
  compact,
}: {
  keys: KeyDef[]
  active: number
  state: RefObject<KbState>
  onHover: (i: number) => void
  onSelect: (i: number) => void
  onSpace: () => void
  compact: boolean
}) {
  const env = useRoomEnv()
  const { slots, space, width, depth, box } = useLayout(keys.length, compact)
  const plate = useRef<THREE.Group>(null!)
  useFrame(() => {
    const a = reducedMotion ? 1 : state.current.assemble
    const t = easeOut(THREE.MathUtils.clamp(a * 2, 0, 1))
    plate.current.position.y = -0.56 - (1 - t) * 1.5
    plate.current.scale.setScalar(0.85 + t * 0.15)
  })
  return (
    <>
      <Rig box={box} />
      <group ref={plate}>
        <RoundedBox args={[width + 0.55, 0.36, depth + 0.4]} radius={0.16} smoothness={4} position={[0, 0, space.z / 2 - PITCH / 2 + 0.02]}>
          <meshPhysicalMaterial color="#111112" roughness={0.45} metalness={0.4} clearcoat={0.6} envMap={env} />
        </RoundedBox>
      </group>
      {keys.map((k, i) => (
        <Key key={i} index={i} def={k} slot={slots[i]} active={active === i} state={state} onHover={onHover} onSelect={onSelect} env={env} />
      ))}
      <Key
        index={keys.length}
        def={{ legend: 'space · random', way: SPACE_WAY }}
        slot={space}
        active={false}
        state={state}
        onSelect={onSpace}
        env={env}
        shape={spaceShape}
        legendSize={0.2}
      />
    </>
  )
}

export default function KeyboardScene(props: {
  keys: KeyDef[]
  active: number
  state: RefObject<KbState>
  onHover: (i: number) => void
  onSelect: (i: number) => void
  onSpace: () => void
  compact: boolean
  visible: boolean
}) {
  const { visible, ...board } = props
  return (
    <Canvas
      className="kb__canvas"
      frameloop={visible ? 'always' : 'never'}
      dpr={[1, 1.75]}
      camera={{ fov: 26, position: [0, 8, 7] }}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.NeutralToneMapping }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[2, 8, 5]} intensity={1.5} />
      <pointLight position={[0, -1.5, 4]} color="#ff2a2a" intensity={6} distance={9} />
      <Board {...board} />
    </Canvas>
  )
}
