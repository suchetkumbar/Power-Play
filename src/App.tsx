import { Canvas } from '@react-three/fiber'
import { Scene } from './components/canvas/Scene'
import { Header } from './components/ui/Header'

function App() {
  return (
    <div className="w-screen h-screen bg-[#050505] overflow-hidden">
      <Header />
      <Canvas
        shadows
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={['#050505']} />
        
        {/* The 3D Scene and Scroll Controls */}
        <Scene />
      </Canvas>
    </div>
  )
}

export default App
