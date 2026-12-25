import { useParams } from "react-router";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function PokemonDetail() {
  const { id } = useParams();

  useDocumentTitle(`Pokemon #${id}`);

  return <h1>Pokémon #{id}</h1>;
}
