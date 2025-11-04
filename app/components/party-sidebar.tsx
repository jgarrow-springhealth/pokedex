import { useGetParty } from "~/graphql/queries/get-party";
import { Link } from "react-router";
import PokemonImage from "./pokemon-image";
import type { GetPartyQuery } from "~/__generated__/gql/graphql";

export const TRAINER_ID = 1;

export type PartyPokemon = NonNullable<
  NonNullable<NonNullable<GetPartyQuery["trainer"]>["party"]>[number]
>;

export default function PartySidebar() {
  const { data, isLoading, error } = useGetParty({ id: TRAINER_ID });

  if (error) return <div>Error! {error.message}</div>;

  const party = data?.trainer?.party ?? [];
  const filteredParty = party.filter(Boolean) as PartyPokemon[];

  return (
    <div className="w-[100px] h-full min-h-[100dvh] flex flex-col border-0 border-r-2 border-r-solid border-sky-50 bg-gradient-to-b from-sky-100 to-sky-50">
      <h2 className="text-2xl uppercase font-bold text-center my-8 leading-1">
        Party
      </h2>
      {isLoading ? (
        <p>Loading...</p>
      ) : filteredParty?.length ? (
        <ul className="flex flex-col space-y-4 items-center">
          {filteredParty.map((pokemon, index) => {
            return (
              <li key={`${pokemon?.id}-${index}`} className="w-[75px] h-[75px]">
                <Link to={`/pokemon/${pokemon?.id}`}>
                  <PokemonImage pokemon={pokemon} />
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <p>No Pokemon in party</p>
      )}

      <Link
        to="/trainer"
        className="w-[75px] h-[75px] rounded-full overflow-hidden self-center mt-auto mb-8 cursor-pointer"
      >
        <img
          src="https://static.wixstatic.com/media/2a44af_326b425cd93d436e885ba47fe78d1be5~mv2.jpg/v1/fill/w_558,h_485,al_c,lg_1,q_80,enc_auto/2a44af_326b425cd93d436e885ba47fe78d1be5~mv2.jpg"
          alt="Nessa"
          className="w-full h-full"
        />
      </Link>
    </div>
  );
}
