/*<div class="col-lg-4">
            <div class="card">
                <img class="card-img-top" src="https://st4.depositphotos.com/2381417/26959/i/450/depositphotos_269592716-stock-photo-thumbnail-images-placeholder-forums-blogs.jpg" alt="Card image">
                    <div class="card-body">
                        <h4 class="card-title">faj név</h4>
                        <p class="card-text">tipus</p>
                        <p class="card-text">Átlagos életkor: atlag eletkor</p>
                        <p class="card-text">érdekesség</p>
                    </div>
                </div>
            </div>
            Írj eljárást, ami megjelenít egy db ilyen kártyát az ARTICLE elemben
            */

export function megjelenit(adat={fajnev, kep, tipus, atlageletkor, erdekesseg}, ARTICLEELEM) {
    const articleElem=document.querySelector("article")
    let kod =
        `<div class="col-lg-4">
            <div class="card">
                <img class="card-img-top" src="${adat.kep}", alt="${adat.fajnev}" />
                    <div class="card-body">
                        <h4 class="card-title">${adat.fajnev}</h4>
                        <p class="card-text">${adat.tipus}</p>
                        <p class="card-text">Átlagos életkor: ${adat.atlageletkor}</p>
                        <p class="card-text">${adat.erdekesseg}</p>
                    </div>
                </div>
            </div>
            </div>`;
    articleElem.innerHTML += kod;
}

/* for (let index = 0; index < fajnev.length; index++) {
        const element = array[index];
        
    } */