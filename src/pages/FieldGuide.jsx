import { useEffect, useState } from "react";
import { fetchPokemon } from "../api/pokeapi.js";
import PokemonCard from "../components/pokemon/PokemonCard.jsx";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

const ids = Array.from({ length: 12 }, (_, index) => index + 1);

export default function FieldGuide() {
  useDocumentTitle("Field guide");

  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const results = await Promise.all(
          ids.map((id) => fetchPokemon(id, controller.signal)),
        );
        if (!controller.signal.aborted) setPokemon(results);
      } catch {
        if (!controller.signal.aborted) setError("Could not load Pokémon.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, []);

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Field guide</h1>
      {loading && <p role="status">Loading Pokémon...</p>}
      {error && <p role="alert">{error}</p>}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pokemon.map((item) => (
          <PokemonCard key={item.id} pokemon={item} />
        ))}
      </div>
    </>
  );
}
