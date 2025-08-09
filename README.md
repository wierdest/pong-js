# 🏓 pong-js - Etapa 01: Game loop básico 

Vamos iniciar a lógica do jogo, adicionando um game loop básico.

Escolhi fazer isso para ilustrar um pouco do processo de fazer um jogo em geral.

Também quero deixar as próximas etapas menores, acho mais fácil de desenvolver assim

Na próxima etapa iniciaremos o pong em si, com as raquetes e tal

O nosso game loop será um contador decrescente de um tempo de partida.

Ao final do tempo, mostraremos uma mensagem que o jogo terminou, e daremos a possibilidade de reiniciar o jogo apertando enter.

---

🧠 Sobre o game loop

O game loop é o “coração” do jogo: a cada quadro ele atualiza o estado e desenha a tela.
Usaremos requestAnimationFrame para sincronizar com a taxa de atualização do navegador.

🗂️ Arquivos alterados

    public/main.js (novo loop, cronometro, reiniciar) Adicionei comentários sobre o código lá também

    public/index.html (sem mudanças funcionais; apenas garante <canvas id="gameCanvas">)

    public/style.css (sem mudanças)

⏱️ Configuração do tempo

    Duração padrão: 30 segundos (edite no código se quiser).

🎮 Controles

    Enter: reinicia a contagem quando o tempo chega a zero.

---