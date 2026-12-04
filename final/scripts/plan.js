const timestamp = document.querySelector("#timestamp");
timestamp.value = new Date().toISOString();

const arrival = document.querySelector("#arrival");
arrival.min = new Date().toISOString().slice(0, 10);
