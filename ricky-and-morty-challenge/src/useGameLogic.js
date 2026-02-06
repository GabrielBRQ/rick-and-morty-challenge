import { useState, useEffect } from 'react';

// --- 1. PREPARANDO OS SONS (Fora do hook) ---
// O caminho começa com / porque está na pasta public
const sfxCorrect = new Audio('/sounds/correct.mp3');
const sfxWrong = new Audio('/sounds/wrong.mp3');

// Ajuste de volume (opcional, 0.0 a 1.0)
sfxCorrect.volume = 0.5;
sfxWrong.volume = 0.5;

export const useGameLogic = () => {
    const [gameState, setGameState] = useState('loading');
    const [characters, setCharacters] = useState([]);
    const [score, setScore] = useState(0);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [animating, setAnimating] = useState(false);

    const fetchGameData = async () => {
        setGameState('loading');
        setCharacters([]);
        setScore(0);
        setCurrentIndex(0);
        setAnimating(false);

        try {
            let validCharacters = [];
            while (validCharacters.length < 10) {
                const needCount = 10 - validCharacters.length;
                const randomIds = Array.from({ length: needCount }, () =>
                    Math.floor(Math.random() * 826) + 1
                );

                const response = await fetch(`https://rickandmortyapi.com/api/character/${randomIds.join(',')}`);
                if (!response.ok) throw new Error('Erro na API');
                
                const data = await response.json();
                const fetchedArray = Array.isArray(data) ? data : [data];
                const filtered = fetchedArray.filter(char => char.status !== "unknown");
                
                validCharacters = [...validCharacters, ...filtered];
            }
            setCharacters(validCharacters.slice(0, 10));
            setGameState('playing');
        } catch (error) {
            console.error("Erro fatal:", error);
            setGameState('error');
        }
    };

    useEffect(() => {
        fetchGameData();
    }, []);

    const handleGuess = (guess) => {
        if (animating) return;

        const currentChar = characters[currentIndex];
        const isCorrect = currentChar.status === guess;

        if (isCorrect) {
            // --- TOCA SOM DE ACERTO ---
            sfxCorrect.currentTime = 0; // Reinicia o áudio (caso o usuário clique rápido)
            sfxCorrect.play(); 
            
            setScore(prev => prev + 1);
            setAnimating(true);

            setTimeout(() => {
                if (currentIndex + 1 >= 10) {
                    setGameState('won');
                } else {
                    setCurrentIndex(prev => prev + 1);
                    setAnimating(false);
                }
            }, 500);
        } else {
            // --- TOCA SOM DE ERRO ---
            sfxWrong.currentTime = 0;
            sfxWrong.play();
            
            setGameState('lost');
        }
    };

    return {
        gameState,
        currentCharacter: characters[currentIndex],
        score,
        animating,
        handleGuess,
        restartGame: fetchGameData
    };
};