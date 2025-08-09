# 🏓 pong-js - Etapa 02: pong (raquetes)

Pong é um projeto maneiro pq eu imagino logo como um jogo com dois jogadores.
No nosso caso facilita muito se tomarmos a decisão de fazer o protótipo com 2 jogadores humanos.

Objetivos dessa etapa:

desenharemos dois retângulos na tela um de cada lado, como o jogo pong normal.
adicionaremos controle da posição das raquetes, 
a da esquerda como player1, será movida pela posição do mouse
a da direita como player2, será movida pelas setas pra cima e pra baixo

---

🧠 Sobre a implementação

O game loop é o “coração” do jogo: a cada quadro ele atualiza o estado e desenha a tela.
Usaremos requestAnimationFrame para sincronizar com a taxa de atualização do navegador.

🗂️ Arquivos alterados

    public/main.js (raquetes, movimento) Adicionei comentários sobre o código lá também

    public/index.html (sem mudanças funcionais; apenas garante <canvas id="gameCanvas">)

    public/style.css (sem mudanças)

🎮 Controles

    Mouse: player1
    Setas: player2
    Enter: reinicia a contagem quando o tempo chega a zero.

---

Na próxima etapa desenharemos a bola, e faremos a conferência de colisão.
O código já está ficando meio embolado para apenas um arquivo
talvez seja o caso de começar a pensar em separar a implementação em vários arquivos, pra facilitar