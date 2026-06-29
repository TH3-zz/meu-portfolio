// Variáveis do Estado do Cronômetro
let timerId = null;
let timeLeft = 25 * 60; // 25 minutos convertidos em segundos
let isWorkMode = true; // Controla se está no modo foco (true) ou pausa (false)

// Elementos mapeados do HTML
const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const modeText = document.getElementById('mode-text');

// Função para atualizar os números na tela
function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    // Adiciona um zero à esquerda se o número for menor que 10
    minutesDisplay.textContent = minutes < 10 ? '0' + minutes : minutes;
    secondsDisplay.textContent = seconds < 10 ? '0' + seconds : seconds;
}

// Função executada a cada 1 segundo pelo Intervalo
function countdown() {
    if (timeLeft > 0) {
        timeLeft--;
        updateDisplay();
    } else {
        // Quando o tempo zera, alterna o modo automaticamente
        clearInterval(timerId);
        timerId = null;
        
        isWorkMode = !isWorkMode; // Inverte o modo
        
        if (isWorkMode) {
            modeText.textContent = "Foco Ativo";
            timeLeft = 25 * 60; // Reseta para 25 minutos de foco
            alert("Hora de focar na programação! 💻");
        } else {
            modeText.textContent = "Pausa Ativa";
            timeLeft = 5 * 60; // Altera para 5 minutos de pausa
            alert("Bom trabalho! Faça uma pausa para descansar. ☕");
        }
        
        updateDisplay();
        startTimer(); // Inicia o próximo ciclo automaticamente
    }
}

// Função para iniciar o cronômetro
function startTimer() {
    // Evita criar múltiplos intervalos se o usuário clicar várias vezes
    if (timerId === null) {
        timerId = setInterval(countdown, 1000);
    }
}

// Função para pausar o cronômetro
function pauseTimer() {
    clearInterval(timerId);
    timerId = null;
}

// Função para resetar o cronômetro para o estado original
function resetTimer() {
    clearInterval(timerId);
    timerId = null;
    isWorkMode = true;
    modeText.textContent = "Foco Ativo";
    timeLeft = 25 * 60;
    updateDisplay();
}

// Ouvintes de Eventos (Cliques nos botões)
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

// Inicializa a tela com os valores corretos ao carregar
updateDisplay();
