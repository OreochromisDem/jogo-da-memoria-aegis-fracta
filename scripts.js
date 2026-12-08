// Aegis Fracta — Memória das Ruínas
// Base: tutorial "Jogo da Memória" (Marina Ferreira), em JavaScript puro.
// Personalizações: tema do jogo Aegis Fracta, placar (jogadas, tempo, pares),
// recorde salvo no navegador, embaralhamento animado e tela de vitória.

const cards = document.querySelectorAll('.memory-card');
const TOTAL_PARES = cards.length / 2;

const elJogadas = document.getElementById('jogadas');
const elTempo = document.getElementById('tempo');
const elPares = document.getElementById('pares');
const elRecorde = document.getElementById('recorde');
const elVitoria = document.getElementById('vitoria');
const elVitoriaTexto = document.getElementById('vitoria-texto');

let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;

let jogadas = 0;
let paresEncontrados = 0;
let segundos = 0;
let cronometro = null;

// ---------- Lógica principal (estrutura do tutorial) ----------

function flipCard() {
  if (lockBoard) return;
  if (this === firstCard) return;

  iniciarCronometro();
  this.classList.add('flip');

  if (!hasFlippedCard) {
    // primeiro clique
    hasFlippedCard = true;
    firstCard = this;
    return;
  }

  // segundo clique
  secondCard = this;
  jogadas++;
  atualizarPlacar();
  checkForMatch();
}

function checkForMatch() {
  const isMatch = firstCard.dataset.framework === secondCard.dataset.framework;
  isMatch ? disableCards() : unflipCards();
}

function disableCards() {
  firstCard.removeEventListener('click', flipCard);
  secondCard.removeEventListener('click', flipCard);

  // efeito personalizado: brilho dourado no par encontrado
  firstCard.classList.add('par');
  secondCard.classList.add('par');

  paresEncontrados++;
  atualizarPlacar();
  resetBoard();

  if (paresEncontrados === TOTAL_PARES) {
    setTimeout(vencer, 700);
  }
}

function unflipCards() {
  lockBoard = true;

  // efeito personalizado: as cartas erradas tremem antes de desvirar
  firstCard.classList.add('erro');
  secondCard.classList.add('erro');

  setTimeout(() => {
    firstCard.classList.remove('flip', 'erro');
    secondCard.classList.remove('flip', 'erro');
    resetBoard();
  }, 1100);
}

function resetBoard() {
  [hasFlippedCard, lockBoard] = [false, false];
  [firstCard, secondCard] = [null, null];
}

// ---------- Embaralhar com animação ----------
// Técnica FLIP: guarda a posição de cada carta, troca a ordem (CSS "order"),
// mede a nova posição e anima a carta do lugar antigo até o novo.

function shuffle(animar = true) {
  const antes = new Map();
  cards.forEach(card => antes.set(card, card.getBoundingClientRect()));

  cards.forEach(card => {
    const randomPos = Math.floor(Math.random() * cards.length);
    card.style.order = randomPos;
  });

  if (!animar || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return Promise.resolve();

  const animacoes = [];

  cards.forEach((card, i) => {
    const de = antes.get(card);
    const para = card.getBoundingClientRect();
    const dx = de.left - para.left;
    const dy = de.top - para.top;
    const giro = (Math.random() < 0.5 ? -1 : 1) * (180 + Math.random() * 180);

    card.classList.add('embaralhando');
    const animacao = card.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) rotate(0deg) scale(1)` },
        { transform: `translate(${dx / 2}px, ${dy / 2}px) rotate(${giro / 2}deg) scale(.8)`, offset: 0.5 },
        { transform: 'translate(0, 0) rotate(0deg) scale(1)' }
      ],
      { duration: 700, delay: i * 35, easing: 'cubic-bezier(.5, 0, .3, 1.3)' }
    );
    animacao.onfinish = () => card.classList.remove('embaralhando');
    animacoes.push(animacao.finished);
  });

  // resolve quando todas as cartas chegam ao novo lugar
  return Promise.all(animacoes);
}

// ---------- Placar, cronômetro e recorde ----------

function formatarTempo(total) {
  const m = String(Math.floor(total / 60)).padStart(2, '0');
  const s = String(total % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function iniciarCronometro() {
  if (cronometro) return;
  cronometro = setInterval(() => {
    segundos++;
    elTempo.textContent = formatarTempo(segundos);
  }, 1000);
}

function pararCronometro() {
  clearInterval(cronometro);
  cronometro = null;
}

function atualizarPlacar() {
  elJogadas.textContent = jogadas;
  elPares.textContent = `${paresEncontrados}/${TOTAL_PARES}`;
}

function lerRecorde() {
  try {
    return JSON.parse(localStorage.getItem('aegisfracta-recorde'));
  } catch {
    return null;
  }
}

function mostrarRecorde() {
  const r = lerRecorde();
  elRecorde.textContent = r ? `${r.jogadas} / ${formatarTempo(r.segundos)}` : '—';
}

function vencer() {
  pararCronometro();
  const anterior = lerRecorde();
  const novoRecorde = !anterior || jogadas < anterior.jogadas ||
    (jogadas === anterior.jogadas && segundos < anterior.segundos);

  if (novoRecorde) {
    localStorage.setItem('aegisfracta-recorde', JSON.stringify({ jogadas, segundos }));
    mostrarRecorde();
  }

  elVitoriaTexto.innerHTML =
    `Você reuniu as ${TOTAL_PARES} relíquias em <strong>${jogadas} jogadas</strong> ` +
    `e <strong>${formatarTempo(segundos)}</strong>.` +
    (novoRecorde ? '<br>Novo recorde!' : '');
  elVitoria.hidden = false;
}

// ---------- Reiniciar ----------

function reiniciar() {
  elVitoria.hidden = true;
  pararCronometro();
  resetBoard();
  lockBoard = true;

  jogadas = 0;
  paresEncontrados = 0;
  segundos = 0;
  elTempo.textContent = formatarTempo(0);
  atualizarPlacar();

  const haviaCartaVirada = [...cards].some(c => c.classList.contains('flip'));

  cards.forEach(card => {
    card.classList.remove('flip', 'par', 'erro');
    card.removeEventListener('click', flipCard);
    card.addEventListener('click', flipCard);
  });

  // espera as cartas desvirarem antes de embaralhar
  setTimeout(() => {
    shuffle(true).then(() => { lockBoard = false; });
  }, haviaCartaVirada ? 600 : 0);
}

document.getElementById('reiniciar').addEventListener('click', reiniciar);
document.getElementById('jogar-novamente').addEventListener('click', reiniciar);

// Início: embaralha sem animação (como a IIFE do tutorial) e depois anima.
(function iniciar() {
  shuffle(false);
  mostrarRecorde();
  cards.forEach(card => card.addEventListener('click', flipCard));
  // o tabuleiro fica travado até a animação inicial terminar
  lockBoard = true;
  window.addEventListener('load', () => {
    shuffle(true).then(() => { lockBoard = false; });
  });
})();
