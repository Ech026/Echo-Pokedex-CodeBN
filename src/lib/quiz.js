export function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createRounds(pokemon, count = 8) {
  return shuffle(pokemon)
    .slice(0, count)
    .map((answer) => {
      const others = shuffle(pokemon.filter((p) => p.id !== answer.id));
      return { answer, choices: shuffle([answer, ...others.slice(0, 3)]) };
    });
}
