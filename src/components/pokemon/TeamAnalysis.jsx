import { analyzeTeam } from "../../lib/teamAnalysis.js";
import StatBar from "./StatBar.jsx";
import TypeBadge from "./TypeBadge.jsx";

function TypeList({ label, types }) {
  return (
    <div className="mt-2 flex flex-wrap items-center gap-2">
      <span>{label}:</span>
      {types.length === 0
        ? "None"
        : types.map((type) => <TypeBadge key={type} type={type} />)}
    </div>
  );
}

export default function TeamAnalysis({ team }) {
  const { covered, uncovered, shared, averages, averageTotal } =
    analyzeTeam(team);

  return (
    <section className="mt-8 space-y-4">
      <h2 className="text-xl font-bold">Team analysis</h2>

      {team.length === 0 ? (
        <p>Add a Pokémon to see your team analysis.</p>
      ) : (
        <>
          <p>Members: {team.length} of 6</p>
          <p>Average base stat total: {averageTotal}</p>

          <div>
            <h3 className="font-semibold">
              Super-effective coverage: {covered.length} / 18
            </h3>
            <TypeList label="Covered" types={covered} />
            <TypeList label="Uncovered" types={uncovered} />
          </div>

          <div>
            <h3 className="font-semibold">
              Shared weaknesses: {shared.length}
            </h3>
            <TypeList label="Weak to" types={shared} />{" "}
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold">Average stats</h3>
            {averages.map(([name, value]) => (
              <StatBar key={name} label={name} value={value} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
