import { useState, useEffect } from 'react';

function Hud({ currentChar, currentIndex, gameState, score, animating, handleGuess, fetchGameData }) {
    if (gameState === 'loading') {
        return (
            <div className="cyber-container">
                <h2 className="glitch-text">INITIALIZING SYSTEM...</h2>
                <div className="loader"></div>
            </div>
        );
    }

    if (gameState === 'won') {
        return (
            <div className="cyber-container success-bg">
                <h1 className="neon-text-green">SYSTEM HACKED</h1>
                <p>MISSION COMPLETE. SCORE: 10/10</p>
                <button onClick={fetchGameData} className="cyber-btn">REBOOT SYSTEM</button>
            </div>
        );
    }

    if (gameState === 'lost') {
        return (
            <div className="cyber-container fail-bg">
                <h1 className="neon-text-red">FATAL ERROR</h1>
                <p>SUBJECT WAS: {currentChar?.status.toUpperCase()}</p>
                <p>FINAL SCORE: {score}</p>
                <button onClick={fetchGameData} className="cyber-btn glitch-hover">RETRY CONNECTION</button>
            </div>
        );
    }
    return (
        <div className="cyber-container">

            <div className="hud-header">
                <span className="scan-line">TARGET: {currentIndex + 1}/10</span>
                <span className="score-display">SCORE: {score}</span>
            </div>

            <div className={`card-frame ${animating ? 'swipe-right' : 'fade-in'}`}>
                <div className="image-wrapper">
                    <img src={currentChar.image} alt="Target" />
                    <div className="scan-overlay"></div>
                </div>
                <h2 className="char-name">{currentChar.name}</h2>
                <p className="char-species">SPECIES_ID: {currentChar.species.toUpperCase()}</p>
            </div>

            <div className="controls">
                <button
                    className="cyber-btn dead-btn"
                    onClick={() => handleGuess('Dead')}
                >
                    DEAD
                </button>
                <button
                    className="cyber-btn alive-btn"
                    onClick={() => handleGuess('Alive')}
                >
                    ALIVE
                </button>
            </div>
        </div>
    );
}

export default Hud;