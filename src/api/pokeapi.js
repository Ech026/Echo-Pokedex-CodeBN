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

export async function fetchSpecies(id, signal) {
  const data = await getJson(`/pokemon-species/${id}`, signal);
  const entry = data.flavor_text_entries.find((e) => e.language.name === "en");

  return {
    description: entry?.flavor_text.replace(/\s+/g, " ") ?? "No description.",
    habitat: data.habitat?.name ?? "Unknown",
    eggGroups: data.egg_groups.map((g) => g.name),
    growthRate: data.growth_rate?.name ?? "Unknown",
    captureRate: data.capture_rate,
    happiness: data.base_happiness ?? "Unknown",
    evolutionUrl: data.evolution_chain?.url,
  };
}

function describe(details) {
  if (!details) return "";
  const parts = [];
  if (details.trigger.name === "trade") parts.push("Trade");
  if (details.min_level) parts.push(`Level ${details.min_level}`);
  if (details.item) parts.push(`Use ${details.item.name}`);
  if (details.held_item) parts.push(`Holding ${details.held_item.name}`);
  if (details.min_happiness) parts.push("High friendship");
  if (details.known_move) parts.push(`Knowing ${details.known_move.name}`);
  if (details.location) parts.push(`At ${details.location.name}`);
  if (details.time_of_day) parts.push(`During ${details.time_of_day}`);
  return parts.join(", ") || details.trigger.name;
}

function toStage(node) {
  return {
    id: Number(node.species.url.split("/").at(-2)),
    name: node.species.name,
    requirement: describe(node.evolution_details[0]),
    next: node.evolves_to.map(toStage),
  };
}

export async function fetchEvolution(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  return toStage(data.chain);
}
