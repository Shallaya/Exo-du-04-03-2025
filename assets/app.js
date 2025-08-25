const nouvDiv = document.querySelector("#contDiv");
const btnAA = document.querySelector("#btnA");
const btnRR = document.querySelector("#btnR");
const btnSS = document.querySelector("#btnS");

const srcImg = document.querySelector("#addImag");
const titreV = document.querySelector("#titre");
const descriptV = document.querySelector("#descrip");

function ajouterCard() {
  let ajoutDiv = document.createElement("div");
  ajoutDiv.className = "card";
  nouvDiv.appendChild(ajoutDiv);

  let ajoutDivImg = document.createElement("div");
  ajoutDivImg.className = "container-img";
  ajoutDiv.appendChild(ajoutDivImg);

  let ajoutImg = document.createElement("img");
  ajoutDivImg.appendChild(ajoutImg);

  let sourceImg = document.createAttribute("src");
  sourceImg.value = srcImg.value;
  ajoutImg.setAttributeNode(sourceImg);

  let sourceTitre = document.createElement("h3");
  sourceTitre.textContent = titreV.value;
  ajoutDiv.appendChild(sourceTitre);

  let sourceDescrip = document.createElement("p");
  sourceDescrip.textContent = descriptV.value;
  ajoutDiv.appendChild(sourceDescrip);
}

btnAA.addEventListener("click", function (e) {
  e.preventDefault();
  // si le titre ET la description ET l'image (valeurs) sont vide mettre une alerte
  // sinon declencher la fonction ajourterCard
  // .trim enleve les espaces devant et derrière pour répurer juste la valeur
  if (titreV.value.trim() && descriptV.value.trim() && srcImg.value.trim()) {  
    ajouterCard();
  } else {
    alert("Champs Vides");
  }
});

function resetForm() {
  const formV = document.querySelector("form");
  formV.querySelector("form").reset();
};

btnRR.addEventListener("click", resetForm);

function suppCard() {
    const suppCard = nouvDiv.lastChild;
    suppCard.remove();
};

btnSS.addEventListener("click", suppCard);



const cookiesDiv = document.querySelector("#SC");
const btnCookies = document.querySelector("#btnCA");

function effaceDiv() {
  cookiesDiv.style.display = "none";
};

btnCookies.addEventListener("click", effaceDiv);

// _________________

const maDiv = document.querySelector('.disturb');

    window.addEventListener('scroll', function() {
      // Récupérer la position actuelle du scroll
      const scrollPosition = window.scrollY;
      // Calculer une nouvelle largeur en fonction du scroll
      const newWidth = 100 + scrollPosition / 3.5; // Ajuster le facteur de division pour une meilleure vitesse

      // Appliquer la nouvelle largeur à la div
      maDiv.style.width = newWidth + 'px';
    });