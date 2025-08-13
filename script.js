const dialog = document.getElementById('dialog');
let TittleAdd = document.getElementById('tittle-img');
let imgAdd = document.getElementById('img_insert');
let nummerImg = document.getElementById('nummer-img');


const anyDialog = document.querySelector("[closedby='any']");
const closeBtns = document.querySelectorAll("close");





const album = [
    'Img/fondos-de-paisajes-naturales-.jpg',
    'Img/galapagos-islands-ecuador-1.webp',
    'Img/himmel.jpg',
    'Img/Löwe.jpg',
    'Img/nein.jpg',
    'Img/paseo.jpg',
    'Img/pexels-.jpg',
    'Img/rothenburg-.jpg',
    'Img/shutterstock.jpg',
    'Img/Tren-Libertad.jpg',
    'Img/volcan.jpg',
    'Img/was guckst.jpeg',
];

const albumTitle = [
    'fondos-de-paisajes-naturales-jpg',
    'galapagos-islands-ecuador-1webp',
    'himmel.jpg',
    'ImLöwe.jpg',
    'Imnein.jpg',
    'Impaseo.jpg',
    'Impexels-.jpg',
    'Imrothenburg-.jpg',
    'Imshutterstock.jpg',
    'ImTren-Libertad.jpg',
    'Imvolcan.jpg',
    'Imwas guckst.jpeg'
];

const imgNummer = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12
];


closeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.parentElement.close();
    
  }); 
  });


function dialogAlbum() {
    dialog.showModal();
    dialog.classList.add("opened");


}


function closeAlbum() {
    dialog.close();
    dialog.classList.remove("opened");
}


function albumOpen(bildId) {
    let bildIdtest = bildId;
    
    imgAdd.innerHTML = `<img src="${album[bildIdtest]}" id="${bildIdtest}">`;
    TittleAdd.innerHTML = `<h2>${albumTitle[bildIdtest]}</h2>`;
    nummerImg.innerHTML = imgNummer[bildIdtest] + "/12";

}


function bildnext() {
    let divElement = document.getElementById("img_insert");
    
    if (divElement) {
        let bildElement = divElement.querySelector("img");
        if (bildElement) {
            let bildId2 = bildElement.id;
            
            if (bildId2  == (album.length - 1 ))
                 bildId2 = 0
             else
                 bildId2 = ++bildId2;
                albumOpen(bildId2);
            



        }
    }





}


function bildPrevious() {
    let divElement = document.getElementById("img_insert");
    
    if (divElement) {
        let bildElement = divElement.querySelector("img");
        if (bildElement) {
            let bildId2 = bildElement.id;

             if (bildId2  == 0 )
                 bildId2 = 11
             else
             bildId2 = --bildId2;
            albumOpen(bildId2);

        }
    }



}



