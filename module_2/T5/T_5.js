'use strict';
const numbers = [];
let num = parseInt(prompt('Anna lukuja: '));

while (true) {
    if(numbers.includes(num)){
        console.log(`Numero ${num} on jo listalla.`)
        break;
    }
    else {
        numbers.push(num);
        num = parseInt(prompt('Anna lukuja. Lopeta laittamalla syöttämällä ' +
            'jo syötetyn luvun: '));
    }
}
numbers.sort(function(a, b){return a-b});
console.log('Syötetyt luvut:');
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}
