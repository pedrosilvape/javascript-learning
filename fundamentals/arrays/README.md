# Arrays

Diretório dedicado ao estudo dos arrays em JavaScript, reunindo conceitos, operações de manipulação, formas de percorrer elementos e métodos utilizados para trabalhar com coleções de dados.

## Conteúdo

### 1. Conceito de Array

Arrays são estruturas utilizadas para armazenar múltiplos valores em uma única variável. Cada elemento possui um índice numérico, começando em `0`.

**Exemplo:**

```javascript
const fruits = ["Uva", "Banana", "Kiwi", "Maçã"];

console.log(fruits[0]); // Uva
console.log(fruits[2]); // Kiwi
```

**Acessar o tamanho:**

A propriedade `length` retorna a quantidade de elementos presentes no array.

```javascript
console.log(fruits.length); // 4
```

### 2. Adicionar e remover elementos

JavaScript disponibiliza métodos para modificar os elementos de um array.

| Método      | Descrição                                                        |
| ----------- | ---------------------------------------------------------------- |
| `push()`    | Adiciona um elemento ao final do array.                          |
| `pop()`     | Remove o último elemento.                                        |
| `unshift()` | Adiciona um elemento no início do array.                         |
| `shift()`   | Remove o primeiro elemento.                                      |
| `splice()`  | Adiciona, remove ou substitui elementos em posições específicas. |

**Exemplo:**

```javascript
const fruits = ["Uva", "Banana", "Kiwi"];

fruits.push("Maçã");
fruits.splice(1, 1);

console.log(fruits);
```

### 3. Percorrendo Arrays

Existem diferentes maneiras de percorrer os elementos de um array.

**For:**

Utiliza um contador e os índices do array para acessar cada elemento.

```javascript
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}
```

**ForEach:**

Executa uma função para cada elemento do array, permitindo acessar o valor e o índice.

```javascript
fruits.forEach((fruit, index) => {
  console.log(index, fruit);
});
```

**For...of:**

Percorre diretamente os valores do array, sem precisar acessar seus índices.

```javascript
for (const fruit of fruits) {
  console.log(fruit);
}
```

### 4. Métodos de manipulação

**Filter:**

Cria um novo array contendo apenas os elementos que atendem a uma determinada condição.

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

const evenNumbers = numbers.filter((number) => {
  return number % 2 === 0;
});
```

**Map:**

Cria um novo array a partir da transformação dos elementos do array original.

```javascript
const numbers = [1, 2, 3];

const doubledNumbers = numbers.map((number) => {
  return number * 2;
});
```
