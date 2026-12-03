# Objects

Diretório dedicado ao estudo dos objetos em JavaScript, reunindo conceitos sobre propriedades, métodos, acesso e manipulação de dados, além da utilização e conversão de JSON.

## Conteúdo

### 1. Conceito de Object

Objetos são estruturas utilizadas para armazenar dados relacionados em pares de chave e valor (_key-value_). Suas propriedades podem conter diferentes tipos de dados, incluindo strings, números, arrays e outros objetos.

**Exemplo:**

```javascript
const person = {
  name: "Pedro",
  age: 20,
  nationality: "Brasileiro",
};
```

### 2. Acessando propriedades

Existem duas formas principais de acessar as propriedades de um objeto:

**Notação de ponto:**

Utilizada quando o nome da propriedade é conhecido diretamente.

```javascript
console.log(person.name);
```

**Notação de colchetes:**

Permite acessar propriedades por meio de strings ou variáveis, sendo útil quando o nome da propriedade é dinâmico.

```javascript
const property = "age";

console.log(person[property]);
```

### 3. Adicionando, atualizando e removendo propriedades

As propriedades de um objeto podem ser manipuladas durante a execução do código.

```javascript
person.city = "Contagem"; // Adicionar
person.age = 21; // Atualizar
delete person.nationality; // Remover
```

### 4. Métodos de objetos

JavaScript disponibiliza métodos que permitem consultar e manipular as propriedades de objetos.

| Método             | Descrição                                         |
| ------------------ | ------------------------------------------------- |
| `Object.keys()`    | Retorna um array com as chaves do objeto.         |
| `Object.values()`  | Retorna um array com os valores das propriedades. |
| `Object.entries()` | Retorna um array com pares de chave e valor.      |

**Exemplo:**

```javascript
const keys = Object.keys(person);
const values = Object.values(person);
const entries = Object.entries(person);
```

### 5. Percorrendo objetos com for...in

A estrutura `for...in` permite percorrer as propriedades enumeráveis de um objeto, acessando suas chaves e respectivos valores.

```javascript
for (const key in person) {
  console.log(key, person[key]);
}
```

### 6. Métodos dentro de objetos e this

Objetos podem armazenar funções como propriedades, chamadas de métodos.

A palavra-chave `this` permite acessar propriedades do próprio objeto dentro de um método, quando ele é chamado por meio desse objeto.

```javascript
const user = {
  name: "Pedro",
  greeting: function () {
    console.log("Olá, " + this.name);
  },
};

user.greeting();
```

### 7. JSON

JSON (_JavaScript Object Notation_) é um formato de texto utilizado para representar e transmitir dados estruturados entre sistemas.

Sua estrutura é semelhante à dos objetos JavaScript, mas possui regras próprias de formatação, como o uso de aspas duplas nas chaves e nos valores do tipo string.

**Exemplo:**

```json
{
  "name": "Pedro",
  "age": 20,
  "nationality": "Brasileiro"
}
```

### 8. Conversão entre Object e JSON

JavaScript disponibiliza métodos para converter objetos em textos JSON e textos JSON em objetos.

**JSON.stringify():**

Converte um objeto JavaScript em uma string no formato JSON.

```javascript
const jsonData = JSON.stringify(person);
```

**JSON.parse():**

Converte uma string JSON em um objeto JavaScript.

```javascript
const personData = JSON.parse(jsonData);
```

### 9. Spread Operator

O operador `...` permite copiar propriedades de um objeto para outro ou combinar diferentes objetos. Também pode ser utilizado para criar cópias de arrays e combiná-los.

```javascript
const person = {
  name: "Pedro",
  age: 20,
};

const updatedPerson = {
  ...person,
  career: "Desenvolvedor",
};
```

### 10. Rest Operator

O operador `...` também pode ser utilizado para reunir propriedades restantes de um objeto em uma nova variável, após a desestruturação.

```javascript
const { name, ...rest } = person;

console.log(name);
console.log(rest);
```

### 11. Destructuring

Permite extrair propriedades de objetos e armazená-las diretamente em variáveis.

```javascript
const { name, age } = person;

console.log(name, age);
```

Também pode ser utilizado diretamente nos parâmetros de funções:

```javascript
function greeting({ name, age }) {
  console.log("Olá, " + name);
  console.log(age);
}
```
