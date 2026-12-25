import { Outlet } from "react-router";

export default function Layout() {
  return (
    <div>
      <header>Pokédex Field Guide</header>
      <main>
        <Outlet />
      </main>
      <footer>Data from PokéAPI</footer>
    </div>
  );
}
