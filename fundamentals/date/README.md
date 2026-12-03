# Date

Diretório dedicado ao estudo do objeto `Date` em JavaScript, utilizado para criar, consultar e formatar datas e horários.

## Conteúdo

### 1. Criando datas

O construtor `Date` permite criar objetos que representam datas e horários.

```javascript
const now = new Date();
console.log(now);
```

Também é possível informar uma data específica:

```javascript
const birth = new Date("2006-04-13T07:58:00.000Z");
console.log(birth);
```

### 2. Acessando informações

O objeto `Date` disponibiliza métodos para consultar partes específicas de uma data.

| Método          | Descrição                 |
| --------------- | ------------------------- |
| `getFullYear()` | Retorna o ano.            |
| `getMonth()`    | Retorna o mês, de 0 a 11. |
| `getDate()`     | Retorna o dia do mês.     |
| `getHours()`    | Retorna a hora.           |
| `getMinutes()`  | Retorna os minutos.       |

**Atenção:** `getMonth()` começa em zero, portanto janeiro corresponde a `0` e dezembro a `11`.

### 3. Formatando datas

O método `toLocaleDateString()` permite formatar uma data conforme uma localidade.

```javascript
const now = new Date();

console.log(now.toLocaleDateString("pt-BR"));
console.log(now.toLocaleDateString("en-US"));
```
