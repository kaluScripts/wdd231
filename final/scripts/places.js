import { getSaved, toggleSaved, getFilter, setFilter } from "./storage.js";
import { openModal } from "./modal.js";

const list = document.querySelector("#places-list");
const select = document.querySelector("#category-filter");
const count = document.querySelector("#results-count");
const errorBox = document.querySelector("#places-error");

let places = [];

function saveButtonMarkup(place, isSaved) {
  return `${isSaved ? "Saved" : "Save"}<span class="visually-hidden"> ${place.name}</span>`;
}

function cardMarkup(place, isSaved) {
  return `
    <li class="place-card">
      <img src="${place.image}" width="${place.width}" height="${place.height}" loading="lazy" alt="${place.alt}">
      <div class="card-body">
        <p class="card-category">${place.category}</p>
        <h2 class="card-title">${place.name}</h2>
        <p class="card-location">${place.location}</p>
        <p>${place.description}</p>
        <div class="card-actions">
          <button type="button" class="button" data-action="details" data-id="${place.id}">Details<span class="visually-hidden"> ${place.name}</span></button>
          <button type="button" class="button button-save" data-action="save" data-id="${place.id}" aria-pressed="${isSaved}">${saveButtonMarkup(place, isSaved)}</button>
        </div>
      </div>
    </li>`;
}

function visiblePlaces() {
  return places.filter((place) => select.value === "all" || place.category === select.value);
}

function updateCount() {
  count.textContent = `Showing ${visiblePlaces().length} of ${places.length} places. ${getSaved().length} saved.`;
}

function render() {
  const saved = getSaved();
  list.innerHTML = visiblePlaces()
    .map((place) => cardMarkup(place, saved.includes(place.id)))
    .join("");
  updateCount();
}

function setupFilter() {
  const categories = [...new Set(places.map((place) => place.category))].sort();
  select.innerHTML = [
    `<option value="all">All places</option>`,
    ...categories.map((category) => `<option value="${category}">${category}</option>`)
  ].join("");
  const stored = getFilter();
  select.value = categories.includes(stored) ? stored : "all";
}

async function loadPlaces() {
  try {
    const response = await fetch("data/places.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    places = await response.json();
    setupFilter();
    render();
  } catch (error) {
    console.error(error);
    errorBox.hidden = false;
  }
}

select.addEventListener("change", () => {
  setFilter(select.value);
  render();
});

list.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) {
    return;
  }
  const place = places.find((item) => item.id === button.dataset.id);
  if (button.dataset.action === "details") {
    openModal(place);
    return;
  }
  const isSaved = toggleSaved(place.id);
  button.setAttribute("aria-pressed", String(isSaved));
  button.innerHTML = saveButtonMarkup(place, isSaved);
  updateCount();
});

loadPlaces();
