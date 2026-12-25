import { useState } from "react";

import { Routes, Route } from "react-router";

import FieldGuide from "./pages/FieldGuide.jsx";
import PokemonDetail from "./pages/PokemonDetail.jsx";
import Team from "./pages/Team.jsx";
import Compare from "./pages/Compare.jsx";
import Quiz from "./pages/Quiz.jsx";
import NotFound from "./pages/NotFound.jsx";
import Layout from "./components/layout/Layout.jsx";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<FieldGuide />} />
        <Route path="/pokemon/:id" element={<PokemonDetail />} />
        <Route path="/team" element={<Team />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
