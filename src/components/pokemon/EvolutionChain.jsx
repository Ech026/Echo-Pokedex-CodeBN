import { useEffect, useState } from "react";
import { Link } from "react-router";
import { fetchEvolution } from "../../api/pokeapi.js";

function Stage({ stage, currentId }) {
  const current = stage.id === currentId;

  return (
    <li>
      {stage.requirement && <p className="text-sm">↓ {stage.requirement}</p>}
      <Link
        to={`/pokemon/${stage.id}`}
        aria-current={current ? "page" : undefined}
        className={`my-1 inline-flex items-center gap-2 rounded px-3 py-1 capitalize ${
          current ? "border-2 font-bold" : "border"
        }`}
      >
        <img
          src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${stage.id}.png`}
          alt=""
          width="48"
          height="48"
          loading="lazy"
          className="h-12 w-12 object-contain [image-rendering:pixelated]"
        />
        {stage.name} {current && "(current)"}
      </Link>
      {stage.next.length > 0 && (
        <ul className="ml-4">
          {stage.next.map((child) => (
            <Stage key={child.id} stage={child} currentId={currentId} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function EvolutionChain({ url, currentId }) {
  const [chain, setChain] = useState(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    fetchEvolution(url, controller.signal)
      .then(setChain)
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      });

    return () => controller.abort();
  }, [url, attempt]);

  return (
    <section className="mt-6">
      <h2 className="text-xl font-bold">Evolution chain</h2>
      {error && (
        <button
          type="button"
          onClick={() => {
            setError(false);
            setAttempt(attempt + 1);
          }}
          className="underline"
        >
          Could not load. Try again
        </button>
      )}
      {!error && !chain && <p role="status">Loading evolution...</p>}
      {chain && (
        <ul>
          <Stage stage={chain} currentId={currentId} />
        </ul>
      )}
    </section>
  );
}
