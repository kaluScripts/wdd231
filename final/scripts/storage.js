const SAVED_KEY = "visit-enugu:saved";
const FILTER_KEY = "visit-enugu:filter";

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    return;
  }
}

export function getSaved() {
  const saved = read(SAVED_KEY, []);
  return Array.isArray(saved) ? saved : [];
}

export function toggleSaved(id) {
  const saved = getSaved();
  const next = saved.includes(id) ? saved.filter((item) => item !== id) : [...saved, id];
  write(SAVED_KEY, next);
  return next.includes(id);
}

export function getFilter() {
  return read(FILTER_KEY, "all");
}

export function setFilter(value) {
  write(FILTER_KEY, value);
}
