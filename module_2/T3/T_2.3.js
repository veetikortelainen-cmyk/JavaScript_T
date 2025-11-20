'use strict';
const list = [];

for (let i = 0; 6 > i; i++){
    let dog = (prompt("Anna koiran nimi: "));
    list.push(dog)
}
list.sort().reverse();
let html = "";
    for (let i = 0; i < 6; i++) {
        html += `<li>${list[i]}</li>`;

        }
    document.querySelector('#list').innerHTML = html;