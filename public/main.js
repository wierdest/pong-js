// Etapa 03: adiciona a bola do pong
// adicionamos essa variável de teste, para ilustrar as escolhas dos algoritmos de rebote
const TESTANDO = true


const canvas = document.getElementById('gameCanvas')

// o context é a caixa de ferramentas que o canvas oferece para desenhar na tela 
// ctx é uma convenção de nomenclatura para o context, vê-se muito isso.
// https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D
const ctx = canvas.getContext('2d')

// Mantemos o redimensionamento da tela
function redimensionar() {
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
}

window.addEventListener('resize', redimensionar)
redimensionar()

const DURACAO_PARTIDA = 10_000 // 10 segundos só pra testes

// Para controlar seu loop, um jogo utiliza estados (states)
const Estado = {
  Rodando: 'rodando',
  Finalizado: 'finalizado'
}

// Estado inicial do loop:
let estadoDoJogo = Estado.Rodando
let tempoInicio = performance.now()
let tempoDecorrido = 0

// Definido o estado inicial, dá pra definir a função de reiniciar o jogo, que apenas reseta nossas
// variáveis de controle
function reiniciar() {
  estadoDoJogo = Estado.Rodando
  tempoInicio = performance.now()
  tempoDecorrido = 0
  centralizarPosicaoDasRaquetes()
  centralizarBola()
  lancarBola() // com teste horizontal
}

// essa função de reiniciar será chamada quando o loop estiver terminado e o usuario escolher apertar enter
// o navegador já nos ajuda para implementar controle
window.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && estadoDoJogo === Estado.Finalizado) reiniciar()
})

// -------- Raquetes
const LARGURA_RAQUETE = 16
const ALTURA_RAQUETE = 100
const PADDING = 24
// o player 2 será movido com as setas, então precisamos de uma velocidade, px/s 
// isso pq o evento do mouse é processado de forma instantânea, e o evento de pressionar uma tecla 
// acontece uma vez e muda um estado
const VELOCIDADE_P2 = 480 

// ------ Jogadores

const player1 = {
  x: PADDING,
  y: 0,
  w: LARGURA_RAQUETE,
  h: ALTURA_RAQUETE
}

const player2 = {
  x: 0, // ajuste na função de redimensionamento
  y: 0,
  w: LARGURA_RAQUETE,
  h: ALTURA_RAQUETE
}

function centralizarPosicaoDasRaquetes() {
  player1.y = (canvas.height - player1.h) / 2
  player2.x = canvas.width - PADDING - player2.w

  // Testando!! Mude o angulo no Knob para uma das dificuldades sugeridas, para ver a diferença
  player2.y = (canvas.height - player2.h) / 2 + (TESTANDO ? 20 : 0) 

}
centralizarPosicaoDasRaquetes()
// do mesmo modo que redimensionamos o canvas, ajustamos a posição das raquetes no evento do resize da tela
window.addEventListener('resize', centralizarPosicaoDasRaquetes)

// Controles
// o principal problema do movimento do pong é limitar a posição das raquetes nos limites da tela do jogo
// essa função utilitária será usada para isso. Deixei com a nomeação da operação em game engines e libs gráficas
function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v))
}

// p1 = mouse
// o mouse atualiza direto, então é tranquilo:
canvas.addEventListener('mousemove', (e) => {
  const rect = canvas.getBoundingClientRect()
  // só queremos a posição do eixo vertical, y
  const mouseY = e.clientY - rect.top
  // seta a posição do jogador, limitando essa posição na tela
  player1.y = clamp(mouseY - player1.h / 2, 0, canvas.height - player1.h)
})

// p2 - teclado

const teclas = { up: false, down: false }

// apertando a tecla
window.addEventListener('keydown', (e) => {
  // as setas tem um evento padrão no navegador, então prevenimos ele
  if (e.key === 'ArrowUp') {
    teclas.up = true
    e.preventDefault()
  }

  if (e.key === 'ArrowDown') {
    teclas.down = true
    e.preventDefault()
  }
})

// soltando a tecla
window.addEventListener('keyup', (e) => {
   if (e.key === 'ArrowUp') {
    teclas.up = false
    e.preventDefault()
  }

  if (e.key === 'ArrowDown') {
    teclas.down = false
    e.preventDefault()
  }
})

