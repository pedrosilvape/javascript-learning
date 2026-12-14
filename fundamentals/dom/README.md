# DOM (Document Object Model)

O DOM (Document Object Model) é uma representação estruturada do documento HTML, permitindo que o JavaScript acesse, selecione e manipule seus elementos.

## Seletores

Os seletores permitem localizar elementos HTML para realizar operações por meio do JavaScript.

- **`document`:** representa o documento HTML como um todo.
- **`document.querySelector()`:** seleciona o primeiro elemento que corresponde ao seletor informado.
- **`document.querySelectorAll()`:** seleciona todos os elementos que correspondem ao seletor informado.
- **`document.getElementsByClassName()`:** seleciona elementos a partir do nome de uma classe.
- **`document.getElementById()`:** seleciona um elemento a partir do seu ID.

### Exemplos

```javascript
const title = document.querySelector("h1");
const buttons = document.querySelectorAll("button");
const cards = document.getElementsByClassName("card");
const timer = document.getElementById("timer");
```

## Eventos

O método **`addEventListener()`** permite registrar eventos em elementos HTML. Quando o evento ocorre, uma função de callback é executada.

### Sintaxe

```javascript
element.addEventListener("event", callback);
```

### Eventos mais utilizados

- **`click`:** quando um elemento é clicado.
- **`submit`:** quando um formulário é enviado.
- **`keydown`:** quando uma tecla é pressionada.
- **`keyup`:** quando uma tecla é solta.
- **`keypress`:** evento relacionado à pressão de teclas, atualmente obsoleto.
- **`focus`:** quando um elemento recebe foco.
- **`blur`:** quando um elemento perde o foco.

### Exemplo

```javascript
const button = document.querySelector("button");

button.addEventListener("click", () => {
  console.log("Botão clicado!");
});
```

## Atributos

Os métodos de atributos permitem consultar, adicionar, modificar e remover atributos de elementos HTML.

- **`getAttribute()`:** retorna o valor de um atributo.
- **`setAttribute()`:** adiciona um atributo ou modifica seu valor.
- **`hasAttribute()`:** verifica se um atributo existe.
- **`removeAttribute()`:** remove um atributo do elemento.

### Exemplo

```javascript
const input = document.querySelector("input");

input.getAttribute("placeholder");
input.setAttribute("placeholder", "Digite seu nome");
input.hasAttribute("required");
input.removeAttribute("required");
```

## Classes CSS

A propriedade **`classList`** permite manipular as classes CSS de um elemento HTML.

- **`add()`:** adiciona uma ou mais classes.
- **`remove()`:** remove uma ou mais classes.
- **`toggle()`:** adiciona uma classe caso não exista ou remove caso já exista.
- **`contains()`:** verifica se uma classe está presente no elemento.

### Exemplo

```javascript
const box = document.querySelector(".box");

box.classList.add("active");
box.classList.remove("active");
box.classList.toggle("visible");
box.classList.contains("visible");
```

## Áudio

O objeto **`Audio`** permite controlar a reprodução de arquivos de áudio por meio do JavaScript.

- **`play()`:** inicia a reprodução do áudio.
- **`pause()`:** pausa a reprodução do áudio.
- **`currentTime`:** consulta ou altera o momento atual da reprodução, em segundos.
- **`volume`:** consulta ou altera o volume, com valores entre `0` e `1`.

### Exemplo

```javascript
const audio = new Audio("./audio/music.mp3");

audio.play();
audio.pause();

audio.currentTime = 10;
audio.volume = 0.5;
```

## Temporizadores

Os métodos `setInterval()` e `clearInterval()` permitem executar e interromper uma função em intervalos de tempo definidos.

- **`setInterval()`:** executa uma função repetidamente após intervalos de tempo definidos, em milissegundos.
- **`clearInterval()`:** interrompe a execução de um intervalo criado com `setInterval()`.

### Exemplo

```javascript
const interval = setInterval(() => {
  console.log("Executando a cada segundo");
}, 1000);

// Interrompe o intervalo
clearInterval(interval);
```

## Navegação entre elementos

As propriedades de navegação permitem acessar elementos relacionados dentro da estrutura do DOM.

- **`parentNode`:** retorna o nó pai do elemento.
- **`childNodes`:** retorna uma coleção com todos os nós filhos, incluindo textos e comentários.
- **`nextElementSibling`:** retorna o próximo elemento irmão.
- **`previousElementSibling`:** retorna o elemento irmão anterior.

### Exemplo

```javascript
const element = document.querySelector(".item");

const parent = element.parentNode;
const children = parent.childNodes;

const nextElement = element.nextElementSibling;
const previousElement = element.previousElementSibling;
```

## Armazenamento no navegador

O navegador oferece mecanismos de armazenamento que permitem guardar informações no lado do cliente, possibilitando que os dados sejam acessados posteriormente pelo JavaScript.

### LocalStorage

O `localStorage` permite armazenar dados de forma persistente, sem prazo de expiração definido. As informações permanecem disponíveis mesmo após fechar e reabrir o navegador.

- **Definição:** mecanismo de armazenamento associado à origem da página, com persistência entre sessões.
- **O que é adequado armazenar?** Preferências do usuário, configurações, temas e listas de tarefas.
- **Segurança:** não armazenar senhas, tokens sensíveis ou informações confidenciais, pois os dados podem ser acessados por scripts executados na mesma origem.

### SessionStorage

O `sessionStorage` permite armazenar dados temporariamente durante uma sessão de navegação. As informações permanecem disponíveis mesmo após atualizar a página, mas são removidas ao encerrar a sessão da aba.

- **Definição:** mecanismo de armazenamento associado à origem e à aba do navegador.
- **O que é adequado armazenar?** Dados temporários, informações de formulários e etapas de navegação.
- **Segurança:** não armazenar senhas ou informações confidenciais, pois os dados também podem ser acessados por scripts executados na mesma origem.

### Cookies

Os `cookies` permitem armazenar pequenas informações no navegador, que podem ser enviadas automaticamente ao servidor nas requisições HTTP.

- **Definição:** pequenos dados enviados pelo servidor e armazenados pelo navegador, utilizados principalmente para gerenciamento de sessões e preferências.
- **O que é adequado armazenar?** Preferências simples e identificadores de sessão, quando configurados adequadamente.
- **Segurança:** não armazenar senhas ou informações confidenciais diretamente. Cookies utilizados em sessões devem utilizar configurações de segurança, como `HttpOnly`, `Secure` e `SameSite`.
