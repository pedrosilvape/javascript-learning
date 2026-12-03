// 1. Lista de nomes
const names = ["Pedro", "João", "Ana", "Jessica", "André"];

for (let i = 0; i < names.length; i++) {
  console.log(names[i]);
}

// 2. Adicionar e remover itens
const fruits = ["Maçã", "Banana", "Uva"];

fruits.push("Manga");
fruits.shift();

console.log("Frutas: " + fruits);

// 3. Contar itens do array
const cities = ["Contagem", "Betim", "Belo Horizonte"];

console.log("Quantidade de cidades: " + cities.length);

// 4. Somar todos os números
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}

console.log("Soma de todos os números (1 a 10): " + sum);

// 5. Média de notas
const grades = [4, 9, 4, 6];
let sumGrades = 0;

for (let i = 0; i < grades.length; i++) {
  sumGrades += grades[i];
}

const average = sumGrades / grades.length;

console.log("Média das notas: " + average);

if (average >= 7) {
  console.log("Aprovado!");
} else {
  console.log("Reprovado.");
}

// 6. Mensagens personalizadas com forEach
const nicknames = ["pedrosilvape", "owl", "batman123", "jhon"];

nicknames.forEach((nickname) => {
  console.log("Olá, " + nickname);
});

// 7. Descontos com map
const productPrices = [5, 10, 30, 50];

const discountedPrices = productPrices.map((price) => {
  return price * 0.9;
});

console.log("Novos preços: " + discountedPrices);

// 8. Filtrar maiores de idade
const ages = [10, 30, 8, 5, 3, 20, 32];

const adults = ages.filter((age) => {
  return age >= 18;
});

console.log("Maiores de idade: " + adults);

// 9. Simulando carrinho de compras
const cartPrices = [10, 50, 90, 200, 400];
let cartTotal = 0;

for (const price of cartPrices) {
  cartTotal += price;
}

const discountedTotal = cartTotal * 0.8;

console.log("Total do carrinho com desconto: " + discountedTotal);

// 10. Lista de tarefas
const tasks = ["Lavar pratos", "Limpar casa", "Estudar"];
const taskStatus = [true, false, true];

const incompleteTasks = tasks.filter((task, index) => {
  return taskStatus[index] === false;
});

console.log("Tarefas pendentes:", incompleteTasks);

// ==========================================================

// 1. Destructuring em arrays
const languages = ["JavaScript", "Python", "Java"];
const [language1, language2, language3] = languages;

// 2. Spread operator com arrays
const moreFruits = ["Uva", "Morango", "Kiwi"];
const allFruits = [...fruits, ...moreFruits];
console.log(allFruits);

// 3. Rest operator em arrays
const [first, second, ...remainingFruits] = allFruits;
console.log(first);
console.log(second);
console.log(remainingFruits);
