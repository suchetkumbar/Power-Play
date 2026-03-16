import { ScrollControls, Scroll, Environment, ContactShadows } from '@react-three/drei'
import { CricketGear } from './CricketGear'
import { Overlay } from '../ui/Overlay'

export function Scene() {
  return (
    <>
      {/* Lighting & Environment */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#00ff66" />
      <Environment preset="city" />

      {/* R3F Scroll Mechanism */}
      <ScrollControls pages={3} damping={0.25} maxSpeed={0.5}>
        
        {/* 3D Elements that respond to scroll */}
        <Scroll>
          <CricketGear />
          
          <ContactShadows 
            position={[0, -2.5, 0]} 
            opacity={0.4} 
            scale={10} 
            blur={2} 
            far={4} 
            color="#000000"
          />
        </Scroll>

        {/* HTML UI overlay synchronized with scroll */}
        <Scroll html style={{ width: '100vw', height: '100vh' }}>
          <Overlay />
        </Scroll>

      </ScrollControls>
    </>
  )
}
