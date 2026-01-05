import { useState, useCallback, useEffect } from 'react'
import { Candy } from './Candy'
import { useStore } from '../store/useStore'

const CANDY_TYPES = [
    { color: 'purple', value: 10 },
    { color: 'orange', value: 9 },
    { color: 'pink', value: 8 },
    { color: 'white', value: 7 },
    { color: 'green', value: 6 },
    { color: 'yellow', value: 5 },
    { color: 'blue', value: 4 },
    { color: 'red', value: 3 },
    // Black removed from general pool
]

export function CandySpawner() {

    const getRandomCandyType = () => CANDY_TYPES[Math.floor(Math.random() * CANDY_TYPES.length)]

    // Generate initial candies
    const generateCandy = (count) => {
        const candies = []
        for (let i = 0; i < count; i++) {
            const type = getRandomCandyType()
            candies.push({
                id: Math.random(),
                color: type.color,
                value: type.value,
                position: [
                    (Math.random() - 0.5) * 50, // Updated to 50
                    0.5,
                    (Math.random() - 0.5) * 50
                ]
            })
        }
        return candies
    }

    const [candies, setCandies] = useState(() => generateCandy(30))
    const { gameState, isPaused } = useStore()

    // Interval for Black Candy (3 per minute -> Every 20s)
    useEffect(() => {
        if (gameState !== 'playing' || isPaused) return

        const interval = setInterval(() => {
            setCandies((prev) => {
                const newCandy = {
                    id: Math.random(),
                    color: 'black',
                    value: -5,
                    position: [
                        (Math.random() - 0.5) * 50,
                        0.5,
                        (Math.random() - 0.5) * 50
                    ]
                }
                return [...prev, newCandy]
            })
        }, 20000) // 20 seconds

        return () => clearInterval(interval)
    }, [gameState, isPaused])

    // Reset candies on new game
    useEffect(() => {
        if (gameState === 'playing') {
            setCandies(generateCandy(30))
        }
    }, [gameState])

    const handleCollect = useCallback((collectedId) => {
        setCandies((prev) => {
            const remaining = prev.filter(c => c.id !== collectedId)

            // Check if collected candy was black
            const collected = prev.find(c => c.id === collectedId)
            if (collected && collected.color === 'black') {
                return remaining // Do not respawn black candies instantly
            }

            const type = getRandomCandyType()
            const newCandy = {
                id: Math.random(),
                color: type.color,
                value: type.value,
                position: [
                    (Math.random() - 0.5) * 50,
                    0.5,
                    (Math.random() - 0.5) * 50
                ]
            }

            return [...remaining, newCandy]
        })
    }, [])

    return (
        <group>
            {candies.map((candy) => (
                <Candy
                    key={candy.id}
                    id={candy.id}
                    color={candy.color}
                    scoreValue={candy.value}
                    position={candy.position}
                    onCollect={handleCollect}
                />
            ))}
        </group>
    )
}
