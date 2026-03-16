import { ALLATLISTA } from "./adat.js";
import { kartyakmegjelenit } from "./kartyak.js";

export function rendezesEsemenykezelok(lista) {
  let nevNoElem = document.getElementById("nev-no");
  let nevCsokkElem = document.getElementById("nev-csokk");
  let korNoElem = document.getElementById("kor-no");
  let korCsokkElem = document.getElementById("kor-csokk");

  nevNoElem.addEventListener("click", function (event) {
    console.log(event.target.id);
    lista.sort(function (a, b) {
      return a.fajnev < b.fajnev ? -1 : +1;
    });
    kartyakmegjelenit(lista);
  });

  nevCsokkElem.addEventListener("click", function (event) {
    console.log(event.target.id);
    lista.sort(function (a, b) {
      /* if (a.fajnev<b.fajnev){
                return -1
            }else{
                return 1
            } */
      return a.fajnev > b.fajnev ? -1 : +1;
    });
    kartyakmegjelenit(lista);
    console.log(lista);
  });

  korNoElem.addEventListener("click", function (event) {
    console.log(event.target.id);
    lista.sort(function (a, b) {
      return a.atlageletkor - b.atlageletkor;
    });
    kartyakmegjelenit(lista);
  });

  korCsokkElem.addEventListener("click", function (event) {
    console.log(event.target.id);
    lista.sort(function (a, b) {
      return b.atlageletkor - a.atlageletkor;
    });
    kartyakmegjelenit(lista);
  });
}

export function szuresek(ALLATLISTA) {
  const SZUROBUTTONOK = document.querySelectorAll(".szures button");

  console.log(SZUROBUTTONOK);
  SZUROBUTTONOK.forEach(function (buttonElem) {
    buttonElem.addEventListener("click", function (event) {
      console.log(event.target.innerText);
      let szuro = event.target.innerText;
      const result = ALLATLISTA.filter(function (a) {
        return a.tipus == szuro;
      });
      console.log(result);
      kartyakmegjelenit(result);
    });
  });
}


