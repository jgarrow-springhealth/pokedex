import { getFragmentData, gql, type FragmentType } from "~/__generated__/gql";
import type { Type } from "~/__generated__/gql/graphql";
import { capitalizeFirstLetter } from "~/lib/string-parsing";
import { cn } from "~/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "~/components/ui/tooltip";

export const PokemonTypeEffectivenessFragment = gql(`
  fragment PokemonTypeEffectiveness on Pokemon {
    name
    types {
      id
      name
      double_damage_from {
        name
      }
      half_damage_from {
        name
      }
      no_damage_from {
        name
      }
    }
  }
`);

export default function PokemonTypeEffectiveness(props: {
  pokemon: FragmentType<typeof PokemonTypeEffectivenessFragment>;
}) {
  const pokemon = getFragmentData(
    PokemonTypeEffectivenessFragment,
    props.pokemon
  );

  if (!pokemon) return null;

  const type1 = pokemon.types[0] as TypeEffectivenessType;
  const type2 = (pokemon.types[1] ?? null) as TypeEffectivenessType | null;
  const typeEffects = getTypeEffectiveness(type1, type2);

  const effectivenessColumns = [
    { label: "0x", types: typeEffects.zero, bgColor: "bg-[#2E3436]" },
    { label: "1/4x", types: typeEffects.quarter, bgColor: "bg-[#7C0000]" },
    { label: "1/2x", types: typeEffects.half, bgColor: "bg-[#A40000]" },
    { label: "2x", types: typeEffects.two, bgColor: "bg-[#4E9A06]" },
    { label: "4x", types: typeEffects.four, bgColor: "bg-[#73D216]" },
  ];

  // Filter out columns with no types
  const nonEmptyColumns = effectivenessColumns.filter(
    (col) => col.types.length > 0
  );

  // Find the maximum number of types in any column to determine grid rows
  const maxTypes = Math.max(
    ...nonEmptyColumns.map((col) => col.types.length),
    0
  );

  return (
    <section>
      <h2 className="text-xl font-bold mb-4">Type Effectiveness</h2>
      <p className="mb-4">
        Effectiveness of each type on{" "}
        {capitalizeFirstLetter(pokemon.name ?? "")}
      </p>

      {nonEmptyColumns.length > 0 && (
        <div className="w-full">
          {/* Header row with labels */}
          <div className="grid grid-cols-5 gap-4 pb-4">
            {nonEmptyColumns.map((col) => (
              <div key={col.label} className="flex items-center justify-center">
                <div
                  className={cn(
                    "w-[60px] h-8 px-2 py-1 text-white flex items-center justify-center rounded-[6px] text-sm font-medium",
                    col.bgColor
                  )}
                >
                  {col.label}
                </div>
              </div>
            ))}
          </div>

          {/* Type icons rows */}
          {Array.from({ length: maxTypes }).map((_, rowIndex) => (
            <div
              key={rowIndex}
              className="grid grid-cols-5 gap-4 border-b border-gray-200 py-2 items-center"
            >
              {nonEmptyColumns.map((col) => (
                <div
                  key={`${col.label}-${rowIndex}`}
                  className="flex items-center justify-center"
                >
                  {col.types[rowIndex] ? (
                    <TypeIcon type={col.types[rowIndex]} />
                  ) : (
                    <div className="w-[40px] h-[40px]" />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

// TODO: make each icon a link to the type page
const TypeIcon = ({ type }: { type: string }) => {
  const imgSrc = `https://raw.githubusercontent.com/jgarrow/pokedex/refs/heads/main/src/images/type-icons/${type}_icon_SwSh.png`;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className="w-[40px] h-[40px] flex items-center justify-center cursor-pointer">
          <img
            src={imgSrc}
            alt={type}
            className="w-full h-full object-contain"
          />
        </div>
      </TooltipTrigger>
      <TooltipContent>
        <p>{capitalizeFirstLetter(type)}</p>
      </TooltipContent>
    </Tooltip>
  );
};

type TypeEffectivenessType = Pick<
  Type,
  "name" | "double_damage_from" | "half_damage_from" | "no_damage_from"
> &
  Partial<Type>;

export const getTypeEffectiveness = (
  type1: TypeEffectivenessType,
  type2: TypeEffectivenessType | null
) => {
  const effects = {
    four: [] as string[],
    two: [] as string[],
    half: [] as string[],
    quarter: [] as string[],
    zero: [] as string[],
  };

  // just get list of strings with type names, filtering out undefined values
  const type1Double = type1.double_damage_from
    .map((type) => type.name)
    .filter((name): name is string => name !== undefined && name !== null);
  const type1Half = type1.half_damage_from
    .map((type) => type.name)
    .filter((name): name is string => name !== undefined && name !== null);
  const type1Zero = type1.no_damage_from
    .map((type) => type.name)
    .filter((name): name is string => name !== undefined && name !== null);

  if (type2) {
    // just get list of strings with type names, filtering out undefined values
    const type2Double = type2.double_damage_from
      .map((type) => type.name)
      .filter((name): name is string => name !== undefined && name !== null);
    const type2Half = type2.half_damage_from
      .map((type) => type.name)
      .filter((name): name is string => name !== undefined && name !== null);
    const type2Zero = type2.no_damage_from
      .map((type) => type.name)
      .filter((name): name is string => name !== undefined && name !== null);

    // concat type1 and type2 arrays into 1
    const allDoubles = type1Double.concat(type2Double);
    const allHalves = type1Half.concat(type2Half);
    const allZeros = type1Zero.concat(type2Zero);

    // not really "deduping" doubles -- grabbing all of doubles that occur in both types and pushing them to the four times damage array
    // otherwise it gets pushed into the two times array, unless it gets negated by a 1/2 or zero damage from the other type
    const allDoublesDeduped = allDoubles.reduce((acc, curr) => {
      // check if second type is half or zero and negates it
      if (!allHalves.includes(curr) && !allZeros.includes(curr)) {
        if (!acc.includes(curr)) {
          acc.push(curr);
        } else {
          // if there's more than 1 of same type in allDoubles, that means both types had it and it should be bumped to four
          effects.four.push(curr);
        }
      }

      return acc;
    }, [] as string[]);

    // get rid of any types in two that are in four
    effects.two = allDoublesDeduped.filter(
      (type) => !effects.four.includes(type)
    );

    // not really "deduping" halves -- grabbing all of halves that occur in both types and pushing them to the quarter times damage array
    // otherwise it gets pushed into the half array, unless it gets negated by a double or zero damage from the other type
    const allHalvesDeduped = allHalves.reduce((acc, curr) => {
      // check if second type is double or zero and negates it
      if (!allDoubles.includes(curr) && !allZeros.includes(curr)) {
        if (!acc.includes(curr)) {
          acc.push(curr);
        } else {
          // if there's more than 1 of same type in allHalves, that means both types had it and it should be bumped to quarter
          effects.quarter.push(curr);
        }
      }

      return acc;
    }, [] as string[]);

    // get rid of any types in half that are in quarter
    effects.half = allHalvesDeduped.filter(
      (type) => !effects.quarter.includes(type)
    );

    // get rid of any duplicates in allZeros
    effects.zero = [...new Set(allZeros)];
  } else {
    effects.two = type1Double;
    effects.half = type1Half;
    effects.zero = type1Zero;
  }

  return effects;
};
