const numbers = [];
const counter = 5
for(let i = 1; i <= counter ; i++) {
   const num = parseInt(prompt("Anna luku: "));
   numbers.push(num);
}
for (let i = numbers.length ; i >= 1; i--) {
  console.log('Annettu luku: ' + i);
}