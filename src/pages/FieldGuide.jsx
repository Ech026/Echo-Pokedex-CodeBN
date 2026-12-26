import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import PokemonCard from "../components/pokemon/PokemonCard.jsx";
import sample from "../data/classroom-pokemon.json";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import { fetchIndex, fetchPokemon, fetchTypeIds } from "../api/pokeapi.js";

const TYPES = [
  "normal",
  "fire",
  "water",
  "electric",
  "grass",
  "ice",
  "fighting",
  "poison",
  "ground",
  "flying",
  "psychic",
  "bug",
  "rock",
  "ghost",
  "dragon",
  "dark",
  "steel",
  "fairy",
];

export default function FieldGuide() {
  useDocumentTitle("Field guide");

  const [params, setParams] = useSearchParams();
  const [index, setIndex] = useState(null);
  const [loaded, setLoaded] = useState({ key: "", list: [] });
  const [offline, setOffline] = useState(false);

  const q = params.get("q") ?? "";
  const type = params.get("type") ?? "";
  const sort = params.get("sort") === "name" ? "name" : "number";
  const view = params.get("view") === "list" ? "list" : "grid";
  const [typeData, setTypeData] = useState({ type: "", ids: [] });
  const typeLoading = !offline && type !== "" && typeData.type !== type;
  const query = q.trim().toLowerCase();
  const number = Number(query.replace("#", ""));
  const requested = Math.max(1, Math.floor(Number(params.get("page"))) || 1);

  const source = offline ? sample : (index ?? []);
  const matches = source.filter((p) => {
    const matchesSearch = p.name.includes(query) || p.id === number;
    const matchesType =
      type === "" ||
      (offline
        ? p.types.includes(type)
        : typeData.type === type && typeData.ids.includes(p.id));
    return matchesSearch && matchesType;
  });
  const sorted = [...matches].sort((a, b) =>
    sort === "name" ? a.name.localeCompare(b.name) : a.id - b.id,
  );
  const totalPages = Math.max(1, Math.ceil(matches.length / 12));
  const page = Math.min(requested, totalPages);
  const visible = sorted.slice((page - 1) * 12, page * 12);
  const key = offline ? "" : visible.map((p) => p.id).join(",");

  useEffect(() => {
    if (offline) return;
    const controller = new AbortController();

    fetchIndex(controller.signal)
      .then(setIndex)
      .catch(() => {
        if (!controller.signal.aborted) setOffline(true);
      });

    return () => controller.abort();
  }, [offline]);

  useEffect(() => {
    if (!key) return;
    const controller = new AbortController();

    Promise.all(key.split(",").map((id) => fetchPokemon(id, controller.signal)))
      .then((list) => setLoaded({ key, list }))
      .catch(() => {
        if (!controller.signal.aborted) setOffline(true);
      });

    return () => controller.abort();
  }, [key]);

  useEffect(() => {
    if (!type || offline) return;
    const controller = new AbortController();

    fetchTypeIds(type, controller.signal)
      .then((ids) => setTypeData({ type, ids }))
      .catch(() => {
        if (!controller.signal.aborted) setOffline(true);
      });

    return () => controller.abort();
  }, [type, offline]);

  const loading =
    !offline && (!index || typeLoading || (key !== "" && loaded.key !== key));
  const cards = offline ? visible : key ? loaded.list : [];

  function updateParam(name, value, options) {
    setParams((previous) => {
      const next = new URLSearchParams(previous);
      if (value) next.set(name, value);
      else next.delete(name);
      if (name !== "page" && name !== "view") next.delete("page");
      return next;
    }, options);
  }

  function goToPage(newPage) {
    updateParam("page", newPage);
  }

  return (
    <>
      <div className="mb-4 flex flex-wrap items-end gap-3">
        <label className="min-w-52 flex-1">
          Search by name or number
          <input
            type="search"
            value={q}
            onChange={(e) =>
              updateParam("q", e.target.value, { replace: true })
            }
            className="mt-1 block w-full rounded-lg border bg-surface px-3 py-2"
          />
        </label>

        <label>
          Type
          <select
            value={type}
            onChange={(e) => updateParam("type", e.target.value)}
            className="mt-1 block rounded-lg border bg-surface px-3 py-2 capitalize"
          >
            <option value="">All types</option>
            {TYPES.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Sort by
          <select
            value={sort}
            onChange={(e) => updateParam("sort", e.target.value)}
            className="mt-1 block rounded-lg border bg-surface px-3 py-2"
          >
            <option value="number">Pokédex number</option>
            <option value="name">Name</option>
          </select>
        </label>

        <div className="flex gap-2" role="group" aria-label="Layout">
          {["grid", "list"].map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={view === option}
              onClick={() => updateParam("view", option)}
              className={`rounded-lg border px-4 py-2 capitalize ${
                view === option
                  ? "bg-accent font-bold text-on-accent"
                  : "bg-surface"
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setOffline(!offline);
            updateParam("page", "");
          }}
          className="rounded-lg border bg-surface px-4 py-2"
        >
          {offline ? "Use live data" : "Use classroom sample"}
        </button>
      </div>

      {offline && (
        <p role="status" className="mb-4 rounded border p-3">
          Showing the classroom sample, not live data.
        </p>
      )}

      <p role="status" className="mb-4">
        {loading ? "Loading Pokémon..." : `${matches.length} Pokémon found`}
      </p>

      {loading && (
        <div
          aria-hidden="true"
          className={
            view === "list"
              ? "flex flex-col gap-3"
              : "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          }
        >
          {Array.from({ length: 12 }, (_, i) => (
            <div
              key={i}
              className={`animate-pulse rounded-xl bg-slate-200 motion-reduce:animate-none dark:bg-slate-700 ${
                view === "list" ? "h-28" : "h-64"
              }`}
            />
          ))}
        </div>
      )}

      {!loading && matches.length === 0 && (
        <div className="rounded-xl border p-6 text-center">
          <p className="mb-3">No Pokémon match your search.</p>
          <button
            type="button"
            onClick={() => setParams(view === "list" ? { view } : {})}
            className="rounded border px-4 py-2"
          >
            Clear filters
          </button>
        </div>
      )}

      {!loading && (
        <div
          className={
            view === "list"
              ? "flex flex-col gap-3"
              : "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          }
        >
          {cards.map((item) => (
            <PokemonCard key={item.id} pokemon={item} view={view} />
          ))}
        </div>
      )}
      {!loading && totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="mt-6 flex items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => goToPage(page - 1)}
            disabled={page === 1}
            className="rounded border bg-surface px-4 py-2 disabled:opacity-40"
          >
            Previous
          </button>
          <span>
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            onClick={() => goToPage(page + 1)}
            disabled={page === totalPages}
            className="rounded border bg-surface px-4 py-2 disabled:opacity-40"
          >
            Next
          </button>
        </nav>
      )}
    </>
  );
}
