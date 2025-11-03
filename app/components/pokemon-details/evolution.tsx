import { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp, ChevronDown, MoveRight } from "lucide-react";
import { getEvolutionTiers, type EvolutionTierPokemon } from "~/lib/get-evolution-tiers";
import { getFragmentData, gql, type FragmentType } from "~/__generated__/gql";
import type { Pokemon } from "~/__generated__/gql/graphql";
import { usePokemonImage } from "~/hooks/use-pokemon-image";
import { capitalizeFirstLetter, capitalizeWords, replaceHyphensWithSpaces } from "~/lib/string-parsing";
import cn from "~/utils/cn";
import { getEvolutionCriteria } from "./evolution-criteria";

export const PokemonEvolutionChainFragment = gql(`
  fragment PokemonEvolutionChainFragment on Pokemon {
    evolves_to {
      ...PokemonEvolutionDataFragment
      evolves_from {
        ...PokemonEvolutionDataFragment
      }
      evolves_to {
        ...PokemonEvolutionDataFragment
        evolves_from {
          ...PokemonEvolutionDataFragment
        }
        evolves_to {
          ...PokemonEvolutionDataFragment
          evolves_from {
            ...PokemonEvolutionDataFragment
          }
          evolves_to {
            ...PokemonEvolutionDataFragment
          }
        }
      }
    }
    evolves_from {
      ...PokemonEvolutionDataFragment
      evolves_to {
        ...PokemonEvolutionDataFragment
        evolves_to {
          ...PokemonEvolutionDataFragment
          evolves_to {
            ...PokemonEvolutionDataFragment
          }
        }
      }
      evolves_from {
        ...PokemonEvolutionDataFragment
        evolves_to {
          ...PokemonEvolutionDataFragment
          evolves_to {
            ...PokemonEvolutionDataFragment
            evolves_to {
              ...PokemonEvolutionDataFragment
            }
          }
        }
        evolves_from {
          ...PokemonEvolutionDataFragment
          evolves_to {
            ...PokemonEvolutionDataFragment
            evolves_to {
              ...PokemonEvolutionDataFragment
              evolves_to {
                ...PokemonEvolutionDataFragment
              }
            }
          }
          evolves_from {
            ...PokemonEvolutionDataFragment
          }
        }
      }
    }
  }
`);

export const PokemonEvolutionDataFragment = gql(`
  fragment PokemonEvolutionDataFragment on Pokemon {
    id
    name
    image
    generation
    evolution_trigger
    evolution_criteria {
      ... on Move {
        evolution_criteria_name
        name
      }
      ... on Item {
        id
        evolution_criteria_name
        name
        cost
        bag_pocket
        effect
        description
      }
      ... on Type {
        evolution_criteria_name
        name
      }
      ... on Location {
        evolution_criteria_name
        name
        region {
          name
        }
        games {
          name
        }
      }
      ... on Gender {
        evolution_criteria_name
        name
      }
      ... on OtherEvolutionCriteria {
        evolution_criteria_name
        value
      }
    }
  }
`);

export const PokemonEvolutionFragment = gql(`
  fragment PokemonEvolution on Pokemon {
    id
    name
    ...PokemonEvolutionDataFragment
    ...PokemonEvolutionChainFragment
  }
`);

function PokemonEvolutionItem({ 
  pokemon, 
  isSelected 
}: { 
  pokemon: EvolutionTierPokemon; 
  isSelected: boolean;
}) {
  const pokemonImage = usePokemonImage(pokemon.image, pokemon.id);
  const displayName = capitalizeWords(replaceHyphensWithSpaces(pokemon.name ?? ""));
  
  return (
    <Link 
      to={`/pokemon/${pokemon.id}`}
      className={cn(
        "flex flex-col items-center gap-1 transition-all hover:underline",
        isSelected && "font-bold"
      )}
    >
      <div className="w-12 h-12 flex items-center justify-center shrink-0">
        <img
          src={pokemonImage.src}
          onError={pokemonImage.onError}
          alt={pokemon.name ?? ""}
          className="max-w-full max-h-full drop-shadow-[0px_2px_2px_rgba(0,0,0,0.3)]"
        />
      </div>
      <span className="text-sm text-center pb-1">
        {displayName}
      </span>
    </Link>
  );
}

