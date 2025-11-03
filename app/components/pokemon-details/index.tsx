import { gql } from "~/__generated__/gql";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import type { GetSinglePokemonQuery } from "~/__generated__/gql/graphql";
import PokemonOverviewDetails from "./overview";
import PokemonStats from "./stats";
import { useSearchParams } from "react-router";
import PokemonTypeEffectiveness from "./type-effectiveness";
import PokemonEvolution from "./evolution";
import PokemonMoves from "./moves";

type Game = {
  id: number;
  name?: string | null;
};

export default function PokemonDetails({ 
  pokemon, 
  games,
  selectedGame,
  onGameChange,
}: {
  pokemon: any;
  games: Game[];
  selectedGame: string;
  onGameChange: (game: string) => void;
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || "overview";

  const handleTabChange = (value: string) => {
    setSearchParams((prev) => {
      const newParams = new URLSearchParams(prev);
      newParams.set("tab", value);
      return newParams;
    });
  };

  return (
    <div className="relative overflow-y-scroll w-full h-full max-h-full mx-auto bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-xl shadow-2xl p-6">
      <Tabs
        value={activeTab}
        onValueChange={handleTabChange}
        className="w-full"
      >
        <TabsList className="sticky top-0 w-full grid grid-cols-4 mb-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="stats">Stats</TabsTrigger>
          <TabsTrigger value="evolution">Evolution</TabsTrigger>
          <TabsTrigger value="moves">Moves</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <PokemonOverviewDetails pokemon={pokemon} />
        </TabsContent>

        {/* Stats Tab */}
        <TabsContent value="stats" className="space-y-3">
          <PokemonStats pokemon={pokemon} />
          <PokemonTypeEffectiveness pokemon={pokemon} />
        </TabsContent>

        {/* Abilities Tab */}
        <TabsContent value="abilities" className="space-y-4">
          {pokemon.abilities && pokemon.abilities.length > 0 ? (
            <div className="grid gap-4">
              {pokemon.abilities.map((ability: any) => (
                <div
                  key={ability?.id}
                  className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
                >
                  <h4 className="text-lg font-semibold capitalize mb-2 text-gray-900 dark:text-gray-100">
                    {ability?.name}
                  </h4>
                  {ability?.description && (
                    <p className="text-gray-700 dark:text-gray-300">
                      {ability.description}
                    </p>
                  )}
                  {ability?.effect && (
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 italic">
                      {ability.effect}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600 dark:text-gray-400">
              No abilities available
            </p>
          )}
        </TabsContent>

        {/* Evolution Tab */}
        <TabsContent value="evolution" className="space-y-6">
          <PokemonEvolution pokemon={pokemon} />
        </TabsContent>

        {/* Moves Tab */}
        <TabsContent value="moves" className="space-y-4">
          <PokemonMoves 
            pokemon={pokemon}
            games={games}
            selectedGame={selectedGame}
            onGameChange={onGameChange}
          />
        </TabsContent>

        {/* Pokédex Tab */}
        <TabsContent value="pokedex" className="space-y-4">
          {pokemon.pokedex_entries && pokemon.pokedex_entries.length > 0 ? (
            <div className="space-y-4">
              {pokemon.pokedex_entries.map((entry: any, index: number) => (
                <div
                  key={index}
                  className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
                >
                  {entry?.game && (
                    <h4 className="text-sm font-semibold uppercase mb-2 text-blue-600 dark:text-blue-400">
                      {entry.game.name}
                    </h4>
                  )}
                  {entry?.entry && (
                    <p className="text-gray-700 dark:text-gray-300">
                      {entry.entry}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600 dark:text-gray-400">
              No Pokédex entries available
            </p>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Helper Components
function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{label}</p>
      <p className="text-lg font-semibold text-gray-900 dark:text-gray-100 capitalize">
        {value}
      </p>
    </div>
  );
}

function StatBar({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  const maxStat = 255; // Max possible base stat
  const percentage = (value / maxStat) * 100;

  return (
    <div className="flex items-center gap-4">
      <span className="text-sm font-medium w-24 text-gray-900 dark:text-gray-100">
        {label}
      </span>
      <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-6 relative overflow-hidden">
        <div
          className={`${color} h-full rounded-full transition-all duration-500 flex items-center justify-end pr-2`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        >
          <span className="text-xs font-bold text-white">{value}</span>
        </div>
      </div>
      <span className="text-sm font-bold w-12 text-right text-gray-900 dark:text-gray-100">
        {value}
      </span>
    </div>
  );
}

function EvolutionCriteriaDisplay({ criteria }: { criteria: any }) {
  if (!criteria) return null;

  // Handle different types of evolution criteria
  if (criteria.__typename === "Item") {
    return (
      <p className="text-sm text-gray-700 dark:text-gray-300">
        <span className="font-medium">Item:</span> {criteria.name}{" "}
        {criteria.effect && `- ${criteria.effect}`}
      </p>
    );
  }

  if (criteria.__typename === "Move") {
    return (
      <p className="text-sm text-gray-700 dark:text-gray-300">
        <span className="font-medium">Move:</span> {criteria.name}
      </p>
    );
  }

  if (criteria.__typename === "Type") {
    return (
      <p className="text-sm text-gray-700 dark:text-gray-300">
        <span className="font-medium">Type:</span> {criteria.name}
      </p>
    );
  }

  if (criteria.__typename === "Location") {
    return (
      <p className="text-sm text-gray-700 dark:text-gray-300">
        <span className="font-medium">Location:</span> {criteria.name}
      </p>
    );
  }

  if (criteria.__typename === "Gender") {
    return (
      <p className="text-sm text-gray-700 dark:text-gray-300">
        <span className="font-medium">Gender:</span> {criteria.name}
      </p>
    );
  }

  if (criteria.__typename === "OtherEvolutionCriteria") {
    return (
      <p className="text-sm text-gray-700 dark:text-gray-300">
        <span className="font-medium">Requirement:</span> {criteria.name}
      </p>
    );
  }

  return (
    <p className="text-sm text-gray-700 dark:text-gray-300">
      {JSON.stringify(criteria)}
    </p>
  );
}
