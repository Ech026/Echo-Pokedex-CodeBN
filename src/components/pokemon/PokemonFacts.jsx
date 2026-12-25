import { useEffect, useState } from "react";
import { fetchSpecies } from "../../api/pokeapi.js";
import EvolutionChain from "./EvolutionChain.jsx";

export default function PokemonFacts({ pokemon }) {
  const [species, setSpecies] = useState(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    fetchSpecies(pokemon.id, controller.signal)
      .then(setSpecies)
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      });

    return () => controller.abort();
  }, [pokemon.id, attempt]);

  function retry() {
    setError(false);
    setAttempt(attempt + 1);
  }

  return (
    <section className="mt-6">
      <h2 className="text-xl font-bold">About</h2>
      <p className="capitalize">
        Abilities: {pokemon.abilities?.join(", ") ?? "Unknown"}
      </p>

      {error && (
        <p role="alert">
          Could not load more facts.{" "}
          <button type="button" onClick={retry} className="underline">
            Try again
          </button>
        </p>
      )}
      {!error && !species && <p role="status">Loading facts...</p>}

      {species && (
        <>
          <p className="my-2">{species.description}</p>
          <dl className="grid grid-cols-2 gap-2 capitalize">
            <dt>Habitat</dt>
            <dd>{species.habitat}</dd>
            <dt>Egg groups</dt>
            <dd>{species.eggGroups.join(", ")}</dd>
            <dt>Growth rate</dt>
            <dd>{species.growthRate.replaceAll("-", " ")}</dd>
            <dt>Capture rate</dt>
            <dd>{species.captureRate}</dd>
            <dt>Base happiness</dt>
            <dd>{species.happiness}</dd>
          </dl>
        </>
      )}
      {species?.evolutionUrl && (
        <EvolutionChain url={species.evolutionUrl} currentId={pokemon.id} />
      )}
    </section>
  );
}
