'use strict';

const seriesForm = document.querySelector('form');

seriesForm.addEventListener('submit', async function(evt) {
    evt.preventDefault();

    const series = document.querySelector('#query').value;

    try {
        const response = await fetch(`https://api.tvmaze.com/search/shows?q=${series}`);
        const jsonData = await response.json();
        console.log(jsonData);

        seriesForm.innerHTML = '';
        for (const tvShow of jsonData) {
            const h2 = document.createElement('h2')
            h2.innerText = tvShow.show.name;
            const img = document.createElement('img')
            img.src = tvShow.show.image
                ? tvShow.show.image.medium
                : 'https://placehold.co/210x295?text=Not%20Found';
            img.alt = tvShow.name;
            const a = document.createElement('a');
            a.hreff = tvShow.show.url;
            a.innerText = "Go to TV Show";
            const div = document.createElement('div');
            div.innerHTML = tvShow.show.summary;
            const article = document.createElement('article')
            article.append(h2, img, div, a);
            seriesForm.append(article);
        }

    } catch (error) {
        console.log(error.message);
    }
});
