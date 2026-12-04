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
