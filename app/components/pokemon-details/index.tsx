import { gql } from "~/__generated__/gql";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import type { GetSinglePokemonQuery } from "~/__generated__/gql/graphql";
import PokemonOverviewDetails from "./overview";

export default function PokemonDetails({ pokemon }) {
  return (
    <div className="max-w-4xl mx-auto mt-8 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-xl shadow-2xl p-6">
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="w-full grid grid-cols-5 mb-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="stats">Stats</TabsTrigger>
          <TabsTrigger value="evolution">Evolution</TabsTrigger>
          <TabsTrigger value="moves">Moves</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <PokemonOverviewDetails pokemon={pokemon} />
          {/* <div className="grid grid-cols-2 gap-4">
            <InfoCard
              label="Height"
              value={`${pokemon.height ? pokemon.height / 10 : "N/A"} m`}
            />
            <InfoCard
              label="Weight"
              value={`${pokemon.weight ? pokemon.weight / 10 : "N/A"} kg`}
            />
            <InfoCard label="Genus" value={pokemon.genus || "N/A"} />
            <InfoCard label="Generation" value={pokemon.generation || "N/A"} />
            <InfoCard
              label="Base Experience"
              value={pokemon.base_experience?.toString() || "N/A"}
            />
            <InfoCard
              label="Base Happiness"
              value={pokemon.base_happiness?.toString() || "N/A"}
            />
            <InfoCard
              label="Capture Rate"
              value={pokemon.capture_rate?.toString() || "N/A"}
            />
            <InfoCard
              label="Growth Rate"
              value={pokemon.growth_rate || "N/A"}
            />
            <InfoCard
              label="Gender Rate"
              value={
                pokemon.gender_rate === -1
                  ? "Genderless"
                  : pokemon.gender_rate
                    ? `${((pokemon.gender_rate * 100) / 8).toFixed(1)}% Female`
                    : "N/A"
              }
            />
            <InfoCard
              label="Hatch Counter"
              value={pokemon.hatch_counter?.toString() || "N/A"}
            />
          </div> */}

          {/* Egg Groups */}
          {/* {pokemon.egg_groups && pokemon.egg_groups.length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-gray-100">
                Egg Groups
              </h3>
              <div className="flex flex-wrap gap-2">
                {pokemon.egg_groups.map((group) => (
                  <span
                    key={group?.id}
                    className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-sm font-medium capitalize"
                  >
                    {group?.name}
                  </span>
                ))}
              </div>
            </div>
          )} */}
        </TabsContent>

        {/* Stats Tab */}
        <TabsContent value="stats" className="space-y-3">
          {pokemon.base_stats ? (
            <>
              <StatBar
                label="HP"
                value={pokemon.base_stats.hp || 0}
                color="bg-red-500"
              />
              <StatBar
                label="Attack"
                value={pokemon.base_stats.attack || 0}
                color="bg-orange-500"
              />
              <StatBar
                label="Defense"
                value={pokemon.base_stats.defense || 0}
                color="bg-yellow-500"
              />
              <StatBar
                label="Sp. Attack"
                value={pokemon.base_stats.special_attack || 0}
                color="bg-blue-500"
              />
              <StatBar
                label="Sp. Defense"
                value={pokemon.base_stats.special_defense || 0}
                color="bg-green-500"
              />
              <StatBar
                label="Speed"
                value={pokemon.base_stats.speed || 0}
                color="bg-pink-500"
              />
              <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
                    Total
                  </span>
                  <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {(pokemon.base_stats.hp || 0) +
                      (pokemon.base_stats.attack || 0) +
                      (pokemon.base_stats.defense || 0) +
                      (pokemon.base_stats.special_attack || 0) +
                      (pokemon.base_stats.special_defense || 0) +
                      (pokemon.base_stats.speed || 0)}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <p className="text-gray-600 dark:text-gray-400">
              No stats available
            </p>
          )}
        </TabsContent>

        {/* Abilities Tab */}
        <TabsContent value="abilities" className="space-y-4">
          {pokemon.abilities && pokemon.abilities.length > 0 ? (
            <div className="grid gap-4">
              {pokemon.abilities.map((ability) => (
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
          {/* Evolves From */}
          {pokemon.evolves_from && (
            <div>
              <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-gray-100">
                Evolves From
              </h3>
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                <p className="text-lg capitalize font-medium text-gray-900 dark:text-gray-100">
                  {pokemon.evolves_from.name}
                </p>
              </div>
            </div>
          )}

          {/* Evolution Criteria */}
          {pokemon.evolution_criteria &&
            pokemon.evolution_criteria.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-gray-100">
                  Evolution Requirements
                </h3>
                <div className="space-y-2">
                  {pokemon.evolution_trigger && (
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        Trigger:{" "}
                        <span className="capitalize">
                          {pokemon.evolution_trigger}
                        </span>
                      </span>
                    </div>
                  )}
                  {pokemon.evolution_criteria.map((criteria, index) => (
                    <div
                      key={index}
                      className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
                    >
                      <EvolutionCriteriaDisplay criteria={criteria} />
                    </div>
                  ))}
                </div>
              </div>
            )}

          {/* Evolves To */}
          {pokemon.evolves_to && pokemon.evolves_to.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-gray-100">
                Evolves To
              </h3>
              <div className="grid gap-3">
                {pokemon.evolves_to.map((evolution) => (
                  <div
                    key={evolution?.id}
                    className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
                  >
                    <p className="text-lg capitalize font-medium text-gray-900 dark:text-gray-100">
                      {evolution?.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Evolution Chain Start */}
          {pokemon.evolution_chain_start &&
            pokemon.evolution_chain_start.id !== pokemon.id && (
              <div>
                <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-gray-100">
                  Evolution Chain Start
                </h3>
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                  <p className="text-lg capitalize font-medium text-gray-900 dark:text-gray-100">
                    {pokemon.evolution_chain_start.name}
                  </p>
                </div>
              </div>
            )}

          {!pokemon.evolves_from &&
            (!pokemon.evolves_to || pokemon.evolves_to.length === 0) &&
            (!pokemon.evolution_criteria ||
              pokemon.evolution_criteria.length === 0) && (
              <p className="text-gray-600 dark:text-gray-400">
                This Pokémon does not evolve
              </p>
            )}
        </TabsContent>

        {/* Pokédex Tab */}
        <TabsContent value="pokedex" className="space-y-4">
          {pokemon.pokedex_entries && pokemon.pokedex_entries.length > 0 ? (
            <div className="space-y-4">
              {pokemon.pokedex_entries.map((entry, index) => (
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
