import { useTeam } from "../../context/TeamContext.js";

export default function TeamButton({ pokemon }) {
  const { team, add, remove } = useTeam();
  const onTeam = team.some((p) => p.id === pokemon.id);
  const full = !onTeam && team.length >= 6;

  return (
    <div className="mt-2">
      <button
        type="button"
        disabled={full}
        onClick={() => (onTeam ? remove(pokemon.id) : add(pokemon))}
        className="rounded border px-3 py-2 bg-page disabled:opacity-40"
      >
        {onTeam ? "Remove from team" : "Add to team"}
      </button>
      {full && <p className="text-sm">Team is full (6 of 6).</p>}
    </div>
  );
}
