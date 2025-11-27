'use strict';

const seriesForm = document.querySelector('form');

seriesForm.addEventListener('submit', async function(evt) {
    evt.preventDefault();

    const series = document.querySelector('#query').value;

    try {
        const response = await fetch(`https://api.tvmaze.com/search/shows?q=${series}`);
        const jsonData = await response.json();
        console.log(jsonData);
    } catch (error) {
        console.log(error.message);
    }
});