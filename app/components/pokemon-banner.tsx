import cn from "~/utils/cn";
import { gql } from "~/__generated__/gql";
import { usePokemonImage } from "~/hooks/use-pokemon-image";
import { Link, useLocation } from "react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatPokemonName } from "~/lib/string-parsing";
import { useQuery } from "@tanstack/react-query";
import { graphqlClient } from "~/lib/graphql-client";

export const getPokemonBannerData = gql(`
  query GetPokemonBannerData($id: Int!) {
    pokemon(id: $id) {
      id
      name
      image
      nat_dex_num
      types {
        id
        name
      }
    }
  }
`);

type NavPokemon =
  | {
      id: number;
      name?: string | null | undefined;
      image?: string | null | undefined;
      nat_dex_num?: number | null | undefined;
    }
  | null
  | undefined;

export default function PokemonBanner(props: {
  pokemonId: number;
  prevPokemon?: NavPokemon;
  nextPokemon?: NavPokemon;
}) {
  const location = useLocation();

  const { data } = useQuery({
    queryKey: ["pokemon-banner", props.pokemonId],
    queryFn: () =>
      graphqlClient.request(getPokemonBannerData, { id: props.pokemonId }),
  });
  const pokemon = data?.pokemon;

  const pokemonImage = usePokemonImage(pokemon?.image, pokemon?.id);
  const prevPokemonImage = usePokemonImage(
    props.prevPokemon?.image,
    props.prevPokemon?.id
  );
  const nextPokemonImage = usePokemonImage(
    props.nextPokemon?.image,
    props.nextPokemon?.id
  );

  if (!pokemon) return null;

  // Get saved search params and scroll position from location state (passed from previous page)
  const homeSearch = (location.state as any)?.homeSearch || "";
  const homeHash = (location.state as any)?.homeHash || "";
  const scrollToId = (location.state as any)?.scrollToId || "";

  // Extract scroll ID from hash if available
  const hashScrollToId = homeHash ? homeHash.slice(1) : ""; // Remove the # prefix
  const effectiveScrollToId = scrollToId || hashScrollToId || "";

  const pokemonName = formatPokemonName(pokemon?.name ?? "");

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
            alt={pokemonName ?? ""}
            className="w-full h-auto bg-no-repeat bg-center bg-size-[90%] drop-shadow-[0px_4px_2px_rgba(0,0,0,0.5)]"
          />
        </div>

        <div className="flex flex-col items-center z-10">
          <h1 className="capitalize text-[4rem] text-contrast">
            {pokemonName}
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
        {/* Navigation Links */}
        <div
          className="relative flex items-center w-full mt-6"
          style={{
            justifyContent: props.prevPokemon ? "space-between" : "flex-end",
          }}
        >
          {props.prevPokemon ? (
            <Link
              to={`/pokemon/${props.prevPokemon.id}`}
              state={{ homeSearch, homeHash, scrollToId: effectiveScrollToId }}
              className="flex items-center gap-2 hover:scale-105 transition-transform duration-200"
            >
              <ChevronLeft className="w-6 h-6 text-contrast/60" />
              <div className="flex flex-col items-center gap-1">
                <div className="w-[60px] h-[60px]">
                  <img
                    src={prevPokemonImage.src}
                    onError={prevPokemonImage.onError}
                    alt={formatPokemonName(props.prevPokemon.name ?? "") ?? ""}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="text-center">
                  <div className="text-xs text-contrast/60">
                    #
                    {props.prevPokemon.nat_dex_num?.toString().padStart(3, "0")}
                  </div>
                  <div className="capitalize text-sm font-medium text-contrast/80">
                    {formatPokemonName(props.prevPokemon.name ?? "")}
                  </div>
                </div>
              </div>
            </Link>
          ) : null}

          {props.nextPokemon ? (
            <Link
              to={`/pokemon/${props.nextPokemon.id}`}
              state={{ homeSearch, homeHash, scrollToId: effectiveScrollToId }}
              className="flex items-center gap-2 hover:scale-105 transition-transform duration-200"
            >
              <div className="flex flex-col items-center gap-1">
                <div className="w-[60px] h-[60px]">
                  <img
                    src={nextPokemonImage.src}
                    onError={nextPokemonImage.onError}
                    alt={formatPokemonName(props.nextPokemon.name ?? "") ?? ""}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="text-center">
                  <div className="text-xs text-contrast/60">
                    #
                    {props.nextPokemon.nat_dex_num?.toString().padStart(3, "0")}
                  </div>
                  <div className="capitalize text-sm font-medium text-contrast/80">
                    {formatPokemonName(props.nextPokemon.name ?? "")}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-6 h-6 text-contrast/60" />
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
