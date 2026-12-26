# Pokédex Field Guide

A React app for browsing Pokémon, building a team of six, comparing stats and playing a silhouette quiz.

**Live demo:** [your Vercel URL]

## Run locally

```bash
npm install
npm run dev
```

## Routes

| Route            | Page           |
| ---------------- | -------------- |
| `/#/`            | Field guide    |
| `/#/pokemon/:id` | Pokémon detail |
| `/#/team`        | Team builder   |
| `/#/compare`     | Compare        |
| `/#/quiz`        | Quiz           |

## Built with

React, Vite, React Router, Tailwind CSS

## Data

Live data comes from [PokéAPI](https://pokeapi.co/). If it fails, a 25-Pokémon sample is used. I generated the sample with `scripts/make-sample.js`.

## Credits

Data and artwork from PokéAPI. Pokémon is a trademark of Nintendo, Creatures and GAME FREAK.
