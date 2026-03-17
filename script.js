const prevBtn = document.querySelector("#prev-btn");
const nextBtn = document.querySelector("#next-btn");
const book = document.querySelector("#book");
const papers = document.querySelectorAll(".paper");
const audio = document.getElementById("musica");

let currentLocation = 1;
let numOfPapers = 5; // Total de hojas que pusimos arriba
let maxLocation = numOfPapers + 1;

function openBook() {
    book.style.transform = "translateX(50%)";
    audio.play();
}

function closeBook(isAtBeginning) {
    if(isAtBeginning) book.style.transform = "translateX(0%)";
    else book.style.transform = "translateX(100%)";
}

function goNextPage() {
    if(currentLocation < maxLocation) {
        switch(currentLocation) {
            case 1:
                openBook();
                papers[0].classList.add("flipped");
                papers[0].style.zIndex = 1;
                break;
            case 2:
                papers[1].classList.add("flipped");
                papers[1].style.zIndex = 2;
                break;
            case 3:
                papers[2].classList.add("flipped");
                papers[2].style.zIndex = 3;
                break;
            case 4:
                papers[3].classList.add("flipped");
                papers[3].style.zIndex = 4;
                break;
            case 5:
                papers[4].classList.add("flipped");
                papers[4].style.zIndex = 5;
                closeBook(false);
                break;
        }
        currentLocation++;
    }
}

function goPrevPage() {
    if(currentLocation > 1) {
        switch(currentLocation) {
            case 2:
                closeBook(true);
                papers[0].classList.remove("flipped");
                papers[0].style.zIndex = 10;
                break;
            case 3:
                papers[1].classList.remove("flipped");
                papers[1].style.zIndex = 9;
                break;
            case 4:
                papers[2].classList.remove("flipped");
                papers[2].style.zIndex = 8;
                break;
            case 5:
                papers[3].classList.remove("flipped");
                papers[3].style.zIndex = 7;
                break;
            case 6:
                openBook();
                papers[4].classList.remove("flipped");
                papers[4].style.zIndex = 6;
                break;
        }
        currentLocation--;
    }
}

nextBtn.addEventListener("click", goNextPage);
prevBtn.addEventListener("click", goPrevPage);