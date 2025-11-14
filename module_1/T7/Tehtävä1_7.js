const number = prompt("Kuinka monta kertaa noppaa heitetään?")
let sum = 0;
for (let i = 1; i <= number ; i +=1) {
    const random= (Math.floor(Math.random() * 6) + 1);
    console.log('Heitto ' + i + ': ' +random);
    sum += random
}
console.log('Nopan heittojen summa: '+ sum)
document.querySelector('#tarket').innerHTML = `Nopan heittojen määrä: ${number} 
ja niiden summa: ${sum}`;
