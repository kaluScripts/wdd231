const toggle = document.querySelector("#nav-toggle");
const navList = document.querySelector("#primary-nav");

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  navList.classList.toggle("is-open", open);
}

toggle.addEventListener("click", () => {
  setMenu(toggle.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    toggle.focus();
  }
});
