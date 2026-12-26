import { NavLink } from "react-router";
import { useTeam } from "../../context/TeamContext.js";
import ThemeToggle from "./ThemeToggle.jsx";

const links = [
  { to: "/", label: "Field guide" },
  { to: "/team", label: "Team builder" },
  { to: "/compare", label: "Compare" },
  { to: "/quiz", label: "Quiz" },
];

export default function Header() {
  const { team } = useTeam();

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b p-4 bg-surface">
      <p className="text-lg font-bold">Pokédex Field Guide</p>
      <nav aria-label="Main">
        <ul className="flex flex-wrap gap-2">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `block px-3 py-2 ${isActive ? "font-bold underline underline-offset-4" : ""}`
                }
              >
                {to === "/team" ? `${label} (${team.length})` : label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <ThemeToggle />
    </header>
  );
}
