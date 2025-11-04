import { useQuery } from "@tanstack/react-query";
import { Link, useParams, useLocation } from "react-router";
import { useState } from "react";
import { graphqlClient } from "~/lib/graphql-client";
import { gql } from "~/__generated__/gql";
import PokemonBanner from "~/components/pokemon-banner";
// import AddToPartyButton from "~/components/add-to-party-button";
import InPartyIndicatorButton from "~/components/party-indicator-button";
import { useGetParty } from "~/graphql/queries/get-party";
import { TRAINER_ID } from "~/components/party-sidebar";
// import { useAddPokemonToParty } from "~/graphql/mutations/add-pokemon-to-party";
import PokemonDetails from "~/components/pokemon-details/index";
import { House } from "lucide-react";
import { capitalizeFirstLetter } from "~/lib/string-parsing";

import type { Route } from "./+types/pokemon.$pokemonId";
import type {
  Game,
  GetSinglePokemonQueryVariables,
  Type,
} from "~/__generated__/gql/graphql";

const getSinglePokemonDocument = gql(`
  query GetSinglePokemon($id: Int!, $game: String!, $prevId: Int!, $nextId: Int!) {
    pokemon(id: $id) {
      id
      name
      image
      games {
        id
        name
      }
      nat_dex_num
      types {
        id
        name
      }
      ...PokemonBanner
      ...PokemonOverviewDetails
      ...PokemonOverviewStats
      ...PokemonTypeEffectiveness
      ...PokemonEvolution
      ...PokemonMoves
      dominant_color {
        light
        dark
        original
      }
    }
    prevPokemon: pokemon(id: $prevId) {
      id
      name
      image
      nat_dex_num
    }
    nextPokemon: pokemon(id: $nextId) {
      id
      name
      image
      nat_dex_num
    }
  }
`);

const useGetSinglePokemon = (
  queryVariables: GetSinglePokemonQueryVariables
) => {
  return useQuery({
    queryKey: ["pokemon", queryVariables],
    queryFn: async () =>
      graphqlClient.request(getSinglePokemonDocument, queryVariables),
  });
};

export function meta({ params }: Route.MetaArgs) {
  return [
    { title: `Pokémon #${params.pokemonId}` },
    {
      name: "description",
      content: `Details for Pokémon #${params.pokemonId}`,
    },
  ];
}

export default function PokemonDetailsRoute() {
  const { pokemonId } = useParams();
  const location = useLocation();
  const [selectedGame, setSelectedGame] = useState<string>("red");
  const currentId = Number(pokemonId);

  const { data, isLoading, error } = useGetSinglePokemon({
    id: currentId,
    game: selectedGame,
    prevId: currentId - 1,
    nextId: currentId + 1,
  });
  const { data: trainerData } = useGetParty({ id: TRAINER_ID });
  // const { mutate: addToParty } = useAddPokemonToParty(
  //   TRAINER_ID,
  //   trainerData?.trainer?.party?.length ?? 0
  // );

  if (error) {
    console.error("GraphQL Error:", error);
    return <div>Error! {error?.message}</div>;
  }

  const trainerParty = trainerData?.trainer?.party ?? [];
  const pokemon = data?.pokemon;

  const gradient1 = pokemon?.dominant_color?.light ?? "white";
  const gradient2 = pokemon?.dominant_color?.original ?? "gray";
  const gradient3 = pokemon?.dominant_color?.dark ?? "black";

  // get count of number of times this pokemon is in the party
  // based on if pokemon.id is in trainerParty (trainerParty can have duplicates)
  const partyCountArr =
    trainerParty.filter((partyMon) => partyMon?.id === (pokemon?.id ?? 0)) ??
    [];

  // Get search params and scroll position from location state if they were passed from home page
  const homeSearch = (location.state as any)?.homeSearch || "";
  const homeHash = (location.state as any)?.homeHash || "";
  const scrollToId = (location.state as any)?.scrollToId || "";
  
  // Construct home URL with search params and hash
  let homeUrl = "/";
  if (homeSearch && homeHash) {
    homeUrl = `/?${homeSearch}${homeHash}`;
  } else if (homeSearch) {
    homeUrl = `/?${homeSearch}`;
  } else if (homeHash) {
    homeUrl = `/${homeHash}`;
  }

  return (
    <div
      className="mx-auto relative w-full h-dvh overflow-hidden"
      style={{
        background: `linear-gradient(45deg, ${gradient1}, ${gradient2}, ${gradient3})`,
      }}
    >
      <div className="w-full h-full px-8">
        <div className="absolute z-10 top-[32px] left-[32px]">
          <Link
            to={homeUrl}
            state={{ scrollToId }}
            className="w-[45px] h-[45px] bg-white border-2 p-[3px] border-gray-500 rounded-full flex items-center justify-center hover:scale-110 transform transition-transform duration-200 hover:cursor-pointer"
          >
            <House className="w-full h-full text-gray-500" />
          </Link>
        </div>
        {/* {trainerParty.length < 6 ? (
          <div className="absolute z-10 top-[32px] left-[32px]">
            <AddToPartyButton
              pokemonName={pokemon?.name ?? ""}
              onClick={() => {
                addToParty({
                  trainerId: TRAINER_ID,
                  pokemonId: pokemon.id as number,
                });
              }}
              className="w-[50px] h-[50px] hover:scale-110 transform transition-transform duration-200"
            />
          </div>
        ) : null} */}
        <div
          className="absolute z-10 flex flex-col space-y-3"
          style={{
            top: "32px",
            right: "32px",
          }}
        >
          {partyCountArr.length
            ? partyCountArr.map((partyMon, i) => (
                <InPartyIndicatorButton
                  key={`party-${partyMon?.id}-${i}`}
                  id={`party-${partyMon?.id}-${i}`}
                  pokemonName={capitalizeFirstLetter(pokemon?.name ?? "")}
                  pokemonId={partyMon!.id as number}
                  className="w-[50px] h-[50px] relative hover:scale-110 transform transition-transform duration-200"
                />
              ))
            : null}
        </div>

        {isLoading ? (
          <div>Loading...</div>
        ) : data && data.pokemon ? (
          <div className="flex justify-between align-center gap-8">
            <div className="flex justify-center w-1/2">
              <PokemonBanner
                pokemon={pokemon}
                prevPokemon={data.prevPokemon}
                nextPokemon={data.nextPokemon}
              />
            </div>

            <div className="flex place-items-center w-1/2 h-[calc(100dvh-96px-32px)] mt-24">
              <PokemonDetails
                pokemon={pokemon}
                games={pokemon?.games ?? ([] as Game[])}
                selectedGame={selectedGame}
                onGameChange={setSelectedGame}
              />
            </div>
          </div>
        ) : (
          <div>No data</div>
        )}
      </div>
    </div>
  );
}
