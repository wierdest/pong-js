# 🏓 pong-js - Etapa 03: pong (bola)

A bola do pong traz um desafio mais interessante

 ## 🧩 movimento autônomo e rebate

Até agora fizemos o movimento a partir de um valor de input (a posição do mouse que o navegador lê o tempo todo, e o pressionar das teclas, observado dentro do loop)

A bola terá que se mover sozinha, ou seja, a mudança do x e y dela acontecerá dentro do loop tal como o controle do player 2.

Para o player 2 observamos o pressionar do botão no loop e, se tiver sido pressionado,

alteramos o valor da coordenada x da posição da raquete de acordo com uma "VELOCIDADE".

Se esse valor vai ser positivo ou negativo, é o que determina a direção (tecla pra cima, ou pra baixo)

Para os dois players, apareceu o problema de limitar a posição na tela, e

criamos uma função útil básica, de limitar um valor a um mínimo e máximo

>clamp(v, min, max)

usamos para limitar o quanto a posição (y) da raquete pode ser aumentada ou diminuída.

O movimento da bola é bem mais complexo que isso, 

é preciso que o objeto seja capaz de se mover livremente na tela, respondendo a uma "física" interna do jogo.

é preciso observar a posição, e também vamos saber a largura e altura para desenhar na tela (w, h) (width e height), acho melhor do que abreviar largura, pq "l" fica ruim de ver. 

a direção da bola deve mudar quando ela colidir com as bordas da tela e com as raquetes,

então vamos ter também 2 velocidades, vx e vy.

quando a bola quicar na borda superior ou inferior da tela, a direção será invertida totalmetne (vx, e vy)

quando a bola **rebater** nas raquetes, a direção vx (horizontal) será invertida, e vamos considerar o ponto de contato para ajustar o ângulo (a relação entre vx e vy nesse eixo)

>Nesse ponto, temos a principal questão da "física / matemática" do pong, com relação à jogabilidade: usar ```radianos``` ou o ```teorema de pitágoras``` para decidir o rebate da bola.

Isso influencia em quais valores temos que alterar para tunar a jogabilidade

Adicionei os dois algoritmos, para ilustrar.

Adicionei uns "Knobs", valores que poderíamos trocar para modificar a jogabilidade, e para testes também

Adicionei uma função de lançar a bola horizontalmente só pra ajudar a testar.

um bom teste é usar o player2, adicionando um valor simples no y, na função centralizarRaquetes do player 2 e rodar o teste, alterando os valores no KNOB. conforme a tabela abaixo.

A principal diferença é que a bola vai ter um angulo mais agudo se a dificuldade estiver mais difícil.

Em dificuldades mais fáceis a bola vai para frente mais facilmente.


| Dificuldade | Ângulo máx | Fórmula `Math.sin`      | LIMITE\_FRACAO\_VY |
| ----------- | ---------- | ----------------------- | ------------------ |
| Fácil       | 30°        | `Math.sin(Math.PI / 6)` | **0.5**            |
| Normal      | 45°        | `Math.sin(Math.PI / 4)` | **0.7071**         |
| Difícil     | 60°        | `Math.sin(Math.PI / 3)` | **0.8660**         |


No final das contas, seria a mesma coisa, tem como ter essa equivalência, mas é uma questão de como pensar o algoritmo. 

Acho mais fácil alterar o dividendo de PI, com mais precisão no ajuste.

Usar Pitágoras pode ser que tenha um ajuste mais fino, mas pode ter mudanças menos perceptíveis.

Se eu não fosse me preocupar com esse quesito no design do jogo, usaria pitágoras, com um valor tipo
```0.9```
que traria resultados interessantes sem precisar mexer nisso.

A maior parte das implementações que vi, usa radianos.

---
O próximo ponto é o contato com as bordas é muito semelhante com o clamp que fazemos para limitar as raquetes,

mas vamos precisar fazer uma conta, multiplicar vy por -1, invertendo direção.

Então, tempos colisão, que é mais interessante, 

utilizaremos uma técnica chamada de aabb, axis aligned bounding box (conferir o alinhamento de dois retângulos)

Um diagrama muito útil sobre isso para desenvolvimento de jogos em geral

```

          eixo X →
          
         (x, y)                           (x + w, y)
           ┌───────────────────────────────┐
           │███████████████████████████████│  ← h (altura)
   eixo Y  │███████████████████████████████│
     ↓     │███████████████████████████████│
           └───────────────────────────────┘
         (x, y + h)                   (x + w, y + h)


Legenda:

    (x, y) → canto superior esquerdo do retângulo (posição inicial no canvas)

    w → largura do retângulo (horizontal)

    h → altura do retângulo (vertical)

    As coordenadas crescem para a direita no eixo X e para baixo no eixo Y no sistema de coordenadas do Canvas

    Esse diagrama mostra exatamente os valores usados no teste de colisão AABB.

    Para dois retângulos A e B, existe colisão se:

        1. O lado esquerdo de A (`A.x`) está à esquerda do lado direito de B (`B.x + B.w`)
        2. O lado direito de A (`A.x + A.w`) está à direita do lado esquerdo de B (`B.x`)
        3. O topo de A (`A.y`) está acima do fundo de B (`B.y + B.h`)
        4. O fundo de A (`A.y + A.h`) está abaixo do topo de B (`B.y`)

    Visualmente: 
    - Estamos comparando o `x` e o `x + w` (largura) para sobreposição horizontal.
    - E o `y` e o `y + h` (altura) para sobreposição vertical.
    - Se há sobreposição nos dois eixos ao mesmo tempo → colisão detectada.

```

🎯 Objetivos

    Adicionar um objeto bola com ```{ x, y, w, h, vx, vy }.```

    Atualizar a posição da bola usando dt.

    Quicar no topo e fundo (inverter vy).

    Rebater nas raquetes (inverter vx + ajustar ângulo com base no ponto de contato). (Deixei os dois algoritmos possíveis)

    Resetar a bola ao sair da tela (por enquanto, sem pontuação).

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

Implementamos a lógica básica do pong junto

com um estudo interessante sobre a utilização de radianos ou pitágoras no algoritmo de rebate

O código está definitivamente embolado em apenas um arquivo

Se a ideia é continuar desenvolvendo, os próximos passos seriam:

pensar em melhorias, priorizar essas melhorias e pensar numa arquitetura para implementar
