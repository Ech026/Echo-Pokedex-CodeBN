import { useParams } from "react-router";

export default function PokemonDetail() {
  const { id } = useParams();
  return <h1>Pokémon #{id}</h1>;
}
