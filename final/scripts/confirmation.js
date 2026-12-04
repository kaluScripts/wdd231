const params = new URLSearchParams(window.location.search);

const fields = ["name", "email", "arrival", "travellers", "interest", "notes"];

fields.forEach((field) => {
  const target = document.querySelector(`#${field}`);
  target.textContent = params.get(field) || "Not provided";
});

const arrival = params.get("arrival");
if (arrival) {
  document.querySelector("#arrival").textContent = new Date(`${arrival}T00:00:00`).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

const stamp = params.get("timestamp");
document.querySelector("#timestamp").textContent = stamp
  ? new Date(stamp).toLocaleString()
  : "Not provided";

const greeting = document.querySelector("#greeting-name");
greeting.textContent = params.get("name") || "traveller";