// ------- Bola

const TAMANHO_BOLA = 14
const VELOCIDADE_BOLA = 420

const bola = { x: 0, y: 0, w: TAMANHO_BOLA, h: TAMANHO_BOLA , vx: 0, vy: 0 }
// o mesmo que fizemos, para iniciar o jogo

function centralizarBola() {
  bola.x = (canvas.width  - bola.w) / 2;
  bola.y = (canvas.height - bola.h) / 2;
}

centralizarBola()

// funcao para iniciar a direção da bola
// adicionei essa função de teste para verificar o rebate na bola
// Se TESTANDO estiver true, o player2 inicia um pouquinho para baixo pra testar o ângulo de rebote
// para lançar a bola normalmente é só setar como false
function lancarBolaHorizontalEsquerda() {
  // direção X aleatória (direita ou esquerda)
  bola.vx = -VELOCIDADE_BOLA
  bola.vy = 0
}
function lancarBola() {
  // dirX é 1 ou -1
  if (TESTANDO) {
    lancarBolaHorizontalEsquerda()
    return

  }
  const dirX = Math.random() < 0.5 ? 1 : -1
  // dirY é um número entre -1 e 1 ()
  const dirY = Math.random() * 2 - 1

  // aqui tem uma parada muito útil também, muito usada em jogos
  // normalização. 
  // a gente quer que a nossa velocidade total (vx + vy) seja controlada pela variável VELOCIDADE_BOLA
  // se a gente não fizer isso, com os valores que temos,
  // se dirY = 0, a bola iria chapada na horizontal (estranho)
  // se dirY = 0.8, a bola se moveria extremamente rápido, não haveria equilíbrio na mudança de rapidez
  // A normalização vai ajustar vx e vy, para que a soma total sempre dê 420.
  // isso tb é uma receita de bolo de jogos, normalização:
  // calcula a magnitude (comprimento) do vetor (força)
  const len = Math.hypot(1, Math.abs(dirY))
  // multiplica a dir pela velocidade que usamos para normalizar e divide pela magnitude
  bola.vy = (VELOCIDADE_BOLA * dirY) / len
  bola.vx = (VELOCIDADE_BOLA * dirX) / len

}
// já inicia o jogo com a bola em movimento
lancarBola() // com testes


// Colisão retângulo com retângulo (escrevemos no README sobre)
function aabb(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  )
}

// Como dito no README, temos duas abordagens para a lógica física do rebate
// vou criar um objeto de "knobs", para poder verificar mudanças nessa lógica que afetem a nossa jogabilidade

const KNOBS = {
  METODO_REBATE: "radianos", // ou "radianos"
  LIMITE_FRACAO_VY: 0.9, // usado para o método que usa pitágoras, seria o seno do ANGULO_MAX: 0.707 ~ 45°, 0.5 ~ 30°, 0.866 ~ 60°
  ANGULO_MAXIMO: Math.PI / 4, // usando para o método que usa radianos, padrão 45 graus
  MIN_VX_APOS: 0 // se for diferente de zero, garante que NUNCa acontecerá da bola "dançar" na frente da raquete ou até ficar presa nela, se vx for muito pequeno
}

