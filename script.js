// seleciona os elementos da interface
const scoreEl = document.getElementById('score');
const roundEl = document.getElementById('round');
const colorCodeEl = document.getElementById('color-code');
const optionsContainer = document.getElementById('options-container');
const feedbackEl = document.getElementById('feedback-message');
const resetButton = document.getElementById('reset-button');

// controla o estado do jogo
class Game {
  constructor() {
    this.optionsCount = 4;     // quantidade de cores por rodada
    this.colors = [];          // cores geradas aleatoriamente
    this.correctColor = null;  // a cor correta a ser adivinhada
    this.score = 0;            // pontuação do jogador
    this.round = 1;            // rodada atual
  }

  // gera uma cor aleatória 
  generateRandomColor() {
    const letras = '0123456789ABCDEF';
    let cor = '#';
    for (let i = 0; i < 6; i++) {
      cor += letras[Math.floor(Math.random() * 16)];
    }
    return cor;
  }

  // começa uma nova rodada gerando novas cores
  startNewRound() {
    this.colors = [];
    for (let i = 0; i < this.optionsCount; i++) {
      this.colors.push(this.generateRandomColor());
    }
    const index = Math.floor(Math.random() * this.optionsCount);
    this.correctColor = this.colors[index];
  }
}

// cria uma instância do jogo
const game = new Game();

// atualiza a interface com os dados atuais do jogo
function renderGame() {
  scoreEl.textContent = game.score;
  roundEl.textContent = game.round;
  colorCodeEl.textContent = game.correctColor;
  feedbackEl.textContent = '';
  resetButton.classList.remove('visible');
  optionsContainer.innerHTML = '';

  game.colors.forEach(cor => {
    const opcao = criarOpcaoDeCor(cor);
    optionsContainer.appendChild(opcao);
  });
}

// função auxiliar para criar um botão de cor
function criarOpcaoDeCor(cor) {
  const div = document.createElement('div');
  div.className = 'color-option';
  div.style.backgroundColor = cor;
  div.dataset.color = cor;
  return div;
}

// clique nas cores
function handleColorClick(event) {
  const corClicada = event.target.dataset.color;
  if (!corClicada) return;

  if (corClicada === game.correctColor) {
    feedbackEl.textContent = 'Correto!';
    game.score++;
  } else {
    feedbackEl.textContent = `Errado! A cor era ${game.correctColor}`;
  }

  resetButton.classList.add('visible');
  bloquearCores();
}

// desativa cliques nas opções de cor após escolha
function bloquearCores() {
  document.querySelectorAll('.color-option').forEach(opcao => {
    opcao.style.pointerEvents = 'none';
  });
}

// clique no botão "Próxima Rodada"
function proximaRodada() {
  game.round++;
  game.startNewRound();
  renderGame();
}

// inicia o jogo assim que a página carrega
function iniciarJogo() {
  game.startNewRound();
  renderGame();
}

// eventos
optionsContainer.addEventListener('click', handleColorClick);
resetButton.addEventListener('click', proximaRodada);

// começa o jogo
iniciarJogo();
