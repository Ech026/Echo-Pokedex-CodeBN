import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { fetchIndex, fetchPokemon } from "../api/pokeapi.js";
import PokemonCard from "../components/pokemon/PokemonCard.jsx";
import sample from "../data/classroom-pokemon.json";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

export default function FieldGuide() {
  useDocumentTitle("Field guide");

  const [params, setParams] = useSearchParams();
  const [index, setIndex] = useState(null);
  const [loaded, setLoaded] = useState({ key: "", list: [] });
  const [offline, setOffline] = useState(false);

  const q = params.get("q") ?? "";
  const query = q.trim().toLowerCase();
  const number = Number(query.replace("#", ""));
  const requested = Math.max(1, Math.floor(Number(params.get("page"))) || 1);

  const source = offline ? sample : (index ?? []);
  const matches = source.filter(
    (p) => p.name.includes(query) || p.id === number,
  );
  const totalPages = Math.max(1, Math.ceil(matches.length / 12));
  const page = Math.min(requested, totalPages);
  const visible = matches.slice((page - 1) * 12, page * 12);
  const key = offline ? "" : visible.map((p) => p.id).join(",");

  useEffect(() => {
    const controller = new AbortController();

    fetchIndex(controller.signal)
      .then(setIndex)
      .catch(() => {
        if (!controller.signal.aborted) setOffline(true);
      });

    return () => controller.abort();
  }, []);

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

  const loading = !offline && (!index || (key !== "" && loaded.key !== key));
  const cards = offline ? visible : key ? loaded.list : [];

  function goToPage(newPage) {
    setParams((previous) => {
      const next = new URLSearchParams(previous);
      next.set("page", newPage);
      return next;
    });
  }
  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">Field guide</h1>

      <label className="mb-4 block">
        Search by name or number
        <input
          type="search"
          value={q}
          onChange={(e) =>
            setParams(e.target.value ? { q: e.target.value } : {}, {
              replace: true,
            })
          }
          className="mt-1 block w-full rounded border px-3 py-2"
        />
      </label>

      {offline && (
        <p role="status" className="mb-4 rounded border p-3">
          Live data unavailable. Showing classroom sample.
        </p>
      )}

      <p role="status" className="mb-4">
        {loading ? "Loading Pokémon..." : `${matches.length} Pokémon found`}
      </p>

      {!loading && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((item) => (
            <PokemonCard key={item.id} pokemon={item} />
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
            className="rounded border px-4 py-2 disabled:opacity-40"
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
            className="rounded border px-4 py-2 disabled:opacity-40"
          >
            Next
          </button>
        </nav>
      )}
    </>
  );
}
