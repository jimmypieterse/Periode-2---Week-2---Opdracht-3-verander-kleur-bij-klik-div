// script.js
let blok = document.getElementById("blok");
let positie = 0;
let snelheid = 4;
let richting = 1;


function beweeg() {
  positie += snelheid * richting;
  blok.style.left = positie + "px";

  if (positie >= window.innerWidth - blok.offsetWidth) {
    richting = -1;
  }
  if (positie <= 0) {
    richting = 1;
  }
}


setInterval(beweeg, 20);


function randomKleur() {
  let r = Math.floor(Math.random() * 256);
  let g = Math.floor(Math.random() * 256);
  let b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}


blok.addEventListener("click", function() {
  blok.style.backgroundColor = randomKleur();
});


