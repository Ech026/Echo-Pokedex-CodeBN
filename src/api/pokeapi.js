import { normalizePokemon } from "./normalize.js";

const BASE_URL = "https://pokeapi.co/api/v2";

async function getJson(path, signal) {
  const timeout = AbortSignal.timeout(8000);
  const response = await fetch(`${BASE_URL}${path}`, {
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

export async function fetchPokemon(id, signal) {
  return normalizePokemon(await getJson(`/pokemon/${id}`, signal));
}

export async function fetchIndex(signal) {
  const data = await getJson("/pokemon?limit=1025", signal);
  return data.results.map((item, i) => ({ id: i + 1, name: item.name }));
}

export async function fetchTypeIds(type, signal) {
  const data = await getJson(`/type/${type}`, signal);
  return data.pokemon
    .map((item) => Number(item.pokemon.url.split("/").at(-2)))
    .filter((id) => id <= 1025);
}
