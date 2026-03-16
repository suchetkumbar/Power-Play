import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useScroll, Trail, Float, MeshTransmissionMaterial } from '@react-three/drei'
import * as THREE from 'three'

export function CricketGear() {
  const scroll = useScroll()
  
  // Refs
  const batGroupRef = useRef<THREE.Group>(null)
  const ballRef = useRef<THREE.Mesh>(null)
  const bailsGroupRef = useRef<THREE.Group>(null)
  const leftBailRef = useRef<THREE.Mesh>(null)
  const rightBailRef = useRef<THREE.Mesh>(null)
  const cameraTargetRef = useRef<THREE.Group>(null)

  // Materials
  const woodMaterial = new THREE.MeshPhysicalMaterial({
    color: '#deb887', // light wood
    roughness: 0.7,
    bumpScale: 0.02,
  })

  // A sleek dark premium wood for the bat
  const premiumBatMaterial = new THREE.MeshPhysicalMaterial({
    color: '#2a1a12',
    roughness: 0.4,
    metalness: 0.1,
    clearcoat: 0.5,
  })

  const gripMaterial = new THREE.MeshPhysicalMaterial({
    color: '#00ff66',
    roughness: 0.9,
    metalness: 0.1,
  })

  const ballMaterial = new THREE.MeshPhysicalMaterial({
    color: '#8b0000', // Dark cherry red
    roughness: 0.4,
    metalness: 0.1,
    clearcoat: 0.8,
  })

  const seamMaterial = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    roughness: 0.9,
  })

  useFrame((state, delta) => {
    // Scroll offset goes from 0 at the top to 1 at the bottom
    const offset = scroll.offset

    // 1. Ball flying in (offset 0 -> 0.4)
    if (ballRef.current) {
      if (offset < 0.4) {
        // Ball travels from far away towards the bat
        const progress = offset / 0.4
        ballRef.current.position.set(
          THREE.MathUtils.lerp(15, 0.5, progress),
          THREE.MathUtils.lerp(10, 1.2, progress),
          THREE.MathUtils.lerp(20, 2, progress)
        )
      } else {
        // Ball is hit and flies away (offset 0.4 -> 1.0)
        const progress = (offset - 0.4) / 0.6
        ballRef.current.position.set(
          THREE.MathUtils.lerp(0.5, -20, progress),
          THREE.MathUtils.lerp(1.2, 15, progress),
          THREE.MathUtils.lerp(2, -10, progress)
        )
      }
      ballRef.current.rotation.x -= delta * 15
      ballRef.current.rotation.z -= delta * 10
    }

    // 2. Bat swinging (offset 0.15 -> 0.5)
    if (batGroupRef.current) {
      if (offset < 0.15) {
        // Cocked position
        batGroupRef.current.rotation.set(Math.PI / 4, 0, -Math.PI / 4)
      } else if (offset >= 0.15 && offset < 0.5) {
        // Swing
        const swingProgress = (offset - 0.15) / 0.35
        // Ease based curve for a snappy swing
        const ease = 1 - Math.pow(1 - swingProgress, 3) 
        batGroupRef.current.rotation.set(
          THREE.MathUtils.lerp(Math.PI / 4, -Math.PI / 2, ease),
          THREE.MathUtils.lerp(0, Math.PI / 4, ease),
          THREE.MathUtils.lerp(-Math.PI / 4, 0, ease)
        )
      } else {
        // Follow through
        batGroupRef.current.rotation.set(-Math.PI / 2, Math.PI / 4, 0)
      }
    }

    // 3. Bails flying (simulating a hit wicket or near miss shockwave)
    // Trigger bails flying around offset 0.4
    if (leftBailRef.current && rightBailRef.current) {
      if (offset > 0.4) {
        const bailProgress = (offset - 0.4) / 0.6
        leftBailRef.current.position.set(
          THREE.MathUtils.lerp(-0.35, -5, bailProgress),
          THREE.MathUtils.lerp(3.1, 8, bailProgress) - (bailProgress * bailProgress * 5), // fake gravity arc
          THREE.MathUtils.lerp(0, -5, bailProgress)
        )
        leftBailRef.current.rotation.x += delta * 10
        leftBailRef.current.rotation.y += delta * 15

        rightBailRef.current.position.set(
          THREE.MathUtils.lerp(0.35, 5, bailProgress),
          THREE.MathUtils.lerp(3.1, 7, bailProgress) - (bailProgress * bailProgress * 5),
          THREE.MathUtils.lerp(0, -6, bailProgress)
        )
        rightBailRef.current.rotation.z += delta * 12
        rightBailRef.current.rotation.x += delta * 8
      } else {
        // Reset positions
        leftBailRef.current.position.set(-0.35, 3.1, 0)
        leftBailRef.current.rotation.set(0, 0, 0)
        rightBailRef.current.position.set(0.35, 3.1, 0)
        rightBailRef.current.rotation.set(0, 0, 0)
      }
    }

    // 4. Parallax effect based on mouse/scroll and state time
    const t = state.clock.getElapsedTime()
    if (cameraTargetRef.current) {
      cameraTargetRef.current.position.y = THREE.MathUtils.lerp(
        Math.sin(t * 0.5) * 0.2, // Base floating
        -2, 
        offset
      )
      // Slight pan as user scrolls
      cameraTargetRef.current.rotation.y = THREE.MathUtils.lerp(0, offset * Math.PI, 0.05)
    }
  })

  return (
    <group ref={cameraTargetRef}>
      
      {/* --- BAT --- */}
      <group position={[-1, 1, 1]}>
        <group ref={batGroupRef} position={[0, -1.5, 0]}> {/* Pivot near handle for realistic swing */}
          {/* Bat Blade */}
          <mesh position={[0, -1, 0]} material={premiumBatMaterial} castShadow receiveShadow>
            <boxGeometry args={[0.8, 3.5, 0.3]} />
          </mesh>
          {/* Bat Handle */}
          <mesh position={[0, 1.25, 0]} material={woodMaterial} castShadow>
            <cylinderGeometry args={[0.12, 0.12, 1, 16]} />
          </mesh>
          {/* Bat Grip */}
          <mesh position={[0, 1.35, 0]} material={gripMaterial} castShadow>
             {/* Slightly thicker than handle */}
            <cylinderGeometry args={[0.13, 0.13, 0.8, 16]} />
          </mesh>
        </group>
      </group>

      {/* --- BALL WITH TRAIL --- */}
      <Trail width={1.5} color={'#00ff66'} length={8} decay={1} attenuation={(t) => t * t}>
        <mesh ref={ballRef} position={[5, 5, 5]} castShadow receiveShadow>
          <sphereGeometry args={[0.25, 32, 32]} />
          <primitive object={ballMaterial} attach="material" />
          {/* Seam */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.255, 0.015, 16, 64]} />
            <primitive object={seamMaterial} attach="material" />
          </mesh>
        </mesh>
      </Trail>

      {/* --- STUMPS & BAILS --- */}
      <group position={[1, -1, -3]} rotation={[0, -0.2, 0]}>
        {/* Stumps (Off, Middle, Leg) */}
        {[-0.7, 0, 0.7].map((x, i) => (
          <mesh key={i} position={[x, 1.5, 0]} material={woodMaterial} castShadow receiveShadow>
            <cylinderGeometry args={[0.1, 0.1, 3, 16]} />
          </mesh>
        ))}
        
        {/* Bails Group */}
        <group ref={bailsGroupRef}>
          {/* Left Bail */}
          <mesh ref={leftBailRef} position={[-0.35, 3.1, 0]} material={woodMaterial} castShadow>
            <cylinderGeometry args={[0.04, 0.04, 0.6]} rotation={[0, 0, Math.PI / 2]} />
          </mesh>
          {/* Right Bail */}
          <mesh ref={rightBailRef} position={[0.35, 3.1, 0]} material={woodMaterial} castShadow>
            <cylinderGeometry args={[0.04, 0.04, 0.6]} rotation={[0, 0, Math.PI / 2]} />
          </mesh>
        </group>
      </group>

      {/* Decorative premium elements: Glowing rings and glassmorphism spheres */}
      <Float speed={2} rotationIntensity={1} floatIntensity={2} position={[3, 2, -4]}>
        <mesh castShadow receiveShadow>
          <torusGeometry args={[1.5, 0.02, 16, 100]} />
          <meshStandardMaterial color="#00ff66" emissive="#00ff66" emissiveIntensity={2} toneMapped={false} />
        </mesh>
      </Float>
      
      <Float speed={1.5} rotationIntensity={2} floatIntensity={1} position={[-3, 4, -2]}>
        <mesh castShadow receiveShadow>
          <icosahedronGeometry args={[0.8, 0]} />
          <MeshTransmissionMaterial 
            backside
            thickness={2}
            roughness={0}
            transmission={1}
            ior={1.5}
            chromaticAberration={1}
            anisotropy={1}
          />
        </mesh>
      </Float>

    </group>
  )
}
