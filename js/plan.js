
function createPlan() {
  
  const places = [];
  for (const id in destinations) {
    if (document.getElementById("plan-" + id).checked) {
      places.push(id);
    }
  }

  const summary = document.getElementById("plan-summary");
  const result = document.getElementById("plan-result");

  if (places.length === 0) {
    summary.innerText = "Zgjidhni së paku një vend.";
    result.innerHTML = "";
    return false;
  }
  let days = parseFloat(document.getElementById("days").value);
  const chosenDays = days;
  if (days > places.length) {
    days = places.length;
  }

  let html = "";

  for (let day = 0; day < days; day++) {
    html += "<h2>Dita " + (day + 1) + "</h2><div class='cards'>";

    for (let i = day; i < places.length; i += days) {
     const place = destinations[places[i]];
      let list = "";

      for (let j = 0; j < place.activities.length; j++) {
        list += "<li>" + place.activities[j].title + ": <span>" + place.activities[j].price + "</span></li>";
      }

      html += `
        <article class="card">
          <img src="${place.image}" alt="${place.name}">
          <h3>${place.name}</h3>
          <p><b>Aktivitetet dhe çmimet:</b></p>
          <ul>${list}</ul>
        </article>`;
    }

    html += "</div>";
  }

    const date = document.getElementById("visit-date").value;
  const guide = document.querySelector("input[name='guide']:checked").value;
  summary.innerText = "Vende: " + places.length + " • Ditë: " + chosenDays + " • Data: " + date + " • Udhërrëfyes: " + guide + ".";
  result.innerHTML = html;
  return false;
}
function clearPlan() {
  document.getElementById("plan-summary").innerText = "Ende nuk keni krijuar plan.";
  document.getElementById("plan-result").innerHTML = "";
}

function reserve() {
  const title = document.getElementById("popup-title");
  const text = document.getElementById("popup-text");

  if (document.getElementById("plan-result").innerHTML === "") {
    title.innerText = "Nuk ka plan";
    text.innerText = "Së pari krijoni një plan.";
  } else {
    title.innerText = "Plani u rezervua!";
    text.innerText = "Faleminderit që zgjodhët Kosovën.";
  }

  document.getElementById("popup").style.display = "flex";
}
function closePopup() {
  document.getElementById("popup").style.display = "none";
}