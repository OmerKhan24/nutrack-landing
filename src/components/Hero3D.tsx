import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/* ───────── helpers ───────── */
const rand = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647) })()
const ease = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3)

function labelTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 512
  const g = c.getContext('2d')!
  g.fillStyle = '#fff'; g.beginPath(); g.arc(256, 256, 252, 0, Math.PI * 2); g.fill()
  g.fillStyle = '#43B749'; g.beginPath(); g.arc(256, 256, 252, 0, Math.PI * 2); g.fill()
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8
  // draw the real NuTrack mark once it loads
  const img = new Image()
  img.onload = () => {
    g.fillStyle = '#fff'; g.beginPath(); g.arc(256, 256, 252, 0, Math.PI * 2); g.fill()
    g.drawImage(img, 4, 4, 504, 504); t.needsUpdate = true
  }
  img.src = '/logo-mark.png'
  return t
}
function shadowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256
  const g = c.getContext('2d')!
  const r = g.createRadialGradient(128, 128, 8, 128, 128, 128)
  r.addColorStop(0, 'rgba(0,0,0,0.55)'); r.addColorStop(1, 'rgba(0,0,0,0)')
  g.fillStyle = r; g.fillRect(0, 0, 256, 256)
  return new THREE.CanvasTexture(c)
}

/* ───────── environment (procedural, no network) ───────── */
function Env() {
  const { gl, scene } = useThree()
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl)
    const env = pm.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = env
    scene.environmentIntensity = 0.85
    return () => { scene.environment = null; env.dispose(); pm.dispose() }
  }, [gl, scene])
  return null
}

type Piece = { g: THREE.Group; base: THREE.Vector3; dir: THREE.Vector3; spin: THREE.Vector3 }

