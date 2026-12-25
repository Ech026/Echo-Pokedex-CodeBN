import TypeMatchups from "./TypeMatchups.jsx";

const sum = (stats) => Object.values(stats).reduce((a, b) => a + b, 0);

function Bar({ value, winner, reverse }) {
  return (
    <div
      className={`flex flex-1 items-center gap-2 ${reverse ? "flex-row-reverse" : ""}`}
    >
      <span
        className={`w-8 text-center ${winner ? "font-bold underline" : ""}`}
      >
        {value}
      </span>
      <div
        className={`flex h-3 flex-1 rounded bg-slate-200 dark:bg-slate-700 ${reverse ? "justify-end" : ""}`}
      >
        <div
          className={`h-3 rounded ${winner ? "bg-emerald-600" : "bg-slate-400"}`}
          style={{ width: `${(value / 255) * 100}%` }}
        />
      </div>
    </div>
  );
}

export default function CompareStats({ left, right }) {
  const leftTotal = sum(left.stats);
  const rightTotal = sum(right.stats);
  const higher = leftTotal > rightTotal ? left : right;

  return (
    <>
      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-bold">Base stats</h2>
        {Object.keys(left.stats).map((name) => (
          <div key={name} className="flex items-center gap-2">
            <Bar
              value={left.stats[name]}
              winner={left.stats[name] > right.stats[name]}
              reverse
            />
            <span className="w-20 text-center text-sm capitalize">
              {name.replace("-", " ")}
            </span>
            <Bar
              value={right.stats[name]}
              winner={right.stats[name] > left.stats[name]}
            />
          </div>
        ))}
        <p className="text-center font-bold">
          Total: {leftTotal} vs {rightTotal}
        </p>
        <p role="status" className="text-center">
          {leftTotal === rightTotal ? (
            "It's a tie."
          ) : (
            <span>
              <span className="capitalize">{higher.name}</span> has the higher
              total.
            </span>
          )}
        </p>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        {[left, right].map((pokemon) => (
          <div key={pokemon.id} className="mt-4">
            <p className="text-lg font-bold capitalize">{pokemon.name}</p>
            <TypeMatchups types={pokemon.types} />
          </div>
        ))}
      </div>
    </>
  );
}