function rebaterNaRaqueteComPitagoras(raquete) {
  // calcula aonde a bola bateu na raquete
  const centroDaRaquete = raquete.y + raquete.h / 2
  const centroDaBola = bola.y + bola.h / 2
  // mais uma normalização, o offset mostra se a bola bateu no centro (0), topo -1 ou baixo 1
  let offset = (centroDaBola - centroDaRaquete) / (raquete.h / 2)
  // limita a fração vertical (vy / velocidade)
  offset = clamp(offset, -KNOBS.LIMITE_FRACAO_VY, KNOBS.LIMITE_FRACAO_VY)
  // mantem a velocidade total
  const velocidade = Math.hypot(bola.vx, bola.vy) || VELOCIDADE_BOLA
  // rebate, inverte direção
  const dirX = bola.vx > 0 ? -1 : 1 
  // componente vertical do vetor, proporcional ao ponto de contato
  const novoVy = velocidade * offset
  // componente horizontal do vetor, teorema de pitágoras, a soma dos quadrados dos catetos...
  // a velocidadeTotal é a hipotenusa
  // esse 0.001 é pra evitar o caso do valor dentro da função sqrt seja negativo ou 0, 
  // e também para deixar os casos extremos mais suaves quando o offset for 1 ou 0
  // o offset, o MAXIMO_BOUNCE_BOLA e esse valor são bons valores para criar dificuldade no jogo,
  // já que definem o "comportamento" da raquete
  let novoVx = Math.sign(dirX) * Math.sqrt(Math.max(velocidade * velocidade - novoVy * novoVy, 0.001))
  
  // mínimo horizontal opcional
  if (KNOBS.MIN_VX_APOS > 0 && Math.abs(novoVx) < KNOBS.MIN_VX_APOS) {
    novoVx = Math.sign(novoVx || dirX) * KNOBS.MIN_VX_APOS;
    // reescala para manter velocidade aproximado (opcional)
    const s = Math.hypot(novoVx, novoVy) || velocidade;
    novoVx = (novoVx / s) * velocidade;
  }

  bola.vy = novoVy
  bola.vx = novoVx

  // reposiciona a bola para fora da raquete, evita que bola fique agarrada na raquete
  if (dirX > 0) {
    // esquerda
    bola.x = raquete.x + raquete.w
  } else {
    // direita
    bola.x = raquete.x - bola.w
  }

}

function rebaterNaRaqueteComRadianos(raquete) {
  // calcula aonde a bola bateu na raquete
  const centroDaRaquete = raquete.y + raquete.h / 2
  const centroDaBola = bola.y + bola.h / 2
  // mais uma normalização, o offset mostra se a bola bateu no centro (0), topo -1 ou baixo 1
  let offset = (centroDaBola - centroDaRaquete) / (raquete.h / 2)
  
  offset = clamp(offset, -1, 1)

  const angulo = offset * KNOBS.ANGULO_MAXIMO

  // mantem a velocidade total
  const velocidade = Math.hypot(bola.vx, bola.vy) || VELOCIDADE_BOLA
  // rebate, inverte direção
  const dirX = bola.vx > 0 ? -1 : 1 

  let novoVx = Math.cos(angulo) * velocidade * dirX;

  let novoVy = Math.sin(angulo) * velocidade;

  // mínimo horizontal opcional
  if (KNOBS.MIN_VX_APOS > 0 && Math.abs(novoVx) < KNOBS.MIN_VX_APOS) {
    novoVx = Math.sign(novoVx || dirX) * KNOBS.MIN_VX_APOS;
    // reescala para manter velocidade aproximado (opcional)
    const s = Math.hypot(novoVx, novoVy) || velocidade;
    novoVx = (novoVx / s) * velocidade;
  }

  bola.vy = novoVy
  bola.vx = novoVx

  // reposiciona a bola para fora da raquete, evita que bola fique agarrada na raquete
  if (dirX > 0) {
    // esquerda
    bola.x = raquete.x + raquete.w
  } else {
    // direita
    bola.x = raquete.x - bola.w
  }

}

function rebaterNaRaquete(raquete) {
  if (KNOBS.METODO_REBATE === 'radianos') {
    rebaterNaRaqueteComRadianos(raquete);
  } else {
    rebaterNaRaqueteComPitagoras(raquete);
  }
}

// A função de loop. Vamos usar requestAnimationFrame para sincronizar 
// https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame
// Essa função do js permite que a gente passe uma função nossa que será chamada toda vez
// que o navegador renderizar a página na tela, então, vamos sincronizar o nosso loop com essa renderização
// essa é a variável que vamos usar para guardar o tempo que o requestAnimationFrame retorna
let tempoDoUltimoFrame
// o nosso loop vai calcular o diferencial de tempo (delta time)
// atualizar o tempoDoUltimoFrame
// chamar a função de atualizar o estado do jogo
// chamar a função de renderizar os nossos objetos de jogo (no momento só um cronometro)
function loop(agora) {
  // não estamos usando isso aqui, mas vai ser importante e num jogo realé fundamental
  // é o delta time, o diferencial do tempo do animation frame
  // vamos usar agora para mover o player2
  const dt = agora - tempoDoUltimoFrame
  
  tempoDoUltimoFrame = agora

  atualizar(dt, agora)

  renderizar()

  requestAnimationFrame(loop)
}
// Com essa função de loop, iniciaremos o loop assim, como dito, usando requestAnimationFrame
// o t é o 
requestAnimationFrame((t) => {
  // esse t é o em que o navegador vai desenhar o próximo frame na tela
  tempoDoUltimoFrame = t
  requestAnimationFrame(loop)
})

