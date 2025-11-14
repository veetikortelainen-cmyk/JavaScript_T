const name = prompt("Anna nimesi:")
const number= (Math.floor(Math.random() * 4) + 1);
switch (number) {
    case 1:
        document.querySelector('#otsikko').innerHTML = name + ' on valittu Gryffindor';
        console.log("1")
        break;
     case 2:
         document.querySelector('#otsikko').innerHTML = name + ' on valittu Slytherin';
         console.log("2")
         break;
     case 3:
         document.querySelector('#otsikko').innerHTML = name + ' on valittu Hufflepuff';
         console.log("3")
         break;
     case 4:
         document.querySelector('#otsikko').innerHTML = name + ' on valittu Ravenclaw';
         console.log("4")
         break;
     default:
         document.querySelector('#otsikko').innerHTML = name + ' on valittu "jokin meni vikaan"';
         break;
     }






