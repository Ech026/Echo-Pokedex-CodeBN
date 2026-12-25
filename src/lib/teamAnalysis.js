import { ALL_TYPES, getMatchups, getMultiplier } from "./typeChart.js";

export function analyzeTeam(team) {
  const teamTypes = team.flatMap((p) => p.types);

  const covered = ALL_TYPES.filter((target) =>
    teamTypes.some((type) => getMultiplier(type, [target]) > 1),
  );
  const uncovered = ALL_TYPES.filter((type) => !covered.includes(type));

  const weakLists = team.map((p) => getMatchups(p.types).weak);
  const shared = ALL_TYPES.filter(
    (type) =>
      weakLists.filter((list) => list.some((m) => m.type === type)).length >= 2,
  );

  const averages = Object.keys(team[0]?.stats ?? {}).map((name) => [
    name,
    Math.round(team.reduce((sum, p) => sum + p.stats[name], 0) / team.length),
  ]);

  const total = team
    .flatMap((p) => Object.values(p.stats))
    .reduce((sum, value) => sum + value, 0);
  const averageTotal = team.length ? Math.round(total / team.length) : 0;

  return { covered, uncovered, shared, averages, averageTotal };
}