function EvolutionCarousel({
  tier,
  currentPokemonId,
  onSelectBranch,
}: {
  tier: { pokemon: EvolutionTierPokemon[]; selected: number };
  currentPokemonId: number | null | undefined;
  onSelectBranch: (direction: "up" | "down") => void;
}) {
  const pokemonArray = tier.pokemon;
  
  if (pokemonArray.length === 1) {
    return (
      <PokemonEvolutionItem
        pokemon={pokemonArray[0]}
        isSelected={pokemonArray[0].id === currentPokemonId}
      />
    );
  }

  const handleUp = () => {
    const newIndex = tier.selected > 0 ? tier.selected - 1 : pokemonArray.length - 1;
    onSelectBranch("up");
  };

  const handleDown = () => {
    const newIndex = tier.selected < pokemonArray.length - 1 ? tier.selected + 1 : 0;
    onSelectBranch("down");
  };

  return (
    <div className="flex flex-col items-center">
      <button
        onClick={handleUp}
        className="h-6 w-full flex items-center justify-center hover:bg-gray-100 rounded transition-colors mb-2"
        aria-label="Previous evolution option"
      >
        <ChevronUp className="w-5 h-5 text-gray-600" />
      </button>

      <div 
        className="overflow-hidden relative w-full"
        style={{
          height: "72px",
          display: "grid",
          gridTemplateRows: `repeat(${pokemonArray.length}, 100%)`,
        }}
      >
        {pokemonArray.map((mon, index) => (
          <motion.div
            key={mon.id}
            animate={{
              y: `${tier.selected * -100}%`,
            }}
            transition={{ duration: 0.3 }}
            style={{ height: "72px" }}
          >
            <PokemonEvolutionItem
              pokemon={mon}
              isSelected={mon.id === currentPokemonId || index === tier.selected}
            />
          </motion.div>
        ))}
      </div>

      <button
        onClick={handleDown}
        className="h-6 w-full flex items-center justify-center hover:bg-gray-100 rounded transition-colors mt-2"
        aria-label="Next evolution option"
      >
        <ChevronDown className="w-5 h-5 text-gray-600" />
      </button>
    </div>
  );
}

function EvolutionStepRow({
  fromTier,
  toTier,
  currentPokemonId,
  onSelectBranch,
}: {
  fromTier: { pokemon: EvolutionTierPokemon[]; selected: number };
  toTier: { pokemon: EvolutionTierPokemon[]; selected: number };
  currentPokemonId: number | null | undefined;
  onSelectBranch: (direction: "up" | "down") => void;
}) {
  const fromPokemon = fromTier.pokemon.length === 1 
    ? fromTier.pokemon[0] 
    : fromTier.pokemon[fromTier.selected];
  
  const evolutionCriteria = getEvolutionCriteria(toTier.pokemon[toTier.selected]);

  return (
    <div className="grid grid-cols-3 gap-4 border-b border-gray-200 pb-4">
      <div className="flex items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={fromPokemon.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <PokemonEvolutionItem
              pokemon={fromPokemon}
              isSelected={fromPokemon.id === currentPokemonId}
            />
          </motion.div>
        </AnimatePresence>
      </div>
      
      <div className="flex flex-col items-center justify-center gap-1">
        <MoveRight className="w-6 h-6 text-gray-500" />
        <span className="text-xs text-gray-500 text-center">{evolutionCriteria}</span>
      </div>
      
      <div className="flex items-center justify-center">
        <EvolutionCarousel
          tier={toTier}
          currentPokemonId={currentPokemonId}
          onSelectBranch={onSelectBranch}
        />
      </div>
    </div>
  );
}

export default function PokemonEvolution(props: {
  pokemon: FragmentType<typeof PokemonEvolutionFragment>;
}) {
  const pokemon = getFragmentData(PokemonEvolutionFragment, props.pokemon);
  const [tierSelections, setTierSelections] = useState<Record<number, number>>({});
  
  if (!pokemon) return null;

  // Get initial tiers without any selection
  const initialTiers = getEvolutionTiers(pokemon as EvolutionTierPokemon, undefined);

  // Apply user selections to override the default selected indices
  const tiers = initialTiers.map((tier, index) => ({
    ...tier,
    selected: tierSelections[index] ?? tier.selected,
  }));

  // If there's only one tier with one pokemon, there's no evolution chain to display
  if (tiers.length <= 1) {
    return (
      <div className="text-gray-500 text-center py-8">
        This Pokémon does not evolve.
      </div>
    );
  }

  const handleBranchSelect = (tierIndex: number) => (direction: "up" | "down") => {
    const toTierIndex = tierIndex + 1;
    const tier = tiers[toTierIndex];
    if (!tier || tier.pokemon.length <= 1) return;
    
    let newIndex: number;
    if (direction === "up") {
      newIndex = tier.selected > 0 ? tier.selected - 1 : tier.pokemon.length - 1;
    } else {
      newIndex = tier.selected < tier.pokemon.length - 1 ? tier.selected + 1 : 0;
    }
    
    setTierSelections(prev => ({
      ...prev,
      [toTierIndex]: newIndex,
    }));
  };

  return (
    <section>
      <h2 className="text-xl font-bold mb-4">Evolution Chain</h2>
      <div className="grid gap-4">
        {tiers.map((tier, tierIndex) => {
          if (tierIndex === tiers.length - 1) {
            // Last tier, no arrow needed
            return null;
          }
          
          return (
            <EvolutionStepRow
              key={tierIndex}
              fromTier={tier}
              toTier={tiers[tierIndex + 1]}
              currentPokemonId={pokemon.id}
              onSelectBranch={handleBranchSelect(tierIndex)}
            />
          );
        })}
      </div>
    </section>
  );
}
