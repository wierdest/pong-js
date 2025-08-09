// Etapa 0: apenas ajusta o canvas ao tamanho da janela.

// A lógica do jogo começa na Etapa 1.

// Por enquanto só vamos pegar essa estrutura de dados, o canvas
// https://www.w3schools.com/html/html5_canvas.asp
const canvas = document.getElementById('gameCanvas');

// o context é a caixa de ferramentas que o canvas oferece para desenhar na tela 
// ctx é uma convenção de nomenclatura para o context, vê-se muito isso.
// https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D
const ctx = canvas.getContext('2d');

// Imagino que o "game loop" estará aqui

// Por enquanto apenas uma função para desenhar uma parada estática na tela
function desenharTelaDeTeste() {
    // placeholder visual para confirmar que está ok
    //  e te dar uma ideia da nossa "game engine": canvas e context
    ctx.fillStyle = '#1e1e1e';
    // Retângulo, perceba que tem 2 vetores, x, y (posição no canvas) largura, altura
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#888';

    ctx.font = '16px system-ui, sans-serif';

    ctx.fillText('pong-js: servidor Express ok ✔', 16, 28);
}

// uma parada básica do navegador é a responsividade, então é bom garantir isso
function redimensionar() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  // placeholder visual para confirmar que está ok
  desenharTelaDeTeste()

}

window.addEventListener('resize', redimensionar);
redimensionar();