/* ───────── the box ───────── */
function Box({ progress, compact }: { progress: React.MutableRefObject<number>; compact: boolean }) {
  const root = useRef<THREE.Group>(null)
  const lid = useRef<THREE.Group>(null)
  const food = useRef<THREE.Group>(null)
  const floaters = useRef<THREE.Group>(null)
  const shadow = useRef<THREE.Mesh>(null)
  const pieces = useRef<Piece[]>([])
  const pointer = useThree((s) => s.pointer)

  const geo = useMemo(() => ({
    body: new RoundedBoxGeometry(3.5, 0.8, 2.4, 6, 0.17),
    inner: new RoundedBoxGeometry(3.2, 0.3, 2.1, 4, 0.1),
    lid: new RoundedBoxGeometry(3.62, 0.14, 2.52, 4, 0.07),
    rim: new RoundedBoxGeometry(3.66, 0.1, 2.56, 4, 0.05),
    sphere: new THREE.SphereGeometry(1, 28, 20),
    cyl: new THREE.CylinderGeometry(1, 1, 1, 14),
    capsule: new THREE.CapsuleGeometry(0.2, 0.62, 6, 14),
    ico: new THREE.IcosahedronGeometry(1, 2),
  }), [])
  const tex = useMemo(() => labelTexture(), [])
  const shTex = useMemo(() => shadowTexture(), [])

  const mat = useMemo(() => ({
    body: new THREE.MeshPhysicalMaterial({ color: '#0e1b14', roughness: 0.38, metalness: 0.15, clearcoat: 0.7, clearcoatRoughness: 0.3 }),
    inner: new THREE.MeshStandardMaterial({ color: '#16271d', roughness: 0.7 }),
    lid: new THREE.MeshPhysicalMaterial({ color: '#dff7e8', roughness: 0.04, metalness: 0, transparent: true, opacity: 0.22, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.6, depthWrite: false }),
    rim: new THREE.MeshPhysicalMaterial({ color: '#9fe0b8', roughness: 0.1, transparent: true, opacity: 0.35, clearcoat: 1, depthWrite: false }),
    rice: new THREE.MeshStandardMaterial({ color: '#f6eed2', roughness: 0.55 }),
    chicken: new THREE.MeshStandardMaterial({ color: '#cf9558', roughness: 0.55 }),
    char: new THREE.MeshStandardMaterial({ color: '#7a4a26', roughness: 0.7 }),
    broc: new THREE.MeshStandardMaterial({ color: '#2f8f4e', roughness: 0.75 }),
    stem: new THREE.MeshStandardMaterial({ color: '#8cc860', roughness: 0.7 }),
    tomato: new THREE.MeshPhysicalMaterial({ color: '#e0352b', roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08 }),
    corn: new THREE.MeshPhysicalMaterial({ color: '#ffd24a', roughness: 0.3, clearcoat: 0.6 }),
    avoOuter: new THREE.MeshStandardMaterial({ color: '#2b5a2a', roughness: 0.6 }),
    avoInner: new THREE.MeshStandardMaterial({ color: '#b9d86c', roughness: 0.5 }),
    label: new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.35, clearcoat: 0.8 }),
    leaf: new THREE.MeshStandardMaterial({ color: '#8fe38a', roughness: 0.5, side: THREE.DoubleSide }),
    lime: new THREE.MeshPhysicalMaterial({ color: '#d6f542', roughness: 0.3, clearcoat: 0.8 }),
    shadow: new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false }),
  }), [tex, shTex])

  /* rice grains + corn kernels as instanced meshes */
  const rice = useRef<THREE.InstancedMesh>(null)
  const corn = useRef<THREE.InstancedMesh>(null)
  useEffect(() => {
    const m = new THREE.Object3D()
    if (rice.current) {
      for (let i = 0; i < 260; i++) {
        const r = Math.sqrt(rand()) * 0.86, a = rand() * Math.PI * 2
        const h = (1 - (r / 0.9) ** 2) * 0.3
        m.position.set(Math.cos(a) * r, 0.43 + h + rand() * 0.05, Math.sin(a) * r * 0.95)
        m.rotation.set(rand() * 3, rand() * 3, rand() * 3)
        m.scale.set(0.05, 0.035, 0.12)
        m.updateMatrix(); rice.current.setMatrixAt(i, m.matrix)
      }
      rice.current.instanceMatrix.needsUpdate = true
    }
    if (corn.current) {
      for (let i = 0; i < 40; i++) {
        const a = rand() * Math.PI * 2, r = Math.sqrt(rand()) * 0.42
        m.position.set(Math.cos(a) * r, 0.47 + rand() * 0.05, Math.sin(a) * r)
        m.rotation.set(0, 0, 0); m.scale.setScalar(0.06)
        m.updateMatrix(); corn.current.setMatrixAt(i, m.matrix)
      }
      corn.current.instanceMatrix.needsUpdate = true
    }
  }, [])

  /* collect pieces that fly apart on scroll */
  useEffect(() => {
    const out: Piece[] = []
    food.current?.children.forEach((c) => {
      const g = c as THREE.Group
      const dir = new THREE.Vector3(g.position.x * 0.55, 1.2 + rand() * 1.2, g.position.z * 0.9 + 0.3)
      out.push({ g, base: g.position.clone(), dir, spin: new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).multiplyScalar(2.4) })
    })
    pieces.current = out
  }, [])

  const broccoli = (x: number, z: number, s: number) => (
    <group position={[x, 0.42, z]} scale={s}>
      <mesh geometry={geo.cyl} material={mat.stem} scale={[0.1, 0.34, 0.1]} position={[0, 0.1, 0]} />
      {[[0, 0.36, 0, 0.2], [0.17, 0.3, 0.05, 0.15], [-0.16, 0.3, 0.06, 0.15], [0.04, 0.3, -0.17, 0.15], [0.02, 0.28, 0.17, 0.14]].map(([a, b, c, r], i) => (
        <mesh key={i} geometry={geo.ico} material={mat.broc} position={[a, b, c]} scale={r} />
      ))}
    </group>
  )
  const avo = (x: number, z: number, ry: number) => (
    <group position={[x, 0.46, z]} rotation={[0, ry, 0.08]}>
      <mesh geometry={geo.sphere} material={mat.avoOuter} scale={[0.17, 0.05, 0.36]} />
      <mesh geometry={geo.sphere} material={mat.avoInner} scale={[0.135, 0.062, 0.3]} position={[0, 0.006, 0]} />
    </group>
  )
  const tomato = (x: number, z: number) => (
    <mesh geometry={geo.sphere} material={mat.tomato} scale={0.15} position={[x, 0.55, z]} />
  )

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const p = progress.current
    const e = ease(p * 1.15)
    const r = root.current!
    // pointer parallax + slow idle turn + scroll turn
    r.rotation.y = THREE.MathUtils.damp(r.rotation.y, -0.55 + pointer.x * 0.35 + Math.sin(t * 0.35) * 0.08 + e * 1.1, 4, dt)
    r.rotation.x = THREE.MathUtils.damp(r.rotation.x, 0.12 - pointer.y * 0.1 + e * 0.12, 4, dt)
    r.position.y = Math.sin(t * 1.1) * 0.07 - e * 0.1
    // lid lifts and tilts
    const l = lid.current!
    l.position.y = 0.62 + e * 1.9 + Math.sin(t * 1.3) * 0.02
    l.rotation.z = e * 0.28; l.rotation.x = e * -0.18
    // food rises and spins apart
    for (const pc of pieces.current) {
      pc.g.position.set(pc.base.x + pc.dir.x * e, pc.base.y + pc.dir.y * e * 0.9 + Math.sin(t * 1.4 + pc.base.x * 3) * 0.04 * e, pc.base.z + pc.dir.z * e * 0.55)
      pc.g.rotation.set(pc.spin.x * e, pc.spin.y * e, pc.spin.z * e)
    }
    // satellites orbit
    if (floaters.current) floaters.current.children.forEach((c, i) => {
      c.position.y = 0.6 + Math.sin(t * 0.9 + i * 1.7) * 0.25 + e * (0.4 + i * 0.12)
      c.rotation.x += dt * (0.4 + i * 0.1); c.rotation.y += dt * 0.5
    })
    // shadow breathes with height
    if (shadow.current) {
      const s = 1 - e * 0.25
      shadow.current.scale.set(5.2 * s, 3.8 * s, 1)
      ;(shadow.current.material as THREE.MeshBasicMaterial).opacity = 0.9 - e * 0.4
    }
  })

  return (
    <>
      <mesh ref={shadow} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.95, 0]} material={mat.shadow}>
        <planeGeometry args={[1, 1]} />
      </mesh>
      <group ref={root} scale={compact ? 0.82 : 1}>
        <mesh geometry={geo.body} material={mat.body} />
        <mesh geometry={geo.inner} material={mat.inner} position={[0, 0.3, 0]} />

        <group ref={food}>
          {/* rice / grains */}
          <group position={[-1.05, 0, 0]}><instancedMesh ref={rice} args={[geo.sphere, mat.rice, 260]} /></group>
          {/* grilled chicken */}
          <group position={[0.1, 0.55, -0.35]}>
            {[[-0.12, 0, 0.2, 0.2], [0.08, 0.05, -0.05, -0.1], [0.28, 0.1, 0.25, 0.35]].map(([x, y, z, r], i) => (
              <group key={i} position={[x as number, y as number, z as number]} rotation={[0, r as number, Math.PI / 2 - 0.15]} scale={[1, 1, 0.62]}>
                <mesh geometry={geo.capsule} material={mat.chicken} />
                <mesh geometry={geo.capsule} material={mat.char} scale={[1.02, 0.3, 1.03]} position={[0.03, 0, 0.0]} />
              </group>
            ))}
          </group>
          {/* avocado fan */}
          <group position={[0.0, 0, 0.7]}>{avo(-0.25, 0, 0.5)}{avo(0, 0.04, 0.1)}{avo(0.25, 0, -0.35)}</group>
          {/* broccoli */}
          <group position={[0, 0, 0]}>{broccoli(1.12, -0.5, 1)}{broccoli(1.2, 0.2, 0.86)}</group>
          {/* tomatoes */}
          <group>{tomato(0.75, 0.62)}{tomato(0.98, 0.78)}{tomato(0.62, 0.9)}</group>
          {/* corn */}
          <group position={[-0.1, 0.0, 0.0]}><instancedMesh ref={corn} args={[geo.sphere, mat.corn, 40]} position={[0, 0, 0.05]} /></group>
        </group>

        {/* transparent lid with the brand disc */}
        <group ref={lid}>
          <mesh geometry={geo.lid} material={mat.lid} />
          <mesh geometry={geo.rim} material={mat.rim} position={[0, -0.05, 0]} />
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.05, 0.082, 0.05]} material={mat.label}>
            <circleGeometry args={[0.52, 48]} />
          </mesh>
        </group>

        {/* floating satellites */}
        <group ref={floaters}>
          {[[-2.1, 0.8], [2.2, -0.9], [1.9, 1.5], [-1.9, -1.4], [0.2, 2.0]].map(([x, z], i) => (
            <mesh key={i} geometry={i % 2 ? geo.sphere : geo.ico} material={i % 2 ? mat.lime : mat.leaf} position={[x, 0.6, z]} scale={i % 2 ? [0.2, 0.2, 0.2] : [0.26, 0.08, 0.14]} />
          ))}
        </group>
      </group>
    </>
  )
}

function Rig({ compact }: { compact: boolean }) {
  const { camera, size } = useThree()
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera
    const a = size.width / size.height
    cam.position.set(0, compact ? 3.6 : 3.1, a < 0.8 ? 12.5 : a < 1.2 ? 8.8 : 7.4)
    cam.lookAt(0, 0.45, 0)
    cam.fov = 30
    cam.updateProjectionMatrix()
  }, [camera, size, compact])
  return null
}

export default function Hero3D({ progress, active }: { progress: React.MutableRefObject<number>; active: boolean }) {
  const compact = typeof window !== 'undefined' && window.innerWidth < 760
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, compact ? 1.5 : 1.8]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ fov: 30, near: 0.1, far: 60 }}
      eventSource={document.body}
      eventPrefix="client"
      aria-hidden
    >
      <Env />
      <Rig compact={compact} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[-4, 6, 4]} intensity={1.6} color="#fff4e2" />
      <directionalLight position={[5, 2.5, -4]} intensity={2.2} color="#ff9a62" />
      <pointLight position={[0, -1.2, 2.5]} intensity={8} color="#c9f56a" distance={8} />
      <Box progress={progress} compact={compact} />
    </Canvas>
  )
}
