import { NavLink } from "react-router";
import ThemeToggle from "./ThemeToggle.jsx";

const links = [
  { to: "/", label: "Field guide" },
  { to: "/team", label: "Team builder" },
  { to: "/compare", label: "Compare" },
  { to: "/quiz", label: "Quiz" },
];

export default function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b p-4">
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
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <ThemeToggle />
    </header>
  );
}
