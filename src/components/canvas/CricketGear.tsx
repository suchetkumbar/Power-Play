import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useScroll } from '@react-three/drei'
import * as THREE from 'three'

export function CricketGear() {
  const scroll = useScroll()
  
  // Refs for animation
  const groupRef = useRef<THREE.Group>(null)
  const batRef = useRef<THREE.Mesh>(null)
  const ballRef = useRef<THREE.Mesh>(null)
  const helmetRef = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    // 1. Base floating animation using trigonometric functions
    const t = state.clock.getElapsedTime()
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 0.5) * 0.2
    }
    
    // 2. Scroll-driven animations
    // The scroll offset goes from 0 to 1 over the duration of the ScrollControls pages
    const offset = scroll.offset

    // Rotate the entire group based on scroll
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        offset * Math.PI * 4,
        0.1
      )
      
      // Move camera target / group position vertically as we scroll
      groupRef.current.position.z = THREE.MathUtils.lerp(
        groupRef.current.position.z,
        offset * 10,
        0.1
      )
    }

    // Individual item rotations
    if (batRef.current) {
      batRef.current.rotation.x += delta * 0.2
      batRef.current.rotation.z += delta * 0.1
    }
    if (ballRef.current) {
      ballRef.current.rotation.x -= delta * 0.5
      ballRef.current.rotation.y -= delta * 0.5
    }
    if (helmetRef.current) {
      helmetRef.current.rotation.y += delta * 0.3
    }
  })

  // Material setup for a premium look
  const premiumMaterial = new THREE.MeshPhysicalMaterial({
    color: '#1a1a1a',
    metalness: 0.8,
    roughness: 0.2,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
  })

  const accentMaterial = new THREE.MeshPhysicalMaterial({
    color: '#00ff66',
    metalness: 0.5,
    roughness: 0.2,
    emissive: '#003311',
    emissiveIntensity: 0.5,
  })

  const goldMaterial = new THREE.MeshPhysicalMaterial({
    color: '#ffd700',
    metalness: 1.0,
    roughness: 0.1,
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Placeholder for a Premium Cricket Bat */}
      <mesh ref={batRef} position={[-2, 1, 0]} material={premiumMaterial} castShadow receiveShadow>
        <boxGeometry args={[0.8, 4, 0.4]} />
      </mesh>
      
      {/* Bat Handle details */}
      <mesh position={[-2, 3.5, 0]} material={accentMaterial} castShadow>
        <cylinderGeometry args={[0.2, 0.2, 1.5, 16]} />
      </mesh>

      {/* Placeholder for a Cricket Ball */}
      <mesh ref={ballRef} position={[2, -1, 1]} material={accentMaterial} castShadow receiveShadow>
        <sphereGeometry args={[0.5, 32, 32]} />
      </mesh>

      {/* Placeholder for a Cricket Helmet */}
      <mesh ref={helmetRef} position={[1, 2, -2]} material={goldMaterial} castShadow receiveShadow>
        <cylinderGeometry args={[0.8, 0.8, 1.2, 32]} />
        {/* Helmet Grill placeholder */}
        <mesh position={[0, 0, 0.8]} material={premiumMaterial}>
          <boxGeometry args={[1, 0.6, 0.1]} />
        </mesh>
      </mesh>
    </group>
  )
}
