import { createInterface } from "node:readline";
import { sum, subtraction } from "./mathOperations.js";

const reader = createInterface({
  input: process.stdin,
  output: process.stdout,
});

reader.question("Digite o primeiro número:\n> ", (number1) => {
  reader.question(
    "Digite a operação:\n+: soma\n-: subtração\n> ",
    (operation) => {
      reader.question("Digite o segundo número:\n> ", (number2) => {
        const num1 = Number(number1);
        const num2 = Number(number2);

        let result = null;

        if (operation === "+") {
          result = sum(num1, num2);
        } else if (operation === "-") {
          result = subtraction(num1, num2);
        } else {
          console.log("Operação inválida!");
        }

        if (result !== null) {
          console.log("O resultado da operação é:", result);
        }

        reader.close();
      });
    },
  );
});
