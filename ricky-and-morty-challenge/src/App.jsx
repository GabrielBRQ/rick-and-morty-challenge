import { useState } from 'react'
import { useGameLogic } from './useGameLogic'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import RandomCharacters from './components/CharacterFilter';
import Hud from './components/Hud'

function App() {
    const { 
        gameState, 
        currentCharacter, 
        score, 
        animating, 
        handleGuess, 
        restartGame 
    } = useGameLogic();

    return (
        <div className="app-container">
            <Hud 
                // --- DADOS ---
                gameState={gameState}
                score={score}
                currentChar={currentCharacter}
                currentIndex={score} 
                animating={animating}

                // --- FUNÇÕES ---
                // O HUD espera 'handleGuess', passamos a do hook
                handleGuess={handleGuess} 
                
                // O HUD chama 'fetchGameData' nos botões de erro/vitoria, 
                fetchGameData={restartGame} 
            />
        </div>
    );
}

export default App;