// Atualiza o estado do jogo de acordo com a duração da partida definida
// agora vamos passar o dt para mover o player2
function atualizar(dt, agora) {
  if (estadoDoJogo != Estado.Rodando) return
  
  tempoDecorrido = agora - tempoInicio

  // movimento do player2
  // a direção pra cima é -1, já que a posição 0, 0 é o canto superior esquerdo
  const dir = (teclas.up ? -1 : 0) + (teclas.down ? 1 : 0)

  if (dir !== 0) {
    // movimento em função do delta time
    player2.y += dir * VELOCIDADE_P2 * (dt / 1000)
    // limita a posição com os limite do canvas
    player2.y = clamp(player2.y, 0, canvas.height - player2.h)

  }

  // movimento da bola
  bola.x += bola.vx * (dt / 1000)
  bola.y += bola.vy * (dt / 1000)

  // colisão com borda superior e inferior da tela
  if (bola.y <= 0) {
    // de cima
    bola.y = 0
    bola.vy *= -1
  } else if (bola.y + bola.h > canvas.height) {
    // de baixo
    bola.y = canvas.height - bola.h
    bola.vy *= -1
  }

  // colisão com raquete
  if (aabb(bola, player1) && bola.vx < 0) {
    rebaterNaRaquete(player1)
  } else if (aabb(bola, player2) && bola.vx > 0) {
    rebaterNaRaquete(player2)
  }

  // gooooool!!!
  if (bola.x + bola.w < 0 || bola.x > canvas.width) {
    centralizarBola()
    lancarBola()
  }

  if (tempoDecorrido >= DURACAO_PARTIDA) {
    tempoDecorrido = DURACAO_PARTIDA
    estadoDoJogo = Estado.Finalizado
  }

}

// É a nossa função que desenha na tela
function renderizar() {
  // fundo 
  ctx.fillStyle = '#111'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  // título
  desenharTexto('pong-js - Etapa 03', canvas.width / 2, canvas.height * 0.28, 24, '#bbb', 'center')

  // tempo restante em segundos
  const milliRestantes = Math.max(0, DURACAO_PARTIDA - tempoDecorrido)
  const segundosRestantes = Math.ceil(milliRestantes / 1000)
  // desenha o nosso cronometro
  desenharTexto(`Tempo restante: ${segundosRestantes}`, canvas.width / 2, canvas.height / 2, 40, '#fff', 'center')

  desenharLinhaDeCentro()
  
  // desenhar as raquetes

  ctx.fillStyle = '#e6e6e6'
  ctx.fillRect(player1.x, player1.y, player1.w, player1.h)
  ctx.fillRect(player2.x, player2.y, player2.w, player2.h)
  
  // desenhar bola
  ctx.fillStyle = '#f2c300';
  ctx.fillRect(bola.x, bola.y, bola.w, bola.h);

  if (estadoDoJogo === Estado.Finalizado) {
    desenharTexto('Fim de jogo!', canvas.width / 2, canvas.height * 0.65, 36, '#f2c300', 'center')
    desenharTexto('Pressione Enter para reiniciar', canvas.width / 2, canvas.height * 0.72, 20, '#bbb', 'center')
  }
}

// Helper function para desenhar a linha tracejada clássica do pong
function desenharLinhaDeCentro() {
  const alturaDoTraco = 12
  const espaco = 8
  const x = canvas.width / 2 -1
  ctx.fillStyle = '#333'
  for (let y = 0; y < canvas.height; y += alturaDoTraco + espaco) {
    ctx.fillRect(x, y, 2, alturaDoTraco)
  }
}

// Helper function para desenhar texto, para simplificar um pouco o renderizar
function desenharTexto(texto, x, y, tamanho, cor, alinhamento = 'left') {
  ctx.fillStyle = cor
  ctx.font = `${tamanho}px system-ui, sans-serif`
  ctx.textAlign = alinhamento
  ctx.textBaseline = 'middle'
  ctx.fillText(texto, x, y)
}
