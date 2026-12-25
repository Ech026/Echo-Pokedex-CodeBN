import { useRef } from "react";
import { Outlet } from "react-router";
import Header from "./Header.jsx";

export default function Layout() {
  const mainRef = useRef(null);

  function handleSkip(event) {
    event.preventDefault();
    mainRef.current.focus();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        onClick={handleSkip}
        className="sr-only focus:not-sr-only focus:p-3 focus:underline"
      >
        Skip to main content
      </a>
      <Header />
      <main
        id="main"
        ref={mainRef}
        tabIndex={-1}
        className="mx-auto w-full max-w-5xl flex-1 p-4"
      >
        <Outlet />
      </main>
      <footer className="border-t p-4 text-center text-sm">
        Data from PokéAPI
      </footer>
    </div>
  );
}
