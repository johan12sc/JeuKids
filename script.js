
    const figureJaune = document.getElementById("jaune");
    const figureBleu = document.getElementById("bleu");
    const figureRouge = document.getElementById("rouge");
    const figureVert = document.getElementById("vert");


    const Sons1 = document.getElementById("audio1");
    const Sons2 = document.getElementById("audio2");
    const Sons3 = document.getElementById("audio3");
    const Sons4 = document.getElementById("audio4");


const sons = {
    jaune: Sons1,
    bleu: Sons2,
    rouge: Sons3,
    vert: Sons4
};


const couleurs = ["jaune", "bleu", "rouge", "vert"];


let couleurDemandee;


function demarrerTour() {
    couleurDemandee = couleurs[Math.floor(Math.random() * couleurs.length)];
    sons[couleurDemandee].play();
}


function verifierReponse(couleurCliquee) {
    if(couleurCliquee === couleurDemandee){
        alert("Bravo !");
        document.getElementById(couleurCliquee).style.display = "none";
        
         const index = couleurs.indexOf(couleurCliquee);
    couleurs.splice(index, 1);
        demarrerTour();
    } else {
        alert("Perdu !");
        melangerPositions();
        sons[couleurDemandee].play(); // rejouer le même audio
    }
}


function melangerPositions() {
    const main = document.querySelector("main");
    for (let i = main.children.length; i >= 0; i--) {
        main.appendChild(main.children[Math.random() * i | 0]);
    }
}


figureJaune.onclick = () => verifierReponse("jaune");
figureBleu.onclick = () => verifierReponse("bleu");
figureRouge.onclick = () => verifierReponse("rouge");
figureVert.onclick = () => verifierReponse("vert");


window.onload = () => {
    demarrerTour();
};