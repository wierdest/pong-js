// Etapa 0: apenas ajusta o canvas ao tamanho da janela.

// A lógica do jogo começa na Etapa 1.

// Por enquanto só vamos pegar essa estrutura de dados, o canvas
// https://www.w3schools.com/html/html5_canvas.asp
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
}

// essa função de reiniciar será chamada quando o loop estiver terminado e o usuario escolher apertar enter
// o navegador já nos ajuda para implementar controle
window.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && estadoDoJogo === Estado.Finalizado) reiniciar()
})

// Raquetes
const LARGURA_RAQUETE = 16
const ALTURA_RAQUETE = 100
const PADDING = 24
// o player 2 será movido com as setas, então precisamos de uma velocidade, px/s 
// isso pq o evento do mouse é processado de forma instantânea, e o evento de pressionar uma tecla 
// acontece uma vez e muda um estado
const VELOCIDADE_P2 = 480 

// jogadores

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
  player2.y = (canvas.height - player2.h) / 2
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
  desenharTexto('pong-js - Etapa 02', canvas.width / 2, canvas.height * 0.28, 24, '#bbb', 'center')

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
