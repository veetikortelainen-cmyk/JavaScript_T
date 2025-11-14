'use strict';

// Luetaan syötteet
const num1 = parseInt(prompt("Anna luku?"));
const num2 = parseInt(prompt("Anna toinen luku?"));
const num3 = parseInt(prompt("Anna kolmas luku?"));

// Laskut
let sum, product, average;
sum = num1 + num2 + num3
product = num1 * num2 * num3
average = sum / 3

// Tulostus
document.querySelector('#summa').innerHTML = 'Summa: ' + sum.toString();
document.querySelector('#tulo').innerHTML = 'tulo: ' + product.toString();
document.querySelector('#ka').innerHTML = 'Keskiarvo: ' + average.toString();