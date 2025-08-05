let gameBoard = document.getElementById('game-board');
let timerElement = document.getElementById('timer');
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let timer;
let timeLeft = 60;

// Inicializa el juego
function startGame() {
    // 1. Obtiene y mezcla las cartas existentes del HTML
    cards = Array.from(document.querySelectorAll('.card'));
    const cardsContainer = Array.from(document.querySelectorAll('.card-container'));
    
    // Desordena las cartas
    cardsContainer.sort(() => 0.5 - Math.random());

    // Limpia el tablero y agrega las cartas mezcladas
    gameBoard.innerHTML = '';
    cardsContainer.forEach(container => gameBoard.appendChild(container));

    // Reinicia el estado del juego
    flippedCards = [];
    matchedPairs = 0;
    timeLeft = 60;
    timerElement.textContent = `Tiempo: ${timeLeft}`;

    // Resetea las cartas para una nueva partida
    cards.forEach(card => {
        card.classList.remove('flipped');
        card.style.pointerEvents = 'auto'; // Habilita los clics de nuevo
        card.addEventListener('click', () => flipCard(card));
    });

    // Inicia el temporizador
    startTimer();
}

// Lógica para voltear una carta
function flipCard(card) {
    if (card.classList.contains('flipped') || flippedCards.length >= 2) {
        return;
    }

    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        setTimeout(checkMatch, 1000);
    }
}

// Compara si las dos cartas volteadas son iguales
function checkMatch() {
    const [card1, card2] = flippedCards;

    if (card1.dataset.value === card2.dataset.value) {
        // Coinciden: desactiva las cartas
        card1.style.pointerEvents = 'none';
        card2.style.pointerEvents = 'none';
        matchedPairs++;
    } else {
        // No coinciden: oculta las cartas
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
    }

    flippedCards = [];
    checkWinCondition();
}

// Revisa si el jugador ha ganado
function checkWinCondition() {
    // El número de pares es la mitad de las cartas en el arreglo
    if (matchedPairs === cards.length / 2) { 
        stopTimer();
        const winModal = new bootstrap.Modal(document.getElementById('winModal'));
        winModal.show();
    }
}

// Inicia el temporizador
function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timerElement.textContent = `Tiempo: ${timeLeft}`;
        if (timeLeft <= 0) {
            stopTimer();
            const loseModal = new bootstrap.Modal(document.getElementById('loseModal'));
            loseModal.show();
        }
    }, 1000);
}

// Detiene el temporizador
function stopTimer() {
    clearInterval(timer);
}

// Reinicia el juego
function restartGame() {
    stopTimer();
    startGame();
}

// Inicia el juego al cargar la página
window.onload = startGame;