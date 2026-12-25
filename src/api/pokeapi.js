import { normalizePokemon } from "./normalize.js";

const BASE_URL = "https://pokeapi.co/api/v2";

export async function fetchPokemon(id, signal) {
  const timeout = AbortSignal.timeout(8000);

  const response = await fetch(`${BASE_URL}/pokemon/${id}`, {
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return normalizePokemon(await response.json());
}
