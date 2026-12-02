import { places } from "../data/places.mjs";

const grid = document.querySelector("#discover-grid");
const message = document.querySelector("#visit-message");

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
    description.textContent = place.description;

    card.append(title, figure, address, description);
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
