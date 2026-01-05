import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars, Plane } from '@react-three/drei'
import { Player } from './Player'
import { CandySpawner } from './CandySpawner'
import { useStore } from '../store/useStore'
import { useEffect } from 'react'

export function Game() {
    const { gameState, endGame, decrementTime, timeLeft, isPaused } = useStore()

    useEffect(() => {
        if (gameState !== 'playing' || isPaused) return

        const timer = setInterval(() => {
            decrementTime()
        }, 1000)

        if (timeLeft === 0) {
            endGame()
            clearInterval(timer)
        }

        return () => clearInterval(timer)
    }, [gameState, decrementTime, timeLeft, endGame, isPaused])

    return (
        <Canvas shadows camera={{ position: [0, 5, 10], fov: 60 }}>
            <ambientLight intensity={0.5} />
            <directionalLight
                position={[10, 10, 5]}
                intensity={1}
                castShadow
                shadow-mapSize={[1024, 1024]}
            />
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

            {/* Ground */}
            <Plane
                args={[100, 100]}
                rotation={[-Math.PI / 2, 0, 0]}
                position={[0, -0.5, 0]}
                receiveShadow
            >
                <meshStandardMaterial color="#f0f0f0" />
            </Plane>

            {/* Game Content */}
            <Player />
            <CandySpawner />

            {/* Controls - useful for debugging, maybe limit for gameplay? 
          For now, OrbitControls allows looking around, but player moves separately. 
          Maybe lock OrbitControls in actual gameplay or make it follow player.
          Let's keep it simple for now. 
      */}
            {/* <OrbitControls /> */}
        </Canvas>
    )
}
