export default function PokemonCard({ pokemon }) {
  const total = Object.values(pokemon.stats).reduce(
    (sum, value) => sum + value,
    0,
  );

  return (
    <article className="rounded-xl border p-4 text-center">
      <img
        src={pokemon.image}
        alt=""
        loading="lazy"
        className="mx-auto h-32 w-32 object-contain"
      />
      <p className="text-sm">#{String(pokemon.id).padStart(4, "0")}</p>
      <h2 className="text-lg font-bold capitalize">{pokemon.name}</h2>
      <p className="capitalize">{pokemon.types.join(" / ")}</p>
      <p className="text-sm">Base stat total: {total}</p>
    </article>
  );
}
