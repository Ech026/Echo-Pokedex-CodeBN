export function normalizePokemon(data) {
  return {
    id: data.id,
    name: data.name,
    types: data.types.map((item) => item.type.name),
    stats: Object.fromEntries(
      data.stats.map((item) => [item.stat.name, item.base_stat]),
    ),
    image: data.sprites.other["official-artwork"].front_default,
    height: data.height / 10,
    weight: data.weight / 10,
    abilities: data.abilities.map((item) => item.ability.name),
  };
}
