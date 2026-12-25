// Each attacking type: which defending types it hits for 2x, 0.5x and 0x
const CHART = {
  normal: ["", "rock steel", "ghost"],
  fire: ["grass ice bug steel", "fire water rock dragon", ""],
  water: ["fire ground rock", "water grass dragon", ""],
  electric: ["water flying", "electric grass dragon", "ground"],
  grass: ["water ground rock", "fire grass poison flying bug dragon steel", ""],
  ice: ["grass ground flying dragon", "fire water ice steel", ""],
  fighting: [
    "normal ice rock dark steel",
    "poison flying psychic bug fairy",
    "ghost",
  ],
  poison: ["grass fairy", "poison ground rock ghost", "steel"],
  ground: ["fire electric poison rock steel", "grass bug", "flying"],
  flying: ["grass fighting bug", "electric rock steel", ""],
  psychic: ["fighting poison", "psychic steel", "dark"],
  bug: [
    "grass psychic dark",
    "fire fighting poison flying ghost steel fairy",
    "",
  ],
  rock: ["fire ice flying bug", "fighting ground steel", ""],
  ghost: ["psychic ghost", "dark", "normal"],
  dragon: ["dragon", "steel", "fairy"],
  dark: ["psychic ghost", "fighting dark fairy", ""],
  steel: ["ice rock fairy", "fire water electric steel", ""],
  fairy: ["fighting dragon dark", "fire poison steel", ""],
};

export const ALL_TYPES = Object.keys(CHART);

export function getMultiplier(attack, defenderTypes) {
  const [double, half, zero] = CHART[attack].map((list) => list.split(" "));

  return defenderTypes.reduce((total, type) => {
    if (zero.includes(type)) return 0;
    if (half.includes(type)) return total * 0.5;
    if (double.includes(type)) return total * 2;
    return total;
  }, 1);
}

export function getMatchups(defenderTypes) {
  const all = ALL_TYPES.map((type) => ({
    type,
    value: getMultiplier(type, defenderTypes),
  }));

  return {
    weak: all.filter((m) => m.value > 1),
    resist: all.filter((m) => m.value > 0 && m.value < 1),
    immune: all.filter((m) => m.value === 0),
  };
}
