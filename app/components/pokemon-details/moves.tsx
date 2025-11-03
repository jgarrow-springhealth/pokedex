import { useState, useMemo } from "react";
import { getFragmentData, gql, type FragmentType } from "~/__generated__/gql";
import {
  capitalizeWords,
  replaceHyphensWithSpaces,
} from "~/lib/string-parsing";
import { cn } from "~/lib/utils";
import attackPhysical from "~/assets/attack-physical.svg";
import attackSpecial from "~/assets/attack-special.svg";
import attackStatus from "~/assets/attack-status.svg";

export const PokemonMovesFragment = gql(`
  fragment PokemonMoves on Pokemon {
    moves(game: $game) {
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

type SortColumn = "name" | "learn" | "category" | "type" | "power" | "accuracy";
type SortDirection = "asc" | "desc" | null;

type Game = {
  id: number;
  name?: string | null;
};

export default function PokemonMoves(props: {
  pokemon: FragmentType<typeof PokemonMovesFragment>;
  games: Game[];
  selectedGame: string;
  onGameChange: (game: string) => void;
}) {
  const pokemon = getFragmentData(PokemonMovesFragment, props.pokemon);
  const [sortColumn, setSortColumn] = useState<SortColumn | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);

  if (!pokemon) return null;

  const moves = pokemon.moves || [];

  const handleSort = (column: SortColumn) => {
    if (sortColumn === column) {
      // Cycle through: asc -> desc -> null
      if (sortDirection === "asc") {
        setSortDirection("desc");
      } else if (sortDirection === "desc") {
        setSortDirection(null);
        setSortColumn(null);
      }
    } else {
      setSortColumn(column);
      setSortDirection("asc");
    }
  };

  const sortedMoves = useMemo(() => {
    if (!sortColumn || !sortDirection) return moves;

    const sorted = [...moves].sort((a, b) => {
      let aValue: any;
      let bValue: any;

      switch (sortColumn) {
        case "name":
          aValue = a.name?.toLowerCase() || "";
          bValue = b.name?.toLowerCase() || "";
          break;
        case "learn":
          // Sort by level learned, then by method
          const aLearnMethod = a.learn_methods?.find(
            (m) => m.method === "level-up"
          );
          const bLearnMethod = b.learn_methods?.find(
            (m) => m.method === "level-up"
          );
          aValue = aLearnMethod?.level_learned_at ?? 9999;
          bValue = bLearnMethod?.level_learned_at ?? 9999;
          break;
        case "category":
          aValue = a.damage_class?.toLowerCase() || "";
          bValue = b.damage_class?.toLowerCase() || "";
          break;
        case "type":
          aValue = a.type?.name?.toLowerCase() || "";
          bValue = b.type?.name?.toLowerCase() || "";
          break;
        case "power":
          aValue = a.power ?? -1;
          bValue = b.power ?? -1;
          break;
        case "accuracy":
          aValue = a.accuracy ?? -1;
          bValue = b.accuracy ?? -1;
          break;
        default:
          return 0;
      }

      if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
      if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });

    return sorted;
  }, [moves, sortColumn, sortDirection]);

  if (moves.length === 0) {
    return (
      <section>
        <h2 className="text-xl font-bold mb-4">Moves</h2>
        <p className="text-gray-600">No moves available</p>
      </section>
    );
  }

  const SortIcon = ({ column }: { column: SortColumn }) => {
    if (sortColumn !== column) {
      return (
        <span className="ml-1 text-gray-400">
          <svg
            className="inline w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
            />
          </svg>
        </span>
      );
    }
    if (sortDirection === "asc") {
      return (
        <span className="ml-1 text-blue-600">
          <svg
            className="inline w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 15l7-7 7 7"
            />
          </svg>
        </span>
      );
    }
    return (
      <span className="ml-1 text-blue-600">
        <svg
          className="inline w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </span>
    );
  };

  return (
    <section>
      <h2 className="text-xl font-bold mb-4">Moves</h2>
      
      {props.games.length > 0 && (
        <div className="mb-4 flex items-center gap-4">
          <label htmlFor="game-selector" className="text-sm font-medium text-gray-600">
            Game Version:
          </label>
          <select
            id="game-selector"
            value={props.selectedGame}
            onChange={(e) => props.onGameChange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md text-sm bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {props.games.map((game) => (
              <option key={game.id} value={game.name ?? ""}>
                {capitalizeWords(replaceHyphensWithSpaces(game.name ?? ""))}
              </option>
            ))}
          </select>
        </div>
      )}
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 select-none"
                onClick={() => handleSort("name")}
              >
                Name
                <SortIcon column="name" />
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 select-none"
                onClick={() => handleSort("learn")}
              >
                Learn
                <SortIcon column="learn" />
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 select-none"
                onClick={() => handleSort("category")}
              >
                Category
                <SortIcon column="category" />
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 select-none"
                onClick={() => handleSort("type")}
              >
                Type
                <SortIcon column="type" />
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 select-none"
                onClick={() => handleSort("power")}
              >
                Power
                <SortIcon column="power" />
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 select-none"
                onClick={() => handleSort("accuracy")}
              >
                Accuracy
                <SortIcon column="accuracy" />
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sortedMoves.map((move) => {
              const learnMethod = getLearnMethodDisplay(move.learn_methods);

              return (
                <tr key={move.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {capitalizeWords(replaceHyphensWithSpaces(move.name ?? ""))}
                  </td>
                  <td
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 [text-align:var(--text-align)]"
                    style={{ "--text-align": learnMethod === "--" ? "center" : "left" } as React.CSSProperties}
                  >
                    {/* TODO: make this a link if it's a machine move */}
                    {learnMethod}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {move.damage_class ? (
                      <img
                        src={
                          move.damage_class === "physical"
                            ? attackPhysical
                            : move.damage_class === "special"
                              ? attackSpecial
                              : attackStatus
                        }
                        alt={capitalizeWords(
                          replaceHyphensWithSpaces(move.damage_class)
                        )}
                        className="w-6 h-6 mx-auto"
                      />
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
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 text-center">
                    {move.power ?? "--"}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 text-center">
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
