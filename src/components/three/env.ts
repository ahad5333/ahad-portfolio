import * as THREE from 'three'
import { useThree } from '@react-three/fiber'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

// One studio environment shared by every keycap scene (built once, no files to load).
let roomEnv: THREE.Texture | null = null
export function useRoomEnv() {
  const gl = useThree((s) => s.gl)
  if (!roomEnv) {
    const pmrem = new THREE.PMREMGenerator(gl)
    roomEnv = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    pmrem.dispose()
  }
  return roomEnv
}
