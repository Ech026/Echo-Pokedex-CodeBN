import { useEffect, useState } from "react";
import { TeamContext } from "./TeamContext.js";

const KEY = "pokedex.team.v1";

function loadTeam() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved.slice(0, 6) : [];
  } catch {
    return [];
  }
}

export default function TeamProvider({ children }) {
  const [team, setTeam] = useState(loadTeam);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(team));
    } catch {
      // The team still works in memory if storage is blocked.
    }
  }, [team]);

  function add(pokemon) {
    setTeam((current) =>
      current.length >= 6 || current.some((p) => p.id === pokemon.id)
        ? current
        : [...current, pokemon],
    );
  }

  function remove(id) {
    setTeam((current) => current.filter((p) => p.id !== id));
  }

  function clear() {
    setTeam([]);
  }

  return (
    <TeamContext.Provider value={{ team, add, remove, clear }}>
      {children}
    </TeamContext.Provider>
  );
}
