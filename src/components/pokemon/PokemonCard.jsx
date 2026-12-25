import { Link } from "react-router";
import TeamButton from "./TeamButton.jsx";

export default function PokemonCard({ pokemon, view }) {
  const total = Object.values(pokemon.stats).reduce(
    (sum, value) => sum + value,
    0,
  );
  const isList = view === "list";

  return (
    <article
      className={`rounded-xl border p-4 ${
        isList ? "flex items-center gap-4" : "text-center"
      }`}
    >
      <img
        src={pokemon.image}
        alt=""
        loading="lazy"
        className={`object-contain ${isList ? "h-20 w-20 shrink-0" : "mx-auto h-32 w-32"}`}
      />
      <div>
        <p className="text-sm">#{String(pokemon.id).padStart(4, "0")}</p>
        <h2 className="text-lg font-bold capitalize">
          <Link to={`/pokemon/${pokemon.id}`} className="underline">
            {pokemon.name}
          </Link>
        </h2>{" "}
        <p className="capitalize">{pokemon.types.join(" / ")}</p>
        <p className="text-sm">Base stat total: {total}</p>
      </div>
    </article>
  );
}
