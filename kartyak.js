import { megjelenit } from "./kartya.js"

export function kartyakmegjelenit(ALLATLISTA){

    /* for (let index = 0; index < ALLATLISTA.length; index++) {
        megjelenit(ALLATLISTA[index]);
        
    } */
    const ARTICLEELEM = document.querySelector("article");

    const atlageletkorElem = document.querySelector("#atlageletkor");

    let kor = ALLATLISTA.reduce(function (ossz, akt) {
        return ossz + akt.atlageletkor;
    }, 0);

    ARTICLEELEM.innerHTML = "";
    ALLATLISTA.forEach(function (allat,index) {
        megjelenit(allat, ARTICLEELEM)
    })

}