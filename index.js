import { ALLATLISTA } from "./adat.js";
import { rendezesEsemenykezelok, szuresek } from "./fuggyvenyek.js";

import { kartyakmegjelenit } from "./kartyak.js";

kartyakmegjelenit(ALLATLISTA);

/*ezekre a gombokra egyenként rakj egy eseménykezelőt, ami kattintásra kiírja a gomb id-ját*/

rendezesEsemenykezelok(ALLATLISTA);

szuresek(ALLATLISTA);

/*véletlen sorrend*/
/* console.log(ALLATLISTA)

ALLATLISTA.sort(function (a, b) {
    
    return Math.random()-0.5
})
console.log(ALLATLISTA) */





