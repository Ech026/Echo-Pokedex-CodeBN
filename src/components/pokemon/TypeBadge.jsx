import { useState } from "react";

// Listed in PokéAPI ID order: normal = 1 ... fairy = 18
const TYPE_ORDER = [
  "normal",
  "fighting",
  "flying",
  "poison",
  "ground",
  "rock",
  "bug",
  "ghost",
  "steel",
  "fire",
  "water",
  "grass",
  "electric",
  "psychic",
  "ice",
  "dragon",
  "dark",
  "fairy",
];

const BASE =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/types/generation-vi/omega-ruby-alpha-sapphire";

export default function TypeBadge({ type }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="rounded border px-2 py-1 text-sm capitalize">
        {type}
      </span>
    );
  }

  return (
    <img
      src={`${BASE}/${TYPE_ORDER.indexOf(type) + 1}.png`}
      alt={type}
      onError={() => setFailed(true)}
      className="inline-block h-6 w-auto"
    />
  );
}
