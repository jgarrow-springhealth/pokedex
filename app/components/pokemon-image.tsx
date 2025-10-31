import { usePokemonImage } from "~/hooks/use-pokemon-image";
import Pokeball from "~/assets/pokeball-sm.svg";
import type { Pokemon } from "~/__generated__/gql/graphql";

type PokemonImageProps = Pick<Pokemon, "id" | "image"> & Partial<Pokemon>;

export default function PokemonImage({
  pokemon,
}: {
  pokemon: PokemonImageProps;
}) {
  const pokemonImage = usePokemonImage(pokemon.image, pokemon.id);
  
  return (
    <img
      src={pokemonImage.src}
      onError={pokemonImage.onError}
      alt={
        pokemon.id
          ? `Pokemon id ${pokemon.id}`
          : `No pokemon image found for id of ${pokemon.id}`
      }
      className="max-h-full bg-no-repeat bg-center bg-contain bg-[length:90%] drop-shadow-[0px_4px_2px_rgba(0,0,0,0.5)]"
      style={{ backgroundImage: `url(${Pokeball})` }}
    />
  );
}
