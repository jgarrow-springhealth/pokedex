import cn from "~/utils/cn";
import { gql } from "~/__generated__/gql";
import { getFragmentData } from "~/__generated__/gql/fragment-masking";
import { usePokemonImage } from "~/hooks/use-pokemon-image";
import type { FragmentType } from "~/__generated__/gql/fragment-masking";

export const PokemonBannerFragment = gql(`
  fragment PokemonBanner on Pokemon {
    id
    name
    image
    nat_dex_num
    types {
      id
      name
    }
  }
`);

export default function PokemonBanner(props: {
  pokemon: FragmentType<typeof PokemonBannerFragment> | undefined | null;
}) {
  const pokemon = getFragmentData(PokemonBannerFragment, props.pokemon);
  const pokemonImage = usePokemonImage(pokemon?.image, pokemon?.id);

  if (!pokemon) return null;

  return (
    <div className="h-dvh w-full flex flex-col items-center justify-center">
      <div className="w-full relative flex flex-col items-center gap-2">
        {pokemon.nat_dex_num ? (
          <div
            className="absolute text-gray-50/30"
            style={{
              fontSize: "40rem",
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              zIndex: 0,
            }}
          >
            {pokemon.nat_dex_num.toString().padStart(3, "0")}
          </div>
        ) : null}
        <div className="flex items-center justify-center w-full max-w-[500px] z-10">
          <img
            src={pokemonImage.src}
            onError={pokemonImage.onError}
            alt={pokemon.name ?? ""}
            className="w-full h-auto bg-no-repeat bg-center bg-contain bg-[length:90%] drop-shadow-[0px_4px_2px_rgba(0,0,0,0.5)]"
          />
        </div>

        <div className="flex flex-col items-center z-10">
          <h1 className="capitalize text-[4rem] text-contrast">
            {pokemon?.name}
          </h1>
          {pokemon?.types ? (
            <ul
              className={cn(
                "z-0 p-0 flex items-center w-[100px] m-0",
                pokemon.types.length > 1 ? "justify-between" : "justify-center"
              )}
            >
              {pokemon.types.map((type) => (
                <li key={type?.id} className="w-[40px] h-[40px] list-none">
                  <img
                    src={`https://raw.githubusercontent.com/jgarrow/pokedex/main/src/images/type-icons/${type?.name}_icon_SwSh.png`}
                    alt={`${pokemon?.name}-type-${type}`}
                    className="w-full"
                  />
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </div>
  );
}
