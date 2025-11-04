import type { EvolutionTierPokemon } from "~/lib/get-evolution-tiers";

const locationEvolutions = {
  glaceon: "level up near an Icy Rock",
  leafeon: "level up near a Mossy Rock",
  vikavolt: "level up in a Magnetic Field Area",
  crabrawler: "level up at Mount Lanakila",
  magnezone: "level up in a Magnetic Field Area",
  probopass: "level up in a Magnetic Field Area",
};

export function getEvolutionCriteria(pokemon: EvolutionTierPokemon) {
  const criteria = pokemon.evolution_criteria;
  const criteriaItems: string[] = [];

  criteria?.forEach((criterion) => {
    if (!criterion) return;

    const criteriaName = criterion.evolution_criteria_name;

    switch (criteriaName) {
      case "min_level":
        criteriaItems.push(`level ${criterion.value}`);
        break;
      case "evolution_item":
        criteriaItems.push(`use ${criterion.name}`);
        break;
      case "item":
        criteriaItems.push(`use ${criterion.name}`);
        break;
      case "known_move":
        criteriaItems.push(`while knowing ${criterion.name}`);
        break;
      case "known_move_type":
        criteriaItems.push(`while knowing a ${criterion.name} type move`);
        break;
      case "needs_overworld_rain":
        criteriaItems.push("while raining");
        break;
      case "location":
        if (
          locationEvolutions[pokemon.name as keyof typeof locationEvolutions]
        ) {
          const locationStr = `${locationEvolutions[pokemon.name as keyof typeof locationEvolutions]}`;

          // avoid duplicates
          if (criteriaItems.find((item) => item.includes(locationStr))) {
            break;
          }

          criteriaItems.push(
            `${locationEvolutions[pokemon.name as keyof typeof locationEvolutions]}`
          );
        } else {
          criteriaItems.push(`at ${criterion.name}`);
        }
        break;
      case "gender":
        criteriaItems.push(criterion.name);
        break;
      case "held_item":
        criteriaItems.push(`while holding ${criterion.name}`);
        break;
      case "time_of_day":
        criteriaItems.push(`during ${criterion.value} time`);
        break;
      case "min_happiness":
        criteriaItems.push(`with ${criterion.value} happiness`);
        break;
      case "min_affection":
        criteriaItems.push(`with ${criterion.value} affection`);
        break;
      case "min_beauty":
        criteriaItems.push(`with ${criterion.value} beauty`);
        break;
      case "party_type":
        criteriaItems.push(`${criterion.name} type in party`);
        break;
      case "turn_upside_down":
        criteriaItems.push("while upside down");
        break;
      default:
        if ((criterion as any).value) {
          criteriaItems.push(criterion.value);
        } else if (criterion.name) {
          criteriaItems.push(criterion.name);
        }
    }
  });

  // remove duplicates
  const uniqueCriteriaItems = criteriaItems.filter((item, index, self) => self.indexOf(item) === index);
  return uniqueCriteriaItems.join(", ") || "—";
}
