const dialog = document.querySelector("#place-modal");

function modalMarkup(place) {
  return `
    <div class="modal-content">
      <button type="button" class="modal-close" data-close aria-label="Close details">&times;</button>
      <img src="${place.image}" width="${place.width}" height="${place.height}" alt="${place.alt}">
      <p class="card-category">${place.category}</p>
      <h2>${place.name}</h2>
      <p class="card-location">${place.location}</p>
      <p>${place.description}</p>
      <p class="modal-tip"><strong>Visit tip:</strong> ${place.tip}</p>
    </div>`;
}

export function openModal(place) {
  dialog.innerHTML = modalMarkup(place);
  dialog.showModal();
}

dialog.addEventListener("click", (event) => {
  if (event.target === dialog || event.target.closest("[data-close]")) {
    dialog.close();
  }
});
