// 1. Criando uma data
const now = new Date();
console.log(now);

// 2. Acessando informações
console.log("Ano:", now.getFullYear());
console.log("Mês:", now.getMonth() + 1);
console.log("Dia:", now.getDate());
console.log("Hora:", now.getHours());
console.log("Minutos:", now.getMinutes());

// 3. Data específica
const birth = new Date("2006-04-13T07:58:00.000Z");
console.log(birth);

// 4. Formatando datas
console.log("Data BR:", birth.toLocaleDateString("pt-BR"));
console.log("Data US:", birth.toLocaleDateString("en-US"));

// 5. Data atual formatada
const day = now.getDate();
const month = now.getMonth() + 1;
const year = now.getFullYear();
console.log(`Hoje é ${day}/${month}/${year}`);
console.log(now.toLocaleDateString("pt-BR"));
