import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { fetchPokemon } from "../api/pokeapi.js";
import sample from "../data/classroom-pokemon.json";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import StatBar from "../components/pokemon/StatBar.jsx";
import TypeMatchups from "../components/pokemon/TypeMatchups.jsx";
import PokemonFacts from "../components/pokemon/PokemonFacts.jsx";
import TeamButton from "../components/pokemon/TeamButton.jsx";
import TypeBadge from "../components/pokemon/TypeBadge.jsx";
import useFavicon from "../hooks/useFavicon.js";

export default function PokemonDetail() {
  const { id } = useParams();
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({ key: "" });

  const number = Number(id);
  const valid = Number.isInteger(number) && number >= 1 && number <= 1025;
  const key = `${number}-${attempt}`;
  const loading = valid && result.key !== key;
  const pokemon = valid && !loading ? result.pokemon : null;

  useDocumentTitle(pokemon ? pokemon.name : `Pokémon #${id}`);
  useFavicon(pokemon?.image);
  useEffect(() => {
    if (!valid) return;
    const controller = new AbortController();

    fetchPokemon(number, controller.signal)
      .then((data) => setResult({ key, pokemon: data }))
      .catch((error) => {
        if (controller.signal.aborted) return;
        const notFound = error.message === "HTTP 404";
        const backup = sample.find((p) => p.id === number);
        setResult({ key, pokemon: backup, notFound });
      });

    return () => controller.abort();
  }, [number, valid, key]);

  if (loading) {
    return <h1 role="status">Loading Pokémon...</h1>;
  }

  if (!pokemon) {
    const missing = !valid || result.notFound;
    return (
      <>
        <h1 className="mb-4 text-2xl font-bold">
          {missing ? "Pokémon not found" : "Could not load Pokémon"}
        </h1>
        {!missing && (
          <button
            type="button"
            onClick={() => setAttempt(attempt + 1)}
            className="mr-4 rounded border px-4 py-2"
          >
            Try again
          </button>
        )}
        <Link to="/" className="underline">
          <span>←</span>Back to field guide
        </Link>
      </>
    );
  }
  const card = "rounded-xl border bg-surface p-4 shadow-sm";

  return (
    <article className="space-y-4">
      <div>
        <Link to="/" className="underline">
          <span aria-hidden="true">← </span>Back to field guide
        </Link>
      </div>

      <div className={card}>
        <img
          src={pokemon.image}
          alt={`Artwork of ${pokemon.name}`}
          className="mx-auto h-64 w-64 object-contain"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-[minmax(14rem,1fr)_2fr]">
        <div className={card}>
          <p>#{String(pokemon.id).padStart(4, "0")}</p>
          <h1 className="text-3xl font-bold capitalize">{pokemon.name}</h1>
          <div className="my-2 flex gap-2">
            {pokemon.types.map((type) => (
              <TypeBadge key={type} type={type} />
            ))}
          </div>
          <p>Height: {pokemon.height} m</p>
          <p>Weight: {pokemon.weight} kg</p>
          <TeamButton pokemon={pokemon} />
          <Link
            to={`/compare?left=${pokemon.id}`}
            className="mt-2 inline-block rounded border bg-page px-3 py-2"
          >
            Compare
          </Link>
        </div>

        <section className={`${card} space-y-2`}>
          <h2 className="text-xl font-bold">Base stats</h2>
          {Object.entries(pokemon.stats).map(([name, value]) => (
            <StatBar key={name} label={name} value={value} />
          ))}
          <p className="font-bold">
            Total: {Object.values(pokemon.stats).reduce((sum, v) => sum + v, 0)}
          </p>
        </section>
      </div>

      <div className={`${card} [&>section]:mt-0`}>
        <TypeMatchups types={pokemon.types} />
      </div>
      <div className={`${card} [&>section]:mt-0`}>
        <PokemonFacts key={pokemon.id} pokemon={pokemon} />
      </div>
    </article>
  );
}
