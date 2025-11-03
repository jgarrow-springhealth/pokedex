import { Venus, Mars } from "lucide-react";
import { useState } from "react";
import { getFragmentData, gql, type FragmentType } from "~/__generated__/gql";
import {
  capitalizeWords,
  replaceHyphensWithSpaces,
} from "~/lib/string-parsing";
import { cn, kgToPounds, metersToFeet } from "~/lib/utils";

export const PokemonOverviewDetailsFragment = gql(`
  fragment PokemonOverviewDetails on Pokemon {
    height
    weight
    genus
    abilities {
      id
      name
      is_hidden
    }
    egg_groups {
      id
      name
    }
    gender_rate
    capture_rate
    growth_rate
    base_experience
    base_happiness
    pokedex_entries {
      description
      game {
        id
        name
      }
    }
  }
`);

export default function PokemonOverviewDetails(props: {
  pokemon: FragmentType<typeof PokemonOverviewDetailsFragment>;
}) {
  const pokemon = getFragmentData(
    PokemonOverviewDetailsFragment,
    props.pokemon
  );

  if (!pokemon) return null;

  const [selectedGameId, setSelectedGameId] = useState<number>(
    pokemon.pokedex_entries[0]?.game.id ?? 0
  );

  const genderRate = getGenderRate(pokemon.gender_rate);

  const selectedEntry = pokemon.pokedex_entries.find(
    (entry) => entry.game.id === selectedGameId
  );

  return (
    <>
      <section>
        <h2 className="text-xl font-bold mb-4">Pokédex Entry</h2>
        {pokemon.pokedex_entries.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-4 mb-3">
              <label
                htmlFor="game-selector"
                className="text-sm font-medium text-gray-600"
              >
                Game Version:
              </label>
              <select
                id="game-selector"
                value={selectedGameId}
                onChange={(e) => setSelectedGameId(Number(e.target.value))}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {pokemon.pokedex_entries.map((entry) => (
                  <option key={entry.game.id} value={entry.game.id}>
                    {capitalizeWords(
                      replaceHyphensWithSpaces(entry.game.name ?? "")
                    )}
                  </option>
                ))}
              </select>
            </div>
            {selectedEntry && (
              <p className="text-md text-center leading-relaxed">
                {selectedEntry.description}
              </p>
            )}
          </div>
        )}
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold mb-4">Pokémon Data</h2>
        <div className="grid gap-4">
          <Row>
            <RowTitle>Species</RowTitle>
            <RowContent>{pokemon.genus}</RowContent>
          </Row>

          <Row>
            <RowTitle>Abilities</RowTitle>
            <RowContent className="flex flex-col gap-4">
              {pokemon.abilities.map((ability) => (
                // TODO: make these links to the ability details page
                <div key={ability.id} className="text-md">
                  {ability.name}
                  {ability.is_hidden ? " (hidden)" : ""}
                </div>
              ))}
            </RowContent>
          </Row>

          <Row>
            <RowTitle>Height</RowTitle>
            <RowContent>
              {pokemon.height ?? 0}m ({metersToFeet(pokemon.height ?? 0)})
            </RowContent>
          </Row>

          <Row>
            <RowTitle>Weight</RowTitle>
            <RowContent>
              {pokemon.weight ?? 0}kg ({kgToPounds(pokemon.weight ?? 0)}
              lbs)
            </RowContent>
          </Row>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold mb-4">Breeding</h2>

        <div className="grid gap-4">
          <Row>
            <RowTitle>Egg Groups</RowTitle>
            <RowContent className="flex flex-col gap-4">
              {pokemon.egg_groups.map((eggGroup) => (
                // TODO: make these links to the egg group details page
                <div key={`${eggGroup.id}-egg-group`} className="text-md">
                  {eggGroup.name}
                </div>
              ))}
            </RowContent>
          </Row>

          <Row>
            <RowTitle>Gender Rate</RowTitle>
            <RowContent className="flex items-center">
              {typeof genderRate === "string" ? (
                genderRate
              ) : (
                <>
                  {genderRate.male}%{" "}
                  <Mars className="ml-0.5 w-[16px] h-[16px]" />,{" "}
                  {genderRate.female}%{" "}
                  <Venus className="ml-0.5 w-[16px] h-[16px]" />
                </>
              )}
            </RowContent>
          </Row>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold mb-4">Training</h2>

        <div className="grid gap-4">
          <Row>
            <RowTitle>Catch Rate</RowTitle>
            <RowContent>{pokemon.capture_rate ?? "--"}</RowContent>
          </Row>

          <Row>
            <RowTitle>Base Exp.</RowTitle>
            <RowContent>{pokemon.base_experience ?? "--"}</RowContent>
          </Row>

          <Row>
            <RowTitle>Growth Rate</RowTitle>
            <RowContent>
              {capitalizeWords(
                replaceHyphensWithSpaces(pokemon.growth_rate ?? "")
              )}
            </RowContent>
          </Row>

          <Row className="border-b-0 pb-2">
            <RowTitle>Base Happiness</RowTitle>
            <RowContent>{pokemon.base_happiness ?? "--"}</RowContent>
          </Row>
        </div>
      </section>
    </>
  );
}

export function Row(props: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={cn(
        "grid gap-4 grid-cols-[125px_1fr] border-b border-gray-200 pb-4",
        props?.className ?? ""
      )}
    >
      {props.children}
    </div>
  );
}

export function RowTitle(props: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      {...props}
      className={cn(
        "text-md text-gray-500 text-start justify-self-start",
        props?.className ?? ""
      )}
    >
      {props.children}
    </h3>
  );
}

export function RowContent(props: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={cn(
        "text-md text-start justify-self-start",
        props?.className ?? ""
      )}
    >
      {props.children}
    </div>
  );
}

function getGenderRate(genderRate: number | null | undefined) {
  if (genderRate === -1) return "Genderless";
  if (genderRate === null || genderRate === undefined) return "N/A";

  const maleGenderRate = 100 - genderRate;
  const femaleGenderRate = genderRate;

  return {
    male: maleGenderRate,
    female: femaleGenderRate,
  };
}
