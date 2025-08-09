# 🏓 pong-js - Etapa 00: Inicialização com NPM e servidor Express

Este é o início do projeto **pong-js**, um jogo local de Pong feito em JavaScript moderno, estruturado por etapas com Git.

---

## ✅ Etapa 0: Inicializar com npm e criar servidor Express

### Sobre o Node e o NPM

- **npm** é o gerenciador de pacotes do Node.
- **Node.js** é um ambiente que permite rodar JavaScript fora do navegador, como em servidores.

No Windows, a melhor forma de instalar o Node e o npm é usando o [nvm-windows](https://github.com/coreybutler/nvm-windows), que facilita a troca de versões e atualizações.

---

### Por que já começar com um servidor?

JavaScript roda direto no navegador, então **não seria necessário um servidor** só para carregar arquivos estáticos.  
Mas como o projeto poderá ser dividido em módulos (ES Modules), e navegadores não permitem `import` de arquivos locais (`file://`), **precisamos de um servidor** para servir os arquivos corretamente.

Além disso, usar o Express já nos prepara para estender o projeto no futuro, se quisermos.

Esse código de criação do express é praticamente um boilerplate.

---

## 🛠️ Passos para configurar

### 📦 1. Inicializar o projeto

```bash
    npm init -y
```

Isso cria um package.json com configurações padrão. o arquivo package.json tem configurações sobre o projeto.

📥 2. Instalar o Express

```bash
    npm install express
```
Isso cria uma pasta node_modules, que é onde o fonte das dependências do projeto mora. O express está lá, mas não vai para o navegador.


📄 3. Criar o servidor: ```server.js```

O código do servidor é boilerplate. Apenas serve arquivos de uma pasta "public" no nosso projeto. Tudo que tiver nessa pasta vai pro navegador e é acessível lá pelo cliente.


🧠 4. Atualizar ```package.json```

Adicionamos "type": "module" para ativar ES Modules (usar a palavra "import" para chamar código das dependências nos nossos arquivos. Também é meio desnecessário nesse momento, mas é bom saber. 
Também adicionamos um "script" para rodar o servidor. 

Isso significa que vc pode digitar no terminal

```bash
    npm start
```

E o projeto vai rodar em http://localhost:3000.

🚧 5. Criar a pasta public e os arquivos ```index.html```, ```main.js```, e ```styles.css```.

Vamos manter tudo buildless e já deixar um canvas preparado para as próximas etapas.

Uma engine de jogos é basicamente é uma interface que te permite controlar os pixels na tela.

Pelo menos no que diz respeito da parte "video" de um video game.

Se vc controla a cor de cada pixel, vc pode fazer visualmente tudo.

Esse é um dos principais problemas em criar um jogo.

transformar lógica em visual.

Historicamente, para controlar pixels usamos linguagens como C e bibliotecas como SDL, que fazem a ponte com o sistema operacional e o hardware.

Mesmo em Java, por exemplo, se vc quisesse desligar um pixel da tela, vc teria que traduzir para uma biblioteca em C.

Quando o objetivo é usar aceleração gráfica (GPU), tem bibliotecas como OpenGL ou DirectX.

Nesse nível existem até linguagens específicas para controlar o pixel: shader languages!

Nesse projeto vamos trabalhar em um nível infinitamente mais alto.

Vamos usar a API Canvas do HTML5, que usa WebGL por baixo e abstrai toda essa complexidade e nos permite desenhar diretamente no navegador.

Isso resolve essa complexidade, mas a parte da lógica de jogo, da física, pode ser toda implementada com javascript puro, sem o uso de outras bibliotecas.

Existem bibliotecas que podemos chegar a usar para fazer um efeito, ou abstrair alguma lógica, no decorrer do desenvolvimento...

No ```index.html```, vc pode ver o elemento com id "gameCanvas".

No ```main.js``, vc pode ver o canvas sendo utilizado.

No ```styles.css```, é a estilização normal dos elementos. O canvas é um elemento html, afinal.

📁 Estrutura esperada do projeto

```plaintext
pong-js/
├── public/
│   ├── index.html
│   ├── main.js
│   └── style.css
├── server.js
├── package.json
└── README.md
```

🐉 Comandos para criar isso aí (terminal bash)
```bash

mkdir pong-js
cd pong-js/
npm init -y
npm install express
code .
touch README.md
mkdir public
cd public/
touch index.html
touch main.js
touch styles.css
```