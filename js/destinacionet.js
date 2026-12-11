const destinations = {
  rugova: {
    name: "Rugova",
    category: "natyre",
    image: "images/rugova.jpg",
    text: "Grykë dhe zonë malore pranë Pejës, e përshtatshme për ecje dhe aktivitete në natyrë.",
    activities: [
      { title: "Via ferrata", text: "Ngjitje në shkëmbinj me pajisje sigurie dhe udhërrëfyes.", price: "35 € / person", image: "images/rugova.jpg" },
      { title: "Ecje malore", text: "Shtigje drejt Liqenatit dhe pamjeve të bjeshkëve të Rugovës.", price: "5 € / person", image: "images/rugova-liqeni.jpg", position: "center 65%" },
      { title: "Zipline", text: "Aventurë mbi natyrën e Grykës së Rugovës.", price: "10 € / fluturim", image: "images/rugova-zipline.webp", position: "center" },
      { title: "Shtëpitë / Vilat", text: "Qëndrim në bujtina ose vila të zonës malore.", price: "Nga 30 € / nata", image: "images/rugova-shtepite.jpg", position: "center 70%" }
    ]
  },
  brezovica: {
    name: "Brezovica",
    category: "natyre",
    image: "images/brezovica.jpg",
    text: "Zonë në Malet e Sharrit, e njohur për skijim gjatë dimrit.",
    activities: [
      { title: "Skijim", text: "Skijim në shpatet e Maleve të Sharrit gjatë sezonit të dimrit.", price: "25 € / ditë", image: "images/brezovica.jpg" },
      { title: "Ecje në Sharr", text: "Shëtitje malore dhe pamje në stinët më të ngrohta.", price: "5 € / person", image: "images/brezovica-ecje.jpg", position: "center" },
      { title: "Lojëra në borë", text: "Kohë argëtuese në borë për familje dhe shoqëri.", price: "8 € / person", image: "images/brezovica-bora.jpg", position: "center 75%" },
      { title: "Akomodimi", text: "Qëndrim në hotele ose shtëpi pushimi në zonë.", price: "Nga 35 € / nata", image: "images/brezovica-akomodimi.jpg", position: "center" }
    ]
  },
  gadime: {
    name: "Shpella e Gadimes",
    category: "natyre",
    image: "images/gadime.jpg",
    text: "Shpellë në komunën e Lipjanit, e njohur për mermerin dhe format natyrore.",
    activities: [
      { title: "Vizitë në shpellë", text: "Shëtitje nëpër pjesët e shpellës që janë të hapura për vizitorë.", price: "3 € / person", image: "images/gadime-vizita.jpg" },
      { title: "Format natyrore", text: "Njihuni me mermerin dhe format e krijuara në shpellë.", price: "2 € / person", image: "images/gadime-format.jpg" },
      { title: "Fotografim", text: "Kapni pamje nga vizita. Pyetni nëse lejohet fotografimi.", price: "Falas", image: "images/gadime.jpg" },
      { title: "Pushim dhe ushqim", text: "Planifikoni një pushim në zonë pas vizitës.", price: "Nga 8 € / person", image: "images/gadime-pamja.jpg", position: "center 40%" }
    ]
  },
  prizren: {
    name: "Prizreni",
    category: "kulture",
    image: "images/prizren.jpg",
    text: "Qytet historik me Urën e Gurit, kalanë dhe qendrën e vjetër.",
    activities: [
      { title: "Ura e Gurit", text: "Shëtitje te ura e njohur mbi lumin Lumbardh.", price: "Falas", image: "images/prizren-ura.jpg", position: "center 75%" },
      { title: "Kalaja e Prizrenit", text: "Ngjituni te kalaja për ta parë qytetin nga lart.", price: "3 € / person", image: "images/prizren-kalaja.jpg", position: "center" },
      { title: "Qendra e vjetër", text: "Eksploroni rrugicat dhe arkitekturën historike.", price: "10 € / udhërrëfim", image: "images/prizren.jpg" },
      { title: "Gastronomia", text: "Provoni ushqime tradicionale në qytet.", price: "Nga 8 € / person", image: "images/prizren-gastronomia.jpg", position: "center 40%" }
    ]
  },
  gjakova: {
    name: "Çarshia e Gjakovës",
    category: "kulture",
    image: "images/gjakova.jpg",
    text: "Pazar i vjetër në Gjakovë, me dyqane dhe arkitekturë tradicionale.",
    activities: [
      { title: "Shëtitje në çarshi", text: "Ecni nëpër rrugët me kalldrëm dhe ndërtesat tradicionale.", price: "Falas", image: "images/gjakova-shetitje.jpg", position: "center 65%" },
      { title: "Zejet dhe suveniret", text: "Vizitoni dyqanet dhe kërkoni punime tradicionale.", price: "Nga 5 € / suvenir", image: "images/gjakova-zejet.jpg", position: "center" },
      { title: "Gastronomia", text: "Pushoni dhe provoni shije lokale pranë çarshisë.", price: "Nga 8 € / person", image: "images/gjakova-gastronomia.jpg", position: "center 65%" },
      { title: "Akomodimi", text: "Zgjidhni një vend për qëndrim në Gjakovë.", price: "Nga 30 € / nata", image: "images/gjakova.jpg" }
    ]
  },
  novoberda: {
    name: "Kalaja e Novobërdës",
    category: "kulture",
    image: "images/novoberda.jpg",
    text: "Kala mesjetare në komunën e Novobërdës, pjesë e trashëgimisë kulturore.",
    activities: [
      { title: "Vizitë te kalaja", text: "Shikoni muret e kalasë mesjetare. Kontrolloni nëse është e hapur.", price: "3 € / person", image: "images/novoberda-vizita.jpg", position: "center 35%" },
      { title: "Historia", text: "Mësoni për qytetin dhe minierat e periudhës mesjetare.", price: "10 € / udhërrëfim", image: "images/novoberda-historia.jpg", position: "center 35%" },
      { title: "Ecje rreth kalasë", text: "Shëtitje në natyrën përreth kodrës.", price: "Falas", image: "images/novoberda-ecje.jpg", position: "center 60%" },
      { title: "Fotografim", text: "Fotografoni kalanë dhe pamjet përreth.", price: "Falas", image: "images/novoberda.jpg" }
    ]
  }
};

let selectedCategory = "all";        

function showCards() {
  const typed = document.getElementById("search").value.toLowerCase();
  let html = "";
  let visible = 0;

  for (const id in destinations) {
    const place = destinations[id];

    let categoryOk = true;
    if (selectedCategory === "favorite") {
      categoryOk = place.favorite === true;
    } else if (selectedCategory !== "all") {
      categoryOk = place.category === selectedCategory;
    }
    const searchOk = place.name.toLowerCase().includes(typed);

    if (categoryOk && searchOk) {
      let label = "&#9825; Ruaj";
      if (place.favorite === true) {
        label = "&#9829; E ruajtur";
      }

      html += `
        <article class="card destination ${place.category}" id="place-${id}">
          <img src="${place.image}" alt="${place.name}">
          <h2>${place.name}</h2>
          <p>${place.text}</p>
          <button type="button" class="btn favorite-button" onclick="toggleFavorite('${id}')">${label}</button>
          <div class="card-buttons">
            <button type="button" class="btn" onclick="openVisit('${id}')">Shiko planin</button>
            <a class="btn btn-outline" href="plan.html">Planifiko</a>
          </div>
        </article>`;
      visible++;
    }
  }

  document.getElementById("cards").innerHTML = html;

  if (visible === 0) {
    document.getElementById("no-results").innerText = "Nuk u gjet asnjë vend.";
  } else {
    document.getElementById("no-results").innerText = "";
  }
}

function applyFilters() {
  showCards();
}

function filterPlaces(category) {
  selectedCategory = category;

  const names = ["all", "natyre", "kulture", "favorite"];
  for (const name of names) {
    document.getElementById("filter-" + name).className = "btn btn-outline filter-button";
  }
  document.getElementById("filter-" + category).className = "btn filter-button";

  showCards();
}

function toggleFavorite(id) {
  if (destinations[id].favorite === true) {
    destinations[id].favorite = false;
  } else {
    destinations[id].favorite = true;
  }
  let count = 0;
  for (const key in destinations) {
    if (destinations[key].favorite === true) {
      count++;
    }
  }
  document.getElementById("favorite-count").innerText = count;

  showCards();
}

function openVisit(id) {
  const place = destinations[id];
  let cards = "";

  for (let i = 0; i < place.activities.length; i++) {
    const activity = place.activities[i];

    let position = "center";
    if (activity.position) {
      position = activity.position;
    }

    cards += `
      <article class="activity">
        <h3>${activity.title}</h3>
        <img src="${activity.image}" style="object-position: ${position}" alt="${activity.title}">
        <p>${activity.text}</p>
        <div class="activity-bottom">
          <span>${activity.price}</span>
        </div>
      </article>`;
  }

  document.getElementById("visit-title").innerText = "Planifikimi i vizitës: " + place.name;
  document.getElementById("activities").innerHTML = cards;
  document.getElementById("visit").style.display = "flex";
}

function closeVisit() {
  document.getElementById("visit").style.display = "none";
}


function showPlanner() {
  let html = "";

  for (const id in destinations) {
    html += `<label class="choice"><input type="checkbox" id="plan-${id}"> ${destinations[id].name}</label>`;
  }

  document.getElementById("plan-places").innerHTML += html;
}

if (document.getElementById("cards")) {
  showCards();
}
if (document.getElementById("plan-places")) {
  showPlanner();
}