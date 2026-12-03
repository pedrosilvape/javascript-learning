// 1. Criando um objeto pessoal
const person = {
  name: "Pedro",
  age: 20,
  career: "Suporte",
};

// 2. Acessando propriedades
console.log("Olá, meu nome é: " + person.name);

// 3. Atualizando valores
person.age = 21;

// 4. Adicionando uma nova propriedade
person.city = "Contagem";

// 5. Função com objeto
function showPersonData(object) {
  return (
    "Dados da Pessoa\nNome: " +
    object.name +
    "\nIdade: " +
    object.age +
    "\nProfissão: " +
    object.career
  );
}
console.log(showPersonData(person));

// 6. Lista de pessoas
const persons = [
  {
    name: "Pedro",
    age: 20,
  },
  {
    name: "João",
    age: 25,
  },
  {
    name: "Maria",
    age: 13,
  },
];

// 7. Filtrando maiores de idade
for (const currentPerson of persons) {
  if (currentPerson.age >= 18) {
    console.log(currentPerson.name + " é maior de idade.");
  }
}

// 8. Objeto com método
const user = {
  name: "@pedrosilvape",
  greeting: function () {
    console.log(`Seja bem-vindo ${this.name}!`);
  },
};
user.greeting();

// 9. Listando propriedades com for...in
for (const key in person) {
  console.log(`${key}: ${person[key]}`);
}

// 10. Cálculo de compra
const product = {
  price: 20,
  quantity: 5,
};
const totalPrice = product.price * product.quantity;
console.log(`Valor total da compra: ${totalPrice}`);

// 11. Convertendo objeto em JSON
const personJSON = JSON.stringify(person);
console.log("Objeto convertido em JSON: " + personJSON);

// 12. Convertendo JSON em objeto
const personObject = JSON.parse(personJSON);
console.log("Nome recuperado do JSON: " + personObject.name);

// ==========================================================

// 1. Destructuring em objetos
const person = {
  name: "Pedro Silva",
  age: 21,
  email: "pedro@example.com",
};

const { name, age, email } = person;

// 2. Spread operator com objetos
const personName = {
  name: "Pedro",
};

const personAge = {
  age: 20,
};

const completedPerson = {
  ...personName,
  ...personAge,
};
console.log(completedPerson);

// 3. Destructuring em parâmetros de função
const book = {
  title: "A Revolução dos Bichos",
  author: "George Orwell",
};

function describeBook({ title, author }) {
  return `O livro ${title} foi escrito por ${author}.`;
}
console.log(describeBook(book));

// 4. Atualizando objetos com spread
const bookUpdated = {
  ...book,
  author: "George Orwell",
  edition: 2,
};
console.log(book);
console.log(bookUpdated);
