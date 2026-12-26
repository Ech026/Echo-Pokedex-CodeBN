import { useRef } from "react";
import { Link } from "react-router";
import { useTeam } from "../context/TeamContext.js";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import sample from "../data/classroom-pokemon.json";
import TeamAnalysis from "../components/pokemon/TeamAnalysis.jsx";
import TypeBadge from "../components/pokemon/TypeBadge.jsx";

export default function Team() {
  useDocumentTitle("Team builder");
  const { team, add, remove, clear } = useTeam();
  const full = team.length >= 6;
  const pickerRef = useRef(null);

  function goToPicker() {
    pickerRef.current.scrollIntoView();
    pickerRef.current.focus();
  }

  function handleClear() {
    if (window.confirm("Clear your whole team?")) clear();
  }

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Team builder</h1>

      <button
        type="button"
        onClick={handleClear}
        disabled={team.length === 0}
        className="mb-4 rounded border px-4 py-2 disabled:opacity-40"
      >
        Clear team
      </button>

      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => {
          const pokemon = team[i];

          return (
            <li
              key={pokemon?.id ?? `empty-${i}`}
              className="rounded-xl border bg-surface p-4 text-center"
            >
              {pokemon ? (
                <>
                  <img
                    src={pokemon.image}
                    alt=""
                    className="mx-auto h-24 w-24 object-contain"
                  />
                  <Link
                    to={`/pokemon/${pokemon.id}`}
                    className="font-bold capitalize underline"
                  >
                    {pokemon.name}
                  </Link>
                  <div>
                    {pokemon.types.map((type) => (
                      <TypeBadge key={type} type={type} />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(pokemon.id)}
                    aria-label={`Remove ${pokemon.name}`}
                    className="mt-2 rounded border px-3 py-2"
                  >
                    Remove
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={goToPicker}
                  className="min-h-32 w-full"
                >
                  Empty slot {i + 1}: <br /> add a Pokémon
                </button>
              )}
            </li>
          );
        })}
      </ul>
      <TeamAnalysis team={team} />
      <section ref={pickerRef} tabIndex={-1} className="mt-8">
        <h2 className="text-xl font-bold">Picker</h2>
        {full && (
          <p role="status">Team is full (6 of 6). Remove one to add another.</p>
        )}

        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {sample.map((pokemon) => {
            const added = team.some((p) => p.id === pokemon.id);

            return (
              <li
                key={pokemon.id}
                className="rounded-xl border bg-surface p-3 text-center"
              >
                <img
                  src={pokemon.image}
                  alt=""
                  loading="lazy"
                  className="mx-auto h-20 w-20 object-contain"
                />
                <p className="font-bold capitalize">{pokemon.name}</p>
                <button
                  type="button"
                  disabled={added || full}
                  onClick={() => add(pokemon)}
                  aria-label={
                    added ? `${pokemon.name} added` : `Add ${pokemon.name}`
                  }
                  className="mt-2 rounded border px-3 py-2 disabled:opacity-40"
                >
                  {added ? "Added" : "Add"}
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
