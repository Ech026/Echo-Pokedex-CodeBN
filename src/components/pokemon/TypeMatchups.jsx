import { getMatchups } from "../../lib/typeChart.js";
import TypeBadge from "./TypeBadge.jsx";

export default function TypeMatchups({ types }) {
  const { weak, resist, immune } = getMatchups(types);
  const groups = [
    ["Weak to", weak],
    ["Resistant to", resist],
    ["Immune to", immune],
  ];

  return (
    <section className="mt-6">
      <h2 className="text-xl font-bold">Type matchups</h2>
      {groups.map(([title, list]) => (
        <div key={title} className="mt-3">
          <h3 className="font-semibold">{title}</h3>
          {list.length === 0 ? (
            <p>None</p>
          ) : (
            <ul className="flex flex-wrap gap-2">
              {list.map(({ type, value }) => (
                <li key={type} className="px-2 py-1 capitalize">
                  <TypeBadge type={type} /> {value}×
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </section>
  );
}
