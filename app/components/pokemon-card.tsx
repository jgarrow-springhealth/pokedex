import { Link, useLocation } from "react-router";
import type { Pokemon } from "~/__generated__/gql/graphql";
import { useAddPokemonToParty } from "~/graphql/mutations/add-pokemon-to-party";
import cn from "~/utils/cn";
import { TRAINER_ID, type PartyPokemon } from "./party-sidebar";
import AddToPartyButton from "./add-to-party-button";
import InPartyIndicatorButton from "./party-indicator-button";
import { usePokemonImage } from "~/hooks/use-pokemon-image";
import { capitalizeFirstLetter, formatPokemonName } from "~/lib/string-parsing";

type PokemonCardPokemon = Pick<
  Pokemon,
  "id" | "name" | "dominant_color" | "types" | "image"
> &
  Partial<Pokemon>;

export default function PokemonCard({
  pokemon,
  trainerParty,
  className,
  shouldShowPartyIndicatorButton = true,
}: {
  pokemon: PokemonCardPokemon;
  trainerParty: PartyPokemon[];
  className?: string;
  shouldShowPartyIndicatorButton?: boolean;
}) {
  if (!pokemon) return null;

  const location = useLocation();
  const { mutate: addToParty } = useAddPokemonToParty(
    TRAINER_ID,
    trainerParty.length
  );
  const pokemonImage = usePokemonImage(pokemon?.image, pokemon?.id);
  const pokemonName = formatPokemonName(pokemon?.name ?? "");
  
  // Get current search params and pokemon name (as hash) to restore scroll position
  const homeSearch = location.search;
  const homeHash = `#${pokemonName}`;
  const scrollToId = pokemonName;

  const gradient1 = pokemon?.dominant_color?.light ?? "white";
  const gradient2 = pokemon?.dominant_color?.original ?? "gray";
  const gradient3 = pokemon?.dominant_color?.dark ?? "black";

  // get count of number of times this pokemon is in the party
  // based on if pokemon.id is in trainerParty (trainerParty can have duplicates)
  const partyCountArr = trainerParty.filter(
    (partyMon) => partyMon?.id === pokemon.id
  );

  return (
    <div className="relative group" id={scrollToId}>
      {trainerParty.length < 6 ? (
        <div className="absolute z-10 top-[6px] left-[6px] opacity-0 group-hover:opacity-100 transition-opacity">
          <AddToPartyButton
            pokemonName={pokemon?.name ?? ""}
            onClick={() => {
              addToParty({
                trainerId: TRAINER_ID,
                pokemonId: pokemon.id as number,
              });
            }}
          />
        </div>
      ) : null}

      <div
        className="absolute z-10 flex flex-col space-y-2"
        style={{
          top: "6px",
          right: "6px",
        }}
      >
        {shouldShowPartyIndicatorButton && partyCountArr.length
          ? partyCountArr.map((partyMon, i) => (
              <InPartyIndicatorButton
                key={`party-${partyMon?.id}-${i}`}
                pokemonName={capitalizeFirstLetter(pokemon?.name ?? "")}
                pokemonId={partyMon!.id as number}
              />
            ))
          : null}
      </div>
      <div
        className={cn(
          "relative rounded-xl p-4 shadow-lg text-center h-full flex flex-col items-center overflow-hidden",
          className
        )}
        style={{
          background: `linear-gradient(45deg, ${gradient1}, ${gradient2}, ${gradient3})`,
        }}
      >
        {pokemon.nat_dex_num ? (
          <div
            className="absolute bottom-[-2rem] left-0 text-[4rem] text-gray-50/30"
            style={{
              fontSize: "11rem",
              lineHeight: "1",
              height: "fit-content",
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 0,
            }}
          >
            {pokemon.nat_dex_num.toString().padStart(3, "0")}
          </div>
        ) : null}

        <Link 
          to={`/pokemon/${pokemon.id}`} 
          state={{ homeSearch, homeHash, scrollToId }}
          className="cursor-pointer"
        >
          <div className="flex items-center justify-center h-32 z-0">
            <img
              src={pokemonImage.src}
              onError={pokemonImage.onError}
              alt={pokemonName ?? ""}
              className="max-h-full bg-no-repeat bg-center bg-contain bg-[length:90%] drop-shadow-[0px_4px_2px_rgba(0,0,0,0.5)]"
            />
          </div>
            <h2 className="capitalize text-xl mt-2 text-contrast z-0">
              {pokemonName}
            </h2>
        </Link>

        {pokemon?.types ? (
          <ul
            className={cn(
              "z-0 p-0 flex items-center w-[80px] m-0 mt-1",
              pokemon.types.length > 1 ? "justify-between" : "justify-center"
            )}
          >
            {pokemon.types.map((type) => (
              <li key={type?.id} className="w-[30px] h-[30px] list-none">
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
  );
}
