import * as THREE from 'three'
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

/**
 * A procedural keycap: a rounded square extruded with a soft bevel, tapered
 * toward the top like a real (Cherry/OEM-style) cap. Built once, shared by all
 * keycaps. Unit footprint (1 x 1) at the base; returns the top-face height so
 * legends can sit on it.
 */
export function createKeycapGeometry(width = 1) {
  const size = 1
  const r = 0.17
  const h = size / 2
  const hw = width / 2
  const shape = new THREE.Shape()
  shape.moveTo(-hw + r, -h)
  shape.lineTo(hw - r, -h)
  shape.quadraticCurveTo(hw, -h, hw, -h + r)
  shape.lineTo(hw, h - r)
  shape.quadraticCurveTo(hw, h, hw - r, h)
  shape.lineTo(-hw + r, h)
  shape.quadraticCurveTo(-hw, h, -hw, h - r)
  shape.lineTo(-hw, -h + r)
  shape.quadraticCurveTo(-hw, -h, -hw + r, -h)

  const bevel = 0.12
  let geo: THREE.BufferGeometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.46,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: 0.085,
    bevelSegments: 10,
    curveSegments: 18,
  })

  // Extrusion runs along +Z; stand it up so the cap's top faces +Y.
  geo.rotateX(-Math.PI / 2)
  geo.computeBoundingBox()
  const box = geo.boundingBox!
  geo.translate(0, -(box.min.y + box.max.y) / 2, 0)
  geo.computeBoundingBox()
  const { min, max } = geo.boundingBox!

  // Taper toward the top (~76% footprint on a unit key), with a slight lean back.
  const pos = geo.getAttribute('position') as THREE.BufferAttribute
  const v = new THREE.Vector3()
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    const t = (v.y - min.y) / (max.y - min.y)
    // Same absolute inset on every side, so wide keys (spacebar) taper like unit keys.
    const inset = 0.14 * Math.pow(t, 1.15)
    const kx = 1 - inset / (hw + 0.085)
    const kz = 1 - inset / (h + 0.085)
    pos.setXYZ(i, v.x * kx, v.y, v.z * kz + 0.035 * t)
  }
  pos.needsUpdate = true

  geo.deleteAttribute('normal')
  geo = toCreasedNormals(geo, Math.PI / 5)
  geo.computeBoundingSphere()

  return { geometry: geo, top: max.y, topWidth: width - 0.24 }
}
