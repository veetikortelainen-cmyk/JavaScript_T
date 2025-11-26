'use strict';
const names = ['John', 'Paul', 'Jones'];

const target = document.getElementById("target");
let html = '<ul>';
for (const name of names) {
  html += `<li>${name}</li>`;
        }
html += '</ul>';
target.innerHTML = html;
