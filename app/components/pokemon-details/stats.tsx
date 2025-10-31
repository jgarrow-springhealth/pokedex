import { getFragmentData, gql, type FragmentType } from "~/__generated__/gql";
import { Row, RowContent, RowTitle } from "./overview";
import { cn } from "~/lib/utils";

export const PokemonOverviewStatsFragment = gql(`
  fragment PokemonOverviewStats on Pokemon {
    base_stats {
      hp
      attack
      defense
      special_attack
      special_defense
      speed
    }
  }
`);

export default function PokemonStats(props: {
  pokemon: FragmentType<typeof PokemonOverviewStatsFragment>;
}) {
  const pokemon = getFragmentData(PokemonOverviewStatsFragment, props.pokemon);

  if (!pokemon) return null;

  const total =
    pokemon.base_stats?.hp &&
    pokemon.base_stats.attack &&
    pokemon.base_stats.defense &&
    pokemon.base_stats?.special_attack &&
    pokemon.base_stats?.special_defense &&
    pokemon.base_stats?.speed
      ? pokemon.base_stats.hp +
        pokemon.base_stats.attack +
        pokemon.base_stats.defense +
        pokemon.base_stats.special_attack +
        pokemon.base_stats.special_defense +
        pokemon.base_stats.speed
      : "--";

  return (
    <section>
      <h2 className="text-xl font-bold mb-4">Base Stats</h2>
      <div className="grid gap-4">
        <StatRow>
          <RowTitle>HP</RowTitle>
          <StatRowContent>
            {pokemon.base_stats?.hp ?? "--"}
            <Bar stat={pokemon.base_stats?.hp ?? 0} />
          </StatRowContent>
        </StatRow>
        <StatRow>
          <RowTitle>Attack</RowTitle>
          <StatRowContent>
            {pokemon.base_stats?.attack ?? "--"}
            <Bar stat={pokemon.base_stats?.attack ?? 0} />
          </StatRowContent>
        </StatRow>
        <StatRow>
          <RowTitle>Defense</RowTitle>
          <StatRowContent>
            {pokemon.base_stats?.defense ?? "--"}
            <Bar stat={pokemon.base_stats?.defense ?? 0} />
          </StatRowContent>
        </StatRow>
        <StatRow>
          <RowTitle>Sp. Attack</RowTitle>
          <StatRowContent>
            {pokemon.base_stats?.special_attack ?? "--"}
            <Bar stat={pokemon.base_stats?.special_attack ?? 0} />
          </StatRowContent>
        </StatRow>
        <StatRow>
          <RowTitle>Sp. Defense</RowTitle>
          <StatRowContent>
            {pokemon.base_stats?.special_defense ?? "--"}
            <Bar stat={pokemon.base_stats?.special_defense ?? 0} />
          </StatRowContent>
        </StatRow>
        <StatRow>
          <RowTitle>Speed</RowTitle>
          <StatRowContent>
            {pokemon.base_stats?.speed ?? "--"}
            <Bar stat={pokemon.base_stats?.speed ?? 0} />
          </StatRowContent>
        </StatRow>

        <StatRow>
          <RowTitle className="text-black font-bold">Total</RowTitle>
          <StatRowContent className="text-black font-bold">
            {total}
          </StatRowContent>
        </StatRow>
      </div>
    </section>
  );
}

function StatRow(props: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <Row
      {...props}
      className={cn(
        "grid grid-cols-[100px_1fr] gap-4 items-baseline w-full",
        props?.className ?? ""
      )}
    >
      {props.children}
    </Row>
  );
}

function StatRowContent(props: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <RowContent
      {...props}
      className={cn(
        "grid grid-cols-[30px_1fr] gap-4 w-full items-center",
        props?.className ?? ""
      )}
    >
      {props.children}
    </RowContent>
  );
}

function Bar({ stat }: { stat: number }) {
  const widthRatio = (stat / 255) * 100;
  const bg = stat >= 100 ? `#a0e515` : `#FFDD57`;

  return (
    <div
      className="h-4 justify-self-unset inline-block rounded-[6px] bg-(--stat-bg) w-(--stat-width)"
      style={
        {
          "--stat-width": `${widthRatio}%`,
          "--stat-bg": bg,
        } as React.CSSProperties
      }
    />
  );
}
