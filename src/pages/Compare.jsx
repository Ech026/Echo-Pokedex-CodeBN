import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { fetchPokemon } from "../api/pokeapi.js";
import { useTeam } from "../context/TeamContext.js";
import sample from "../data/classroom-pokemon.json";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import CompareStats from "../components/pokemon/CompareStats.jsx";
import TypeBadge from "../components/pokemon/TypeBadge.jsx";

function Side({ label, pokemon, otherId, options, onSelect }) {
  const total = Object.values(pokemon.stats).reduce((sum, v) => sum + v, 0);

  return (
    <section className="rounded-xl border p-4 text-center bg-surface">
      <label className="block">
        {label}
        <select
          value={pokemon.id}
          onChange={(e) => onSelect(Number(e.target.value))}
          className="mt-1 block w-full rounded border bg-white px-3 py-2 capitalize dark:bg-slate-900"
        >
          {options.map((p) => (
            <option key={p.id} value={p.id} disabled={p.id === otherId}>
              {p.name}
            </option>
          ))}
        </select>
      </label>
      <img
        src={pokemon.image}
        alt=""
        className="mx-auto h-40 w-40 object-contain"
      />
      <h2 className="text-xl font-bold capitalize">{pokemon.name}</h2>
      <div className="flex justify-center gap-2">
        {pokemon.types.map((type) => (
          <TypeBadge key={type} type={type} />
        ))}
      </div>{" "}
      <p>Base stat total: {total}</p>
    </section>
  );
}

export default function Compare() {
  useDocumentTitle("Compare");
  const { team } = useTeam();
  const [params, setParams] = useSearchParams();
  const [fetched, setFetched] = useState({});

  const map = new Map([...sample, ...team].map((p) => [p.id, p]));
  Object.values(fetched).forEach((p) => p && map.set(p.id, p));

  const leftId = Number(params.get("left"));
  const rightId = Number(params.get("right"));

  const missingKey = [leftId, rightId]
    .filter(
      (id) =>
        Number.isInteger(id) &&
        id >= 1 &&
        id <= 1025 &&
        !map.has(id) &&
        !(id in fetched),
    )
    .join(",");

  useEffect(() => {
    if (!missingKey) return;
    const controller = new AbortController();
    const ids = missingKey.split(",").map(Number);

    Promise.all(
      ids.map((id) => fetchPokemon(id, controller.signal).catch(() => null)),
    ).then((list) => {
      if (controller.signal.aborted) return;
      setFetched((previous) => ({
        ...previous,
        ...Object.fromEntries(ids.map((id, i) => [id, list[i]])),
      }));
    });

    return () => controller.abort();
  }, [missingKey]);

  const options = [...map.values()];
  const left = map.get(leftId) ?? sample[0];
  let right = map.get(rightId);
  if (!right || right.id === left.id) {
    right = options.find((p) => p.id !== left.id);
  }

  const select = (newLeft, newRight) =>
    setParams({ left: newLeft, right: newRight });

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Compare</h1>

      {missingKey ? (
        <p role="status">Loading Pokémon...</p>
      ) : (
        <>
          <button
            type="button"
            onClick={() => select(right.id, left.id)}
            className="mb-4 rounded border px-4 py-2"
          >
            Swap sides
          </button>
          <div className="grid gap-4 sm:grid-cols-2">
            <Side
              label="Left Pokémon"
              pokemon={left}
              otherId={right.id}
              options={options}
              onSelect={(id) => select(id, right.id)}
            />
            <Side
              label="Right Pokémon"
              pokemon={right}
              otherId={left.id}
              options={options}
              onSelect={(id) => select(left.id, id)}
            />
          </div>
          <CompareStats left={left} right={right} />
        </>
      )}
    </>
  );
}
