import { useEffect, useRef, useState } from "react";
import sample from "../data/classroom-pokemon.json";
import useDocumentTitle from "../hooks/useDocumentTitle.js";
import { createRounds } from "../lib/quiz.js";

const KEY = "pokedex.quiz.best.v1";

function loadBest() {
  try {
    return Number(localStorage.getItem(KEY)) || 0;
  } catch {
    return 0;
  }
}

const newGame = () => ({
  rounds: createRounds(sample),
  index: 0,
  picked: null,
  score: 0,
  streak: 0,
  bestStreak: 0,
});

export default function Quiz() {
  useDocumentTitle("Quiz");
  const [game, setGame] = useState(newGame);
  const [best, setBest] = useState(loadBest);
  const nextRef = useRef(null);

  const { rounds, index, picked, score, streak, bestStreak } = game;
  const finished = index >= rounds.length;
  const round = rounds[index];

  function choose(choice) {
    if (finished || picked !== null) return;
    const correct = choice.id === round.answer.id;
    const newStreak = correct ? streak + 1 : 0;

    setGame({
      ...game,
      picked: choice.id,
      score: score + (correct ? 1 : 0),
      streak: newStreak,
      bestStreak: Math.max(bestStreak, newStreak),
    });
  }

  function next() {
    if (index === rounds.length - 1 && score > best) {
      setBest(score);
      try {
        localStorage.setItem(KEY, score);
      } catch {
        // Best score still works in memory.
      }
    }
    setGame({ ...game, index: index + 1, picked: null });
  }

  useEffect(() => {
    function handleKey(event) {
      if (
        finished ||
        event.repeat ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
      )
        return;

      if (picked === null && ["1", "2", "3", "4"].includes(event.key)) {
        choose(round.choices[Number(event.key) - 1]);
      } else if (
        picked !== null &&
        event.key === "Enter" &&
        !event.target.closest("a, button")
      ) {
        next();
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  useEffect(() => {
    if (picked !== null) nextRef.current?.focus();
  }, [picked]);

  if (finished) {
    return (
      <div className="text-center">
        <h1 className="mb-4 text-2xl font-bold">Quiz results</h1>
        <p>
          Score: {score} / {rounds.length}
        </p>
        <p>Accuracy: {Math.round((score / rounds.length) * 100)}%</p>
        <p>Best streak: {bestStreak}</p>
        <p>Best score: {best}</p>
        <button
          type="button"
          onClick={() => setGame(newGame())}
          className="mt-4 rounded border px-4 py-2"
        >
          Play again
        </button>
      </div>
    );
  }

  const answered = picked !== null;

  return (
    <div className="mx-auto max-w-md text-center">
      <h1 className="text-2xl font-bold">Who's that Pokémon?</h1>
      <p>
        Round {index + 1} of {rounds.length} · Score {score} · Streak {streak} ·
        Best streak {bestStreak}
      </p>

      <div className="my-4 rounded-xl bg-slate-100 p-4">
        <img
          key={round.answer.id}
          src={round.answer.image}
          alt={answered ? round.answer.name : "Mystery Pokémon silhouette"}
          className={`mx-auto h-56 w-56 object-contain ${answered ? "" : "brightness-0"}`}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        {round.choices.map((choice, i) => (
          <button
            key={choice.id}
            type="button"
            disabled={answered}
            onClick={() => choose(choice)}
            className="rounded border px-3 py-3 capitalize"
          >
            {i + 1}. {choice.name}
            {answered && choice.id === round.answer.id && " ✓ Correct"}
            {answered &&
              choice.id === picked &&
              choice.id !== round.answer.id &&
              " ✗ Wrong"}
          </button>
        ))}
      </div>

      <p role="status" className="mt-4">
        {answered &&
          (picked === round.answer.id
            ? "Correct!"
            : `Wrong. It was ${round.answer.name}.`)}
      </p>

      {answered && (
        <button
          ref={nextRef}
          type="button"
          onClick={next}
          className="mt-2 rounded border px-4 py-2"
        >
          {index === rounds.length - 1 ? "See results" : "Next"}
        </button>
      )}
    </div>
  );
}
