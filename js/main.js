const slides = [
  {
    tag: "PEJË &bull; BJESHKËT E NEMUNA",
    title: "RUGOVA",
    description: "Eksploroni majat, luginat dhe shtigjet e ecjes së Bjeshkëve të Nemuna.",
    image: "images/rugova.jpg"
  },
  {
    tag: "SHARR &bull; SHTËRPCË",
    title: "BREZOVICA",
    description: "Qendra më e njohur e skijimit dhe e pushimit malor në Malet e Sharrit.",
    image: "images/brezovica.jpg"
  },
  {
    tag: "LIPJAN &bull; SHPELLË",
    title: "GADIME",
    description: "Shpella me stalaktite dhe stalagmite, një nga përvojat unike në Kosovë.",
    image: "images/gadime.jpg"
  },
  {
    tag: "PRIZREN &bull; HISTORIK",
    title: "PRIZRENI",
    description: "Qyteti i vjetër me Urën e Gurit, Kalanë dhe kulturën osmane.",
    image: "images/prizren.jpg"
  },
  {
    tag: "GJAKOVË &bull; KULTURË",
    title: "GJAKOVA",
    description: "Çarshia e Madhe dhe shtëpitë tradicionale e bëjnë qytet të veçantë.",
    image: "images/gjakova.jpg"
  },
  {
    tag: "GJILAN &bull; KULTURË",
    title: "NOVOBËRDA",
    description: "Kalaja mesjetare e minierave, dikur një nga qendrat më të pasura të Ballkanit.",
    image: "images/novoberda.jpg"
  }
];


let current = 0;         
let autoOn = true;       
let timer;                

function showSlide(i) {
  current = i;

  
  document.getElementById("tag").innerHTML = slides[i].tag;
  document.getElementById("title").innerHTML = slides[i].title;
  document.getElementById("description").innerHTML = slides[i].description;


  document.getElementById("hero-bg").src = slides[i].image;


  document.getElementById("number").innerHTML = "0" + (i + 1);

  
  for (let k = 0; k < slides.length; k++) {
    document.getElementById("card" + k).className = "slide-card";
  }
  document.getElementById("card" + i).className = "slide-card selected";
}


function nextSlide() {
  let i = current + 1;
  if (i >= slides.length) {
    i = 0;              
  }
  showSlide(i);
}

function previousSlide() {
  let i = current - 1;
  if (i < 0) {
    i = slides.length - 1; 
  }
  showSlide(i);
}


function startAuto() {
  timer = setInterval(nextSlide, 5000);
}

function toggleAuto() {
  if (autoOn) {
    clearInterval(timer);
    autoOn = false;
    document.getElementById("auto-button").innerHTML = "Luaj";
  } else {
    startAuto();
    autoOn = true;
    document.getElementById("auto-button").innerHTML = "Ndalo";
  }
}


showSlide(0);
startAuto();