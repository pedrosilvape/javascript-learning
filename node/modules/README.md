# Node.js Modules

Diretório dedicado ao estudo da modularização no Node.js, abordando a divisão de funcionalidades entre arquivos, exportação e importação de módulos e configuração do ambiente utilizando npm.

## Conteúdo

### 1. Modularização

A modularização permite dividir o código em arquivos menores, organizando funcionalidades e facilitando a reutilização e manutenção do projeto.

### 2. Export e Import

O JavaScript utiliza `export` e `import` para disponibilizar e importar funcionalidades entre módulos.

**Export nomeado:**

Permite exportar funções, variáveis ou outras declarações utilizando seus próprios nomes.

```javascript
export function sum(num1, num2) {
  return num1 + num2;
}

export function subtraction(num1, num2) {
  return num1 - num2;
}
```

**Import nomeado:**

Permite importar funcionalidades específicas de outro arquivo.

```javascript
import { sum, subtraction } from "./mathOperations.js";
```

### 3. Configuração com npm

O comando `npm init -y` cria um arquivo `package.json` com configurações iniciais do projeto.

Para utilizar a sintaxe de módulos ES Modules (`import` e `export`) em arquivos `.js`, é necessário configurar:

```json
{
  "type": "module"
}
```

### 4. CommonJS e ES Modules

O Node.js possui dois sistemas de módulos:

| CommonJS         | ES Modules |
| ---------------- | ---------- |
| `require()`      | `import`   |
| `module.exports` | `export`   |
| `exports`        | `export`   |

O material estudado utiliza ES Modules, com `import` e `export`.

## Objetivos

- Compreender a importância da modularização.
- Dividir funcionalidades entre diferentes arquivos.
- Exportar e importar funções.
- Conhecer os sistemas CommonJS e ES Modules.
- Configurar projetos Node.js utilizando npm.
