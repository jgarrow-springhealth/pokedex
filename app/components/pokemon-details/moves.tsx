import { getFragmentData, gql, type FragmentType } from "~/__generated__/gql";
import {
  capitalizeWords,
  replaceHyphensWithSpaces,
} from "~/lib/string-parsing";
import { cn } from "~/lib/utils";

export const PokemonMovesFragment = gql(`
  fragment PokemonMoves on Pokemon {
    moves(game: "red") {
      id
      name
      accuracy
      power
      pp
      damage_class
      effect
      damage_class
      description
      type {
        id
        name
      }
      learn_methods {
        method
        level_learned_at
        machine {
          machine_number
          item {
            name
          }
        }
      }
    }
  }
`);

export default function PokemonMoves(props: {
  pokemon: FragmentType<typeof PokemonMovesFragment>;
}) {
  const pokemon = getFragmentData(PokemonMovesFragment, props.pokemon);

  if (!pokemon) return null;

  const moves = pokemon.moves || [];

  if (moves.length === 0) {
    return (
      <section>
        <h2 className="text-xl font-bold mb-4">Moves</h2>
        <p className="text-gray-600">No moves available</p>
      </section>
    );
  }

  return (
    <section>
      <h2 className="text-xl font-bold mb-4">Moves</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Name
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Learn
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Category
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Type
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Power
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Accuracy
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {moves.map((move) => {
              const learnMethod = getLearnMethodDisplay(move.learn_methods);

              return (
                <tr key={move.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {capitalizeWords(replaceHyphensWithSpaces(move.name ?? ""))}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {/* TODO: make this a link if it's a machine move */}
                    {learnMethod}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {move.damage_class ? (
                      <span className="capitalize">
                        {capitalizeWords(
                          replaceHyphensWithSpaces(move.damage_class)
                        )}
                      </span>
                    ) : (
                      "--"
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {move.type?.name ? (
                      <span
                        className={cn(
                          "w-full inline-flex justify-center items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize",
                          getTypeColor(move.type.name)
                        )}
                      >
                        {capitalizeWords(move.type.name)}
                      </span>
                    ) : (
                      "--"
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {move.power ?? "--"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {move.accuracy ? `${move.accuracy}%` : "--"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function getLearnMethodDisplay(
  learnMethods: Array<{
    method?: string | null;
    level_learned_at?: number | null;
    machine?: {
      machine_number?: number | null;
      item?: {
        name?: string | null;
      } | null;
    } | null;
  }>
): string {
  if (!learnMethods || learnMethods.length === 0) return "--";

  // Prioritize level-up method
  const levelMethod = learnMethods.find((m) => m.method === "level-up");

  if (levelMethod && levelMethod.level_learned_at) {
    if (levelMethod.level_learned_at < 2) {
      return "--";
    }

    return `Lv. ${levelMethod.level_learned_at}`;
  }

  // Otherwise, show the first method
  const firstMethod = learnMethods[0];

  if (firstMethod?.method === "machine") {
    return `${firstMethod.machine?.item?.name || "Machine"}`;
  }

  if (firstMethod?.method) {
    return capitalizeWords(replaceHyphensWithSpaces(firstMethod.method));
  }

  return "--";
}

function getTypeColor(typeName: string): string {
  const typeColors: Record<string, string> = {
    normal: "bg-gray-400 text-white",
    fire: "bg-orange-500 text-white",
    water: "bg-blue-500 text-white",
    electric: "bg-yellow-400 text-gray-800",
    grass: "bg-green-500 text-white",
    ice: "bg-blue-200 text-gray-800",
    fighting: "bg-red-700 text-white",
    poison: "bg-purple-500 text-white",
    ground: "bg-yellow-600 text-white",
    flying: "bg-indigo-400 text-white",
    psychic: "bg-pink-500 text-white",
    bug: "bg-lime-500 text-white",
    rock: "bg-yellow-800 text-white",
    ghost: "bg-purple-700 text-white",
    dragon: "bg-indigo-700 text-white",
    dark: "bg-gray-800 text-white",
    steel: "bg-gray-500 text-white",
    fairy: "bg-pink-300 text-gray-800",
  };

  return typeColors[typeName.toLowerCase()] || "bg-gray-300 text-gray-800";
}
