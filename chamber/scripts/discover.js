import { places } from "../data/places.mjs";

const grid = document.querySelector("#discover-grid");
const message = document.querySelector("#visit-message");

const dialog = document.createElement("dialog");
dialog.id = "place-dialog";
dialog.setAttribute("aria-labelledby", "dialog-title");
dialog.innerHTML = `
  <h2 id="dialog-title"></h2>
  <img id="dialog-img" width="300" height="200" alt="">
  <address id="dialog-address"></address>
  <p id="dialog-description"></p>
  <button type="button" class="learn-more" id="dialog-close">Close</button>
`;
document.body.appendChild(dialog);

dialog.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

function openDialog(place) {
  dialog.querySelector("#dialog-title").textContent = place.name;
  const img = dialog.querySelector("#dialog-img");
  img.src = `images/${place.image}`;
  img.alt = place.name;
  dialog.querySelector("#dialog-address").textContent = place.address;
  dialog.querySelector("#dialog-description").textContent = place.description;
  dialog.showModal();
}

function buildCards() {
  places.forEach((place) => {
    const card = document.createElement("article");
    card.className = `place-card place-${place.id}`;

    const title = document.createElement("h2");
    title.textContent = place.name;

    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = `images/${place.image}`;
    img.alt = place.name;
    img.width = 300;
    img.height = 200;
    img.loading = "lazy";
    figure.appendChild(img);

    const address = document.createElement("address");
    address.textContent = place.address;

    const description = document.createElement("p");
    const firstSentence = place.description.split(". ")[0];
    description.textContent = firstSentence.endsWith(".") ? firstSentence : firstSentence + ".";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "learn-more";
    button.textContent = "Learn More";
    button.addEventListener("click", () => openDialog(place));

    card.append(title, figure, address, description, button);
    grid.appendChild(card);
  });
}

function showVisitMessage() {
  const now = Date.now();
  let last = null;

  try {
    last = localStorage.getItem("discover-last-visit");
    localStorage.setItem("discover-last-visit", String(now));
  } catch (error) {
    last = null;
  }

  if (!last) {
    message.textContent = "Welcome! Let us know if you have any questions.";
    return;
  }

  const days = Math.floor((now - Number(last)) / 86400000);

  if (days < 1) {
    message.textContent = "Back so soon! Awesome!";
  } else {
    message.textContent = `You last visited ${days} ${days === 1 ? "day" : "days"} ago.`;
  }
}

buildCards();
showVisitMessage();
