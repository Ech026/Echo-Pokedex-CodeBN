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
    <header className="flex flex-wrap items-center justify-between gap-2 border-b p-3 sm:gap-4 sm:p-4 bg-surface">
      <p className="font-bold sm:text-lg">Pokédex Field Guide</p>

      <nav
        aria-label="Main"
        className="order-last w-full sm:order-none sm:w-auto"
      >
        <ul className="grid grid-cols-4 gap-1 sm:flex sm:gap-2">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `flex h-full min-h-11 items-center justify-center px-1 text-center text-sm sm:px-3 sm:text-base ${
                    isActive ? "font-bold underline underline-offset-4" : ""
                  }`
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
