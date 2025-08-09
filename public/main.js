// Etapa 0: apenas ajusta o canvas ao tamanho da janela.

// A lógica do jogo começa na Etapa 1.

// Por enquanto só vamos pegar essa estrutura de dados, o canvas
// https://www.w3schools.com/html/html5_canvas.asp
const canvas = document.getElementById('gameCanvas');

// o context é a caixa de ferramentas que o canvas oferece para desenhar na tela 
// ctx é uma convenção de nomenclatura para o context, vê-se muito isso.
// https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D
const ctx = canvas.getContext('2d');

// Mantemos o redimensionamento da tela
function redimensionar() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener('resize', redimensionar);
redimensionar();

const DURACAO_PARTIDA = 10_000 // 10 segundos só pra testes

// Para controlar seu loop, um jogo utiliza estados (states)
const Estado = {
  Rodando: 'rodando',
  Finalizado: 'finalizado'
}

// Estado inicial do loop:
let estadoDoJogo = Estado.Rodando
let tempoInicio = performance.now()
let tempoDecorrido = 0;

// Definido o estado inicial, dá pra definir a função de reiniciar o jogo, que apenas reseta nossas
// variáveis de controle
function reiniciar() {
  estadoDoJogo = Estado.Rodando
  tempoInicio = performance.now()
  tempoDecorrido = 0
}

// essa função de reiniciar será chamada quando o loop estiver terminado e o usuario escolher apertar enter
// o navegador já nos ajuda para implementar controle
window.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && estadoDoJogo === Estado.Finalizado) reiniciar()
})

// A função de loop. Vamos usar requestAnimationFrame para sincronizar 
// https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame
// Essa função do js permite que a gente passe uma função nossa que será chamada toda vez
// que o navegador renderizar a página na tela, então, vamos sincronizar o nosso loop com essa renderização
// essa é a variável que vamos usar para guardar o tempo que o requestAnimationFrame retorna
let tempoDoUltimoFrame;
// o nosso loop vai calcular o diferencial de tempo (delta time)
// atualizar o tempoDoUltimoFrame
// chamar a função de atualizar o estado do jogo
// chamar a função de renderizar os nossos objetos de jogo (no momento só um cronometro)
function loop(agora) {
  // não estamos usando isso aqui, mas vai ser importante e num jogo realé fundamental
  // é o delta time, o diferencial do tempo do animation frame
  // vai ser usado para a nossa "física"!
  const dt = agora - tempoDoUltimoFrame
  
  tempoDoUltimoFrame = agora

  atualizar(agora)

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
function atualizar(agora) {
  if (estadoDoJogo != Estado.Rodando) return
  
  tempoDecorrido = agora - tempoInicio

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
  desenharTexto('pong-js - Etapa 01', canvas.width / 2, canvas.height * 0.25, 24, '#bbb', 'center')

  // tempo restante em segundos
  const milliRestantes = Math.max(0, DURACAO_PARTIDA - tempoDecorrido)
  const segundosRestantes = Math.ceil(milliRestantes / 1000)
  // desenha o nosso cronometro
  desenharTexto(`Tempo restante: ${segundosRestantes}`, canvas.width / 2, canvas.height / 2, 40, '#fff', 'center')

  if (estadoDoJogo === Estado.Finalizado) {
    desenharTexto('Fim de jogo!', canvas.width / 2, canvas.height * 0.65, 36, '#f2c300', 'center');
    desenharTexto('Pressione Enter para reiniciar', canvas.width / 2, canvas.height * 0.72, 20, '#bbb', 'center');
  }
}

// Helper function para desenhar texto, para simplificar um pouco o renderizar
function desenharTexto(texto, x, y, tamanho, cor, alinhamento = 'left') {
  ctx.fillStyle = cor
  ctx.font = `${tamanho}px system-ui, sans-serif`;
  ctx.textAlign = alinhamento
  ctx.textBaseline = 'middle'
  ctx.fillText(texto, x, y)
}
