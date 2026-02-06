import { useState, useEffect } from 'react';

function CyberpunkGame() {
    // Estados de Dados
    const [characters, setCharacters] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    
    // Estados de Jogo
    const [gameState, setGameState] = useState('loading'); // loading, playing, won, lost
    const [score, setScore] = useState(0);
    const [animating, setAnimating] = useState(false); // Para controlar a animação de saída

    // Lógica de busca (A mesma que criamos, ajustada para iniciar o jogo)
    const fetchGameData = async () => {
        setGameState('loading');
        setCharacters([]);
        setScore(0);
        setCurrentIndex(0);

        try {
            let validCharacters = [];
            while (validCharacters.length < 10) {
                const needCount = 10 - validCharacters.length;
                const randomIds = Array.from({ length: needCount }, () =>
                    Math.floor(Math.random() * 826) + 1
                );

                const response = await fetch(`https://rickandmortyapi.com/api/character/${randomIds.join(',')}`);
                const data = await response.json();
                const fetchedArray = Array.isArray(data) ? data : [data];
                
                // Filtra unknown
                const filtered = fetchedArray.filter(char => char.status !== "unknown");
                validCharacters = [...validCharacters, ...filtered];
                
                if (randomIds.length === 0) break;
            }
            setCharacters(validCharacters);
            setGameState('playing');
        } catch (error) {
            console.error("System Failure:", error);
            setGameState('error');
        }
    };

    useEffect(() => {
        fetchGameData();
    }, []);

    // Lógica do Palpite
    const handleGuess = (guess) => {
        if (animating) return; // Evita cliques duplos

        const currentStart = characters[currentIndex];
        const isCorrect = currentStart.status === guess;

        if (isCorrect) {
            // Acertou: Animação e Próximo
            setScore(prev => prev + 1);
            setAnimating(true); // Ativa animação de saída (Swipe Right)

            setTimeout(() => {
                if (currentIndex + 1 >= 10) {
                    setGameState('won'); // Venceu se chegou no 10
                } else {
                    setCurrentIndex(prev => prev + 1);
                    setAnimating(false); // Reseta animação para o novo card entrar
                }
            }, 500); // Espera 0.5s (tempo da animação CSS)
        } else {
            // Errou: Game Over direto
            setGameState('lost');
        }
    };

    // --- RENDERIZAÇÃO DOS ESTADOS ---



    // JOGO RODANDO
    const currentChar = characters[currentIndex];

    return (
        <div className="cyber-container">
            {/* Styles injetados aqui */}
            <style>{css}</style>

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

// --- CSS ESTILIZADO (CYBERPUNK) ---
const css = `
@import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap');

.cyber-container {
    background-color: #050505;
    color: #00ff41;
    font-family: 'Share Tech Mono', monospace;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    position: relative;
}

/* Efeito de scanline na tela toda */
.cyber-container::before {
    content: " ";
    display: block;
    position: absolute;
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
    background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
    z-index: 2;
    background-size: 100% 2px, 3px 100%;
    pointer-events: none;
}

.hud-header {
    width: 300px;
    display: flex;
    justify-content: space-between;
    margin-bottom: 20px;
    border-bottom: 1px solid #00ff41;
    padding-bottom: 5px;
    text-shadow: 0 0 5px #00ff41;
}

/* O Cartão do Personagem */
.card-frame {
    border: 2px solid #00ff41;
    padding: 15px;
    background: rgba(0, 20, 0, 0.6);
    box-shadow: 0 0 15px #00ff41;
    text-align: center;
    width: 300px;
    position: relative;
    transition: transform 0.5s ease, opacity 0.5s ease;
}

/* Animação de Acerto (Swipe Right) */
.swipe-right {
    transform: translateX(150%) rotate(10deg);
    opacity: 0;
}

/* Animação de Entrada */
.fade-in {
    animation: glitch-anim 0.3s cubic-bezier(.25, .46, .45, .94) both;
}

.image-wrapper {
    position: relative;
    border: 1px solid #333;
    margin-bottom: 15px;
}

.image-wrapper img {
    width: 100%;
    display: block;
    filter: grayscale(80%) contrast(1.2);
}

.scan-overlay {
    position: absolute;
    top: 0; left: 0; width: 100%; height: 100%;
    background: linear-gradient(to bottom, transparent 50%, rgba(0, 255, 65, 0.1) 51%);
    background-size: 100% 4px;
    animation: scan 2s linear infinite;
    pointer-events: none;
}

.char-name {
    margin: 10px 0 5px;
    font-size: 1.5rem;
    text-transform: uppercase;
    color: #fff;
    text-shadow: 2px 0 #f0f, -2px 0 #0ff;
}

/* Botões */
.controls {
    margin-top: 30px;
    display: flex;
    gap: 20px;
    z-index: 10;
}

.cyber-btn {
    background: transparent;
    border: 2px solid;
    padding: 15px 30px;
    font-family: 'Share Tech Mono', monospace;
    font-size: 1.2rem;
    cursor: pointer;
    text-transform: uppercase;
    transition: 0.2s;
    font-weight: bold;
}

.dead-btn {
    border-color: #ff0055;
    color: #ff0055;
    box-shadow: 0 0 5px #ff0055;
}
.dead-btn:hover { background: #ff0055; color: #000; box-shadow: 0 0 20px #ff0055; }

.alive-btn {
    border-color: #00e5ff;
    color: #00e5ff;
    box-shadow: 0 0 5px #00e5ff;
}
.alive-btn:hover { background: #00e5ff; color: #000; box-shadow: 0 0 20px #00e5ff; }

/* Animações e Keyframes */
@keyframes scan {
    0% { background-position: 0 0; }
    100% { background-position: 0 100%; }
}

@keyframes glitch-anim {
    0% { transform: translate(0) }
    20% { transform: translate(-2px, 2px) }
    40% { transform: translate(-2px, -2px) }
    60% { transform: translate(2px, 2px) }
    80% { transform: translate(2px, -2px) }
    100% { transform: translate(0) }
}

.fail-bg { background: #1a0000; }
.success-bg { background: #001a00; }
.neon-text-red { color: #ff0055; text-shadow: 0 0 10px #ff0055; font-size: 3rem; margin-bottom: 0; }
.neon-text-green { color: #00ff41; text-shadow: 0 0 10px #00ff41; font-size: 3rem; margin-bottom: 0; }
`;

export default CyberpunkGame;