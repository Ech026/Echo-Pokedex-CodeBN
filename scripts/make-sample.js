import { mkdir, writeFile } from "node:fs/promises";
import { fetchPokemon } from "../src/api/pokeapi.js";

const ids = [
  1, 4, 7, 10, 16, 25, 35, 37, 39, 52, 54, 58, 63, 66, 74, 81, 92, 95, 104, 129,
  131, 133, 143, 147, 150,
];

await mkdir("public/pokemon", { recursive: true });
await mkdir("src/data", { recursive: true });

const sample = [];

for (const id of ids) {
  const pokemon = await fetchPokemon(id);
  const response = await fetch(pokemon.image);
  if (!response.ok) throw new Error(`Image ${id} failed`);

  const bytes = Buffer.from(await response.arrayBuffer());
  await writeFile(`public/pokemon/${id}.png`, bytes);

  sample.push({ ...pokemon, image: `/pokemon/${id}.png` });
  console.log(`Saved ${pokemon.name}`);
}

await writeFile(
  "src/data/classroom-pokemon.json",
  JSON.stringify(sample, null, 2),
);
