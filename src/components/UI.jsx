import { useStore } from '../store/useStore'
import { Joystick } from './Joystick'

export function UI() {
    const { score, timeLeft, gameState, startGame, restartGame, isPaused, togglePause } = useStore() // startScore might not exist, checking store...
    // Wait, I only have score.

    // Helper to format time
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }

    return (
        <div className="ui-container">
            <div className="hud">
                <div className="score">Score: {score}</div>
                <div className={`timer ${timeLeft < 10 ? 'red' : ''}`}>Time: {formatTime(timeLeft)}</div>
            </div>

            {/* Score Legend */}
            <div className="legend">
                <h3>Candy Values</h3>
                <table>
                    <tbody>
                        <tr><td><span className="dot purple"></span> Purple</td><td>+10</td></tr>
                        <tr><td><span className="dot orange"></span> Orange</td><td>+9</td></tr>
                        <tr><td><span className="dot pink"></span> Pink</td><td>+8</td></tr>
                        <tr><td><span className="dot white"></span> White</td><td>+7</td></tr>
                        <tr><td><span className="dot green"></span> Green</td><td>+6</td></tr>
                        <tr><td><span className="dot yellow"></span> Yellow</td><td>+5</td></tr>
                        <tr><td><span className="dot blue"></span> Blue</td><td>+4</td></tr>
                        <tr><td><span className="dot red"></span> Red</td><td>+3</td></tr>
                        <tr><td><span className="dot black"></span> Black</td><td>-5</td></tr>
                    </tbody>
                </table>
            </div>

            {gameState === 'playing' && (
                // Only show joystick on touch devices (or always for testing)
                // We can use media queries in CSS to hide it on desktop if needed, 
                // or just show it always as 'optional enhancement' for desktop users too.
                // CSS will handle .joystick-zone positioning.
                <Joystick />
            )}

            {gameState === 'start' && (
                <div className="menu">
                    <h1>Candy Collector 3D</h1>
                    <p>Use WASD or Arrows to move.</p>
                    <p>Collect as many candies as you can!</p>
                    <button onClick={startGame}>Start Game</button>
                </div>
            )}

            {gameState === 'ended' && (
                <div className="menu">
                    <h1>Time's Up!</h1>
                    <p>Final Score: {score}</p>
                    <button onClick={restartGame}>Play Again</button>
                </div>
            )}

            {isPaused && (
                <div className="menu">
                    <h1>PAUSED</h1>
                    <button onClick={togglePause}>Resume</button>
                </div>
            )}
        </div>
    )
}
