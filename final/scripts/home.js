import { showWeather } from "./weather.js";

const FEATURED = ["ngwo-pine-forest", "nike-lake-resort", "ezeagu-tourist-complex", "iva-valley"];

const list = document.querySelector("#featured-list");
const weather = document.querySelector("#weather");

function featuredMarkup(place) {
  return `
    <li class="place-card">
      <img src="${place.image}" width="${place.width}" height="${place.height}" loading="lazy" alt="${place.alt}">
      <div class="card-body">
        <p class="card-category">${place.category}</p>
        <h3 class="card-title">${place.name}</h3>
        <p class="card-location">${place.location}</p>
        <p>${place.description}</p>
      </div>
    </li>`;
}

async function showFeatured() {
  try {
    const response = await fetch("data/places.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const places = await response.json();
    list.innerHTML = places
      .filter((place) => FEATURED.includes(place.id))
      .map(featuredMarkup)
      .join("");
  } catch (error) {
    console.error(error);
    list.innerHTML = `<li>The featured places could not be loaded.</li>`;
  }
}

showWeather(weather);
showFeatured();
