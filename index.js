/*
var modularWindow = document.querySelector(".open-modular-window");
var closeModularWindow = document.querySelector(".btn-close");

modularWindow.addEventListener('click', function() {
    document.querySelector(".modular-window").classList.add("show-modular");
});

closeModularWindow.addEventListener("click", function() {
    document.querySelector(".modular-window").classList.remove("show-modular");
});
*/

// Je détecte le Lire Plus... cliqué


var mwOpenBtn = document.querySelectorAll(".open-modular-window");
var closeBtn = document.querySelectorAll("button.btn-close");

// Ajout d'écoute d'événement aux boutons d'ouverture des fenetres modulaires
var nbrModWin = mwOpenBtn.length;
var nbrBtnClose = closeBtn.length;

for (var i = 0; i < nbrModWin; i++) {
    var nbrClssParBouton = mwOpenBtn[i].classList.length; // meme que nbr bouton fermeture
    

    mwOpenBtn[i].addEventListener("click", function() {
        document.querySelector("div." + this.classList[nbrClssParBouton-1]).classList.add("show-modular");
        
    });
}

// Boutons de fermeture
for (var i = 0; i < nbrBtnClose; i++) {
    var nbrClsBtnClose = closeBtn[i].classList.length;
    closeBtn[i].addEventListener("click", function() {
        document.querySelector("div." + this.classList[nbrClsBtnClose-1]).classList.remove("show-modular");
    });
}

// Rendre la barre de navigation sticky et y faire apparaitre le logo du CRESMAC 

window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  // Ajoute la classe après 50px de scroll
  if (window.scrollY > 200) {
    navbar.classList.add('sticky-actived');
  } else {
    navbar.classList.remove('sticky-actived');
  }
});

