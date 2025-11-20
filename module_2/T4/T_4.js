'use strict';
const numbers = [];
let num = parseInt(prompt('Anna lukuja. Lopeta laittamalla nolla: '));

while (num !== 0) {
    numbers.push(num);
    num = parseInt(prompt('Anna lukuja. Lopeta laittamalla nolla: '));
}
numbers.sort(function(a, b){return b-a});
console.log('Syötetyt luvut:');
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}
