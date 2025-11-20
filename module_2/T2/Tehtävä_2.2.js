



const list = ["Mikko Isolaakso","Aarne Tuomia", "Viivi Rehtikoski"];
list.sort()
const num = parseInt(prompt("Anna osallistujien lukumäärä: "));

for (let i = 0; num > i; i++) {
    if (num > list.length){
        console.log(`Listassa ei ole tarpeeksi nimiä`);
    }
    else {
    let html = "";
    for (let i = 0; i < num; i++) {
        console.log(i);
        html += `<li>${list[i]}</li>`;

    document.querySelector('#target').innerHTML = html;
    }
}
}
