/* eslint-disable */
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null | undefined;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** The `Upload` scalar type represents a file upload. */
  Upload: { input: any; output: any; }
};

export type Ability = {
  __typename?: 'Ability';
  description?: Maybe<Scalars['String']['output']>;
  effect?: Maybe<Scalars['String']['output']>;
  id: Scalars['Int']['output'];
  is_hidden?: Maybe<Scalars['Boolean']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  /** array of Pokemon that can have the queried Ability */
  pokemon: Array<Pokemon>;
};

export enum CacheControlScope {
  Private = 'PRIVATE',
  Public = 'PUBLIC'
}

export type DexEntry = {
  __typename?: 'DexEntry';
  description?: Maybe<Scalars['String']['output']>;
  /** game/version the queried DexEntry is from */
  game: Game;
};

export type Dominant_Color = {
  __typename?: 'Dominant_Color';
  b?: Maybe<Scalars['Int']['output']>;
  dark?: Maybe<Scalars['String']['output']>;
  g?: Maybe<Scalars['Int']['output']>;
  light?: Maybe<Scalars['String']['output']>;
  original?: Maybe<Scalars['String']['output']>;
  r?: Maybe<Scalars['Int']['output']>;
};

export type EggGroup = {
  __typename?: 'EggGroup';
  id: Scalars['Int']['output'];
  name?: Maybe<Scalars['String']['output']>;
  /** array of Pokemon in the queried egg group */
  pokemon: Array<Pokemon>;
};

/** EvolutionCriteria can be one or more of several possible different types */
export type EvolutionCriteria = Gender | Item | Location | Move | OtherEvolutionCriteria | Type;

export type Game = {
  __typename?: 'Game';
  generation?: Maybe<Scalars['String']['output']>;
  id: Scalars['Int']['output'];
  name?: Maybe<Scalars['String']['output']>;
  /** array of Regions that are found in the queried Game */
  regions: Array<Region>;
};

export type Gender = {
  __typename?: 'Gender';
  /** Use in an evolution_criteria query; returns the name of the evolution criteria that must have been met for the Pokémon to have evolved */
  evolution_criteria_name?: Maybe<Scalars['String']['output']>;
  id: Scalars['Int']['output'];
  name?: Maybe<Scalars['String']['output']>;
};

export type Item = {
  __typename?: 'Item';
  bag_pocket?: Maybe<Scalars['String']['output']>;
  cost?: Maybe<Scalars['Int']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  effect?: Maybe<Scalars['String']['output']>;
  /** Use in an evolution_criteria query; returns the name of the evolution criteria that must have been met for the Pokémon to have evolved */
  evolution_criteria_name?: Maybe<Scalars['String']['output']>;
  id: Scalars['Int']['output'];
  name?: Maybe<Scalars['String']['output']>;
  sprite?: Maybe<Scalars['String']['output']>;
};

export type Location = {
  __typename?: 'Location';
  /** Use in an evolution_criteria query; returns the name of the evolution criteria that must have been met for the Pokémon to have evolved */
  evolution_criteria_name?: Maybe<Scalars['String']['output']>;
  /** array of games/versions in which pokemon are found at the queried Location */
  games: Array<Game>;
  id: Scalars['Int']['output'];
  name?: Maybe<Scalars['String']['output']>;
  /** array of Pokemon that can be found at the queried Location */
  pokemon: Array<Pokemon>;
  region?: Maybe<Region>;
};

export type Machine = {
  __typename?: 'Machine';
  /** item that represents this machine (contains TM/HM info in the name) */
  item: Item;
  /** machine number (e.g. 1 for TM01 or HM01) */
  machine_number: Scalars['Int']['output'];
};

export type Move = {
  __typename?: 'Move';
  accuracy?: Maybe<Scalars['Int']['output']>;
  ailment?: Maybe<Scalars['String']['output']>;
  /** physical or special */
  damage_class?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  /** possible status condition effect */
  effect?: Maybe<Scalars['String']['output']>;
  effect_chance?: Maybe<Scalars['Int']['output']>;
  /** Use in an evolution_criteria query; returns the name of the evolution criteria that must have been met for the Pokémon to have evolved */
  evolution_criteria_name?: Maybe<Scalars['String']['output']>;
  id: Scalars['Int']['output'];
  /** level, egg, move tutor, tm/hm */
  learn_methods: Array<MoveLearnMethod>;
  name?: Maybe<Scalars['String']['output']>;
  original_games: Array<Game>;
  power?: Maybe<Scalars['Int']['output']>;
  pp?: Maybe<Scalars['Int']['output']>;
  priority?: Maybe<Scalars['Int']['output']>;
  type: Type;
};

export type MoveDescription = {
  __typename?: 'MoveDescription';
  description?: Maybe<Scalars['String']['output']>;
  games: Array<Game>;
};

export type MoveLearnMethod = {
  __typename?: 'MoveLearnMethod';
  games: Array<Game>;
  level_learned_at?: Maybe<Scalars['Int']['output']>;
  /** machine information (TM/HM details) if the learn method is machine */
  machine?: Maybe<Machine>;
  /** how the Pokemon learns the queried Move */
  method?: Maybe<Scalars['String']['output']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  addPokemonToParty?: Maybe<Pokemon>;
  editTrainerName?: Maybe<Trainer>;
  removePokemonFromParty?: Maybe<Pokemon>;
};


export type MutationAddPokemonToPartyArgs = {
  pokemonId: Scalars['Int']['input'];
  trainerId: Scalars['Int']['input'];
};


export type MutationEditTrainerNameArgs = {
  name: Scalars['String']['input'];
  trainerId: Scalars['Int']['input'];
};


export type MutationRemovePokemonFromPartyArgs = {
  pokemonId: Scalars['Int']['input'];
  trainerId: Scalars['Int']['input'];
};

export type NameAndId = {
  __typename?: 'NameAndId';
  id: Scalars['Int']['output'];
  name?: Maybe<Scalars['String']['output']>;
};

export type OtherEvolutionCriteria = {
  __typename?: 'OtherEvolutionCriteria';
  /** example response: time_of_day */
  evolution_criteria_name?: Maybe<Scalars['String']['output']>;
  /** example response: night */
  value?: Maybe<Scalars['String']['output']>;
};

/** query for an individual Pokemon's info */
export type Pokemon = {
  __typename?: 'Pokemon';
  /** array of Abilities that the queried Pokemon can have */
  abilities: Array<Ability>;
  base_experience?: Maybe<Scalars['Int']['output']>;
  base_happiness?: Maybe<Scalars['Int']['output']>;
  /** base stats of the queried Pokemon */
  base_stats?: Maybe<Stats>;
  /** capture rate of the queried Pokemon when using a normal Pokeball at full health */
  capture_rate?: Maybe<Scalars['Int']['output']>;
  /** basic color of the queried Pokemon */
  color?: Maybe<Scalars['String']['output']>;
  /** dominant color of the queried Pokemon's image */
  dominant_color?: Maybe<Dominant_Color>;
  /** array of the different EggGroups that the queried Pokemon belongs to */
  egg_groups: Array<EggGroup>;
  /** the Pokemon at the 'beginning' of the queried Pokemon's evolution chain (i.e. Charmander, even if you requested Charizard) */
  evolution_chain_start: Pokemon;
  /** array of all criteria that must be met for the queried Pokemon to evolve */
  evolution_criteria: Array<EvolutionCriteria>;
  /** what triggers the queried Pokemon to evolve if all evolution criteria have been met */
  evolution_trigger?: Maybe<Scalars['String']['output']>;
  /** Pokemon that the queried Pokemon evolves from */
  evolves_from?: Maybe<Pokemon>;
  /** array of Pokemon that the queried Pokemon can evolve into */
  evolves_to: Array<Pokemon>;
  /** array of Games that the queried Pokemon is found in */
  games: Array<Game>;
  /** percent chance of the queried Pokémon being female (-1 for genderless) */
  gender_rate?: Maybe<Scalars['Float']['output']>;
  /** which generation the queried Pokemon debuted in */
  generation?: Maybe<Scalars['String']['output']>;
  genus?: Maybe<Scalars['String']['output']>;
  growth_rate?: Maybe<Scalars['String']['output']>;
  hatch_counter?: Maybe<Scalars['Int']['output']>;
  /** height in meters */
  height?: Maybe<Scalars['Float']['output']>;
  id: Scalars['Int']['output'];
  /** image url of the queried Pokemon -- not a pixel sprite */
  image?: Maybe<Scalars['String']['output']>;
  is_baby?: Maybe<Scalars['Boolean']['output']>;
  /** true if it's the default form, false if it's a variant (i.e. alola, galar, mega, etc) */
  is_default?: Maybe<Scalars['Boolean']['output']>;
  /** array of Locations that the queried Pokemon can be found in */
  locations: Array<Location>;
  /** array of Move objects */
  moves: Array<Move>;
  name?: Maybe<Scalars['String']['output']>;
  nat_dex_num?: Maybe<Scalars['Int']['output']>;
  /**
   * array of DexEntry objects
   * filterByForm: if true, only returns flavor texts from games where this specific form was introduced (e.g., Alolan forms show only Sun/Moon entries). If false or omitted, returns all flavor texts but prioritizes form-specific ones first.
   */
  pokedex_entries: Array<DexEntry>;
  shape?: Maybe<Scalars['String']['output']>;
  /** array of Sprite objects */
  sprites?: Maybe<Sprites>;
  /** array of all the different Types of the queried Pokemon */
  types: Array<Type>;
  /** array of different variant forms of the queried Pokemon */
  variants: Array<Pokemon>;
  /** weight in kilograms */
  weight?: Maybe<Scalars['Float']['output']>;
};


/** query for an individual Pokemon's info */
export type PokemonAbilitiesArgs = {
  game?: InputMaybe<Scalars['String']['input']>;
};


/** query for an individual Pokemon's info */
export type PokemonEvolution_CriteriaArgs = {
  game?: InputMaybe<Scalars['String']['input']>;
};


/** query for an individual Pokemon's info */
export type PokemonMovesArgs = {
  game: Scalars['String']['input'];
};


/** query for an individual Pokemon's info */
export type PokemonPokedex_EntriesArgs = {
  filterByForm?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Query = {
  __typename?: 'Query';
  ability?: Maybe<Ability>;
  allAbilities: Array<Ability>;
  allEggGroups: Array<EggGroup>;
  allGames: Array<Game>;
  allItems: Array<Item>;
  allLocations: Array<Location>;
  allMoves: Array<Move>;
  /** get range of Pokemon starting from start variable */
  allPokemon: Array<Pokemon>;
  allRegions: Array<Region>;
  allTypes: Array<Type>;
  eggGroup?: Maybe<EggGroup>;
  game?: Maybe<Game>;
  item?: Maybe<Item>;
  location?: Maybe<Location>;
  move?: Maybe<Move>;
  pokemon?: Maybe<Pokemon>;
  region?: Maybe<Region>;
  /** search for Pokemon by name (partial match) or national dex number */
  searchForPokemon: Array<Pokemon>;
  trainer?: Maybe<Trainer>;
  type?: Maybe<Type>;
};


export type QueryAbilityArgs = {
  game?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['Int']['input'];
};


export type QueryAllPokemonArgs = {
  filter?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  page?: InputMaybe<Scalars['Int']['input']>;
  pageSize?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryAllTypesArgs = {
  end?: InputMaybe<Scalars['Int']['input']>;
  start?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryEggGroupArgs = {
  id: Scalars['Int']['input'];
};


export type QueryGameArgs = {
  id: Scalars['Int']['input'];
};


export type QueryItemArgs = {
  id: Scalars['Int']['input'];
};


export type QueryLocationArgs = {
  id: Scalars['Int']['input'];
};


export type QueryMoveArgs = {
  id: Scalars['Int']['input'];
};


export type QueryPokemonArgs = {
  id?: InputMaybe<Scalars['Int']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};


export type QueryRegionArgs = {
  id: Scalars['Int']['input'];
};


export type QuerySearchForPokemonArgs = {
  name?: InputMaybe<Scalars['String']['input']>;
  nat_dex_number?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTrainerArgs = {
  id: Scalars['Int']['input'];
};


export type QueryTypeArgs = {
  id: Scalars['Int']['input'];
};

export type Region = {
  __typename?: 'Region';
  /** array of Games the queried Region is found in */
  games: Array<Game>;
  id: Scalars['Int']['output'];
  /** array of Locations that are in the queried Region */
  locations: Array<Location>;
  name?: Maybe<Scalars['String']['output']>;
};

export type Sprites = {
  __typename?: 'Sprites';
  back_default?: Maybe<Scalars['String']['output']>;
  back_female?: Maybe<Scalars['String']['output']>;
  back_shiny?: Maybe<Scalars['String']['output']>;
  back_shiny_female?: Maybe<Scalars['String']['output']>;
  front_default?: Maybe<Scalars['String']['output']>;
  front_female?: Maybe<Scalars['String']['output']>;
  front_shiny?: Maybe<Scalars['String']['output']>;
  front_shiny_female?: Maybe<Scalars['String']['output']>;
};

export type Stats = {
  __typename?: 'Stats';
  attack?: Maybe<Scalars['Int']['output']>;
  defense?: Maybe<Scalars['Int']['output']>;
  hp?: Maybe<Scalars['Int']['output']>;
  special_attack?: Maybe<Scalars['Int']['output']>;
  special_defense?: Maybe<Scalars['Int']['output']>;
  speed?: Maybe<Scalars['Int']['output']>;
};

export type Trainer = {
  __typename?: 'Trainer';
  id: Scalars['Int']['output'];
  name: Scalars['String']['output'];
  party: Array<Pokemon>;
};

/** Pokemon type (i.e. Grass, Electric, Water, etc) */
export type Type = {
  __typename?: 'Type';
  /** array of super effective Types that the queried type receives double damage from */
  double_damage_from: Array<Type>;
  /** array of Types the queried type inflicts double damage upon */
  double_damage_to: Array<Type>;
  /** Use in an evolution_criteria query; returns the name of the evolution criteria that must have been met for the Pokémon to have evolved */
  evolution_criteria_name?: Maybe<Scalars['String']['output']>;
  /** array of not very effective Types the queried type receives half damage from */
  half_damage_from: Array<Type>;
  /** array of Types the queried type inflicts double damage upon */
  half_damage_to: Array<Type>;
  id: Scalars['Int']['output'];
  name?: Maybe<Scalars['String']['output']>;
  /** array of ineffective Types the queried type receives no damage from */
  no_damage_from: Array<Type>;
  /** array of Types the queried type inflicts no damage upon */
  no_damage_to: Array<Type>;
  /** array of Pokemon that have the queried Type */
  pokemon: Array<Pokemon>;
};

export type PokemonBannerFragment = { __typename?: 'Pokemon', id: number, name?: string | null, image?: string | null, nat_dex_num?: number | null, types: Array<{ __typename?: 'Type', id: number, name?: string | null }> } & { ' $fragmentName'?: 'PokemonBannerFragment' };

export type PokemonEvolutionChainFragmentFragment = { __typename?: 'Pokemon', evolves_to: Array<(
    { __typename?: 'Pokemon', evolves_from?: (
      { __typename?: 'Pokemon' }
      & { ' $fragmentRefs'?: { 'PokemonEvolutionDataFragmentFragment': PokemonEvolutionDataFragmentFragment } }
    ) | null, evolves_to: Array<(
      { __typename?: 'Pokemon', evolves_from?: (
        { __typename?: 'Pokemon' }
        & { ' $fragmentRefs'?: { 'PokemonEvolutionDataFragmentFragment': PokemonEvolutionDataFragmentFragment } }
      ) | null, evolves_to: Array<(
        { __typename?: 'Pokemon', evolves_from?: (
          { __typename?: 'Pokemon' }
          & { ' $fragmentRefs'?: { 'PokemonEvolutionDataFragmentFragment': PokemonEvolutionDataFragmentFragment } }
        ) | null, evolves_to: Array<(
          { __typename?: 'Pokemon' }
          & { ' $fragmentRefs'?: { 'PokemonEvolutionDataFragmentFragment': PokemonEvolutionDataFragmentFragment } }
        )> }
        & { ' $fragmentRefs'?: { 'PokemonEvolutionDataFragmentFragment': PokemonEvolutionDataFragmentFragment } }
      )> }
      & { ' $fragmentRefs'?: { 'PokemonEvolutionDataFragmentFragment': PokemonEvolutionDataFragmentFragment } }
    )> }
    & { ' $fragmentRefs'?: { 'PokemonEvolutionDataFragmentFragment': PokemonEvolutionDataFragmentFragment } }
  )>, evolves_from?: (
    { __typename?: 'Pokemon', evolves_to: Array<(
      { __typename?: 'Pokemon', evolves_to: Array<(
        { __typename?: 'Pokemon', evolves_to: Array<(
          { __typename?: 'Pokemon' }
          & { ' $fragmentRefs'?: { 'PokemonEvolutionDataFragmentFragment': PokemonEvolutionDataFragmentFragment } }
        )> }
        & { ' $fragmentRefs'?: { 'PokemonEvolutionDataFragmentFragment': PokemonEvolutionDataFragmentFragment } }
      )> }
      & { ' $fragmentRefs'?: { 'PokemonEvolutionDataFragmentFragment': PokemonEvolutionDataFragmentFragment } }
    )>, evolves_from?: (
      { __typename?: 'Pokemon', evolves_to: Array<(
        { __typename?: 'Pokemon', evolves_to: Array<(
          { __typename?: 'Pokemon', evolves_to: Array<(
            { __typename?: 'Pokemon' }
            & { ' $fragmentRefs'?: { 'PokemonEvolutionDataFragmentFragment': PokemonEvolutionDataFragmentFragment } }
          )> }
          & { ' $fragmentRefs'?: { 'PokemonEvolutionDataFragmentFragment': PokemonEvolutionDataFragmentFragment } }
        )> }
        & { ' $fragmentRefs'?: { 'PokemonEvolutionDataFragmentFragment': PokemonEvolutionDataFragmentFragment } }
      )>, evolves_from?: (
        { __typename?: 'Pokemon', evolves_to: Array<(
          { __typename?: 'Pokemon', evolves_to: Array<(
            { __typename?: 'Pokemon', evolves_to: Array<(
              { __typename?: 'Pokemon' }
              & { ' $fragmentRefs'?: { 'PokemonEvolutionDataFragmentFragment': PokemonEvolutionDataFragmentFragment } }
            )> }
            & { ' $fragmentRefs'?: { 'PokemonEvolutionDataFragmentFragment': PokemonEvolutionDataFragmentFragment } }
          )> }
          & { ' $fragmentRefs'?: { 'PokemonEvolutionDataFragmentFragment': PokemonEvolutionDataFragmentFragment } }
        )>, evolves_from?: (
          { __typename?: 'Pokemon' }
          & { ' $fragmentRefs'?: { 'PokemonEvolutionDataFragmentFragment': PokemonEvolutionDataFragmentFragment } }
        ) | null }
        & { ' $fragmentRefs'?: { 'PokemonEvolutionDataFragmentFragment': PokemonEvolutionDataFragmentFragment } }
      ) | null }
      & { ' $fragmentRefs'?: { 'PokemonEvolutionDataFragmentFragment': PokemonEvolutionDataFragmentFragment } }
    ) | null }
    & { ' $fragmentRefs'?: { 'PokemonEvolutionDataFragmentFragment': PokemonEvolutionDataFragmentFragment } }
  ) | null } & { ' $fragmentName'?: 'PokemonEvolutionChainFragmentFragment' };

export type PokemonEvolutionDataFragmentFragment = { __typename?: 'Pokemon', id: number, name?: string | null, image?: string | null, generation?: string | null, evolution_trigger?: string | null, evolution_criteria: Array<
    | { __typename?: 'Gender', evolution_criteria_name?: string | null, name?: string | null }
    | { __typename?: 'Item', id: number, evolution_criteria_name?: string | null, name?: string | null, cost?: number | null, bag_pocket?: string | null, effect?: string | null, description?: string | null }
    | { __typename?: 'Location', evolution_criteria_name?: string | null, name?: string | null, region?: { __typename?: 'Region', name?: string | null } | null, games: Array<{ __typename?: 'Game', name?: string | null }> }
    | { __typename?: 'Move', evolution_criteria_name?: string | null, name?: string | null }
    | { __typename?: 'OtherEvolutionCriteria', evolution_criteria_name?: string | null, value?: string | null }
    | { __typename?: 'Type', evolution_criteria_name?: string | null, name?: string | null }
  > } & { ' $fragmentName'?: 'PokemonEvolutionDataFragmentFragment' };

export type PokemonEvolutionFragment = (
  { __typename?: 'Pokemon', id: number, name?: string | null }
  & { ' $fragmentRefs'?: { 'PokemonEvolutionDataFragmentFragment': PokemonEvolutionDataFragmentFragment;'PokemonEvolutionChainFragmentFragment': PokemonEvolutionChainFragmentFragment } }
) & { ' $fragmentName'?: 'PokemonEvolutionFragment' };

export type PokemonMovesFragment = { __typename?: 'Pokemon', moves: Array<{ __typename?: 'Move', id: number, name?: string | null, accuracy?: number | null, power?: number | null, pp?: number | null, damage_class?: string | null, effect?: string | null, description?: string | null, type: { __typename?: 'Type', id: number, name?: string | null }, learn_methods: Array<{ __typename?: 'MoveLearnMethod', method?: string | null, level_learned_at?: number | null, machine?: { __typename?: 'Machine', machine_number: number, item: { __typename?: 'Item', name?: string | null } } | null }> }> } & { ' $fragmentName'?: 'PokemonMovesFragment' };

export type PokemonOverviewDetailsFragment = { __typename?: 'Pokemon', height?: number | null, weight?: number | null, genus?: string | null, gender_rate?: number | null, capture_rate?: number | null, growth_rate?: string | null, base_experience?: number | null, base_happiness?: number | null, abilities: Array<{ __typename?: 'Ability', id: number, name?: string | null, is_hidden?: boolean | null }>, egg_groups: Array<{ __typename?: 'EggGroup', id: number, name?: string | null }>, pokedex_entries: Array<{ __typename?: 'DexEntry', description?: string | null, game: { __typename?: 'Game', id: number, name?: string | null } }> } & { ' $fragmentName'?: 'PokemonOverviewDetailsFragment' };

export type PokemonOverviewStatsFragment = { __typename?: 'Pokemon', base_stats?: { __typename?: 'Stats', hp?: number | null, attack?: number | null, defense?: number | null, special_attack?: number | null, special_defense?: number | null, speed?: number | null } | null } & { ' $fragmentName'?: 'PokemonOverviewStatsFragment' };

export type PokemonTypeEffectivenessFragment = { __typename?: 'Pokemon', name?: string | null, types: Array<{ __typename?: 'Type', id: number, name?: string | null, double_damage_from: Array<{ __typename?: 'Type', name?: string | null }>, half_damage_from: Array<{ __typename?: 'Type', name?: string | null }>, no_damage_from: Array<{ __typename?: 'Type', name?: string | null }> }> } & { ' $fragmentName'?: 'PokemonTypeEffectivenessFragment' };

export type AddToPartyMutationVariables = Exact<{
  trainerId: Scalars['Int']['input'];
  pokemonId: Scalars['Int']['input'];
}>;


export type AddToPartyMutation = { __typename?: 'Mutation', addPokemonToParty?: { __typename?: 'Pokemon', id: number } | null };

export type DeleteFromPartyMutationVariables = Exact<{
  trainerId: Scalars['Int']['input'];
  pokemonId: Scalars['Int']['input'];
}>;


export type DeleteFromPartyMutation = { __typename?: 'Mutation', removePokemonFromParty?: { __typename?: 'Pokemon', id: number } | null };

export type GetPartyQueryVariables = Exact<{
  id: Scalars['Int']['input'];
}>;


export type GetPartyQuery = { __typename?: 'Query', trainer?: { __typename?: 'Trainer', id: number, name: string, party: Array<{ __typename?: 'Pokemon', id: number, image?: string | null }> } | null };

export type GetPokemonListQueryVariables = Exact<{
  page?: InputMaybe<Scalars['Int']['input']>;
  pageSize?: InputMaybe<Scalars['Int']['input']>;
  filter?: InputMaybe<Scalars['Boolean']['input']>;
}>;


export type GetPokemonListQuery = { __typename?: 'Query', allPokemon: Array<{ __typename?: 'Pokemon', id: number, name?: string | null, nat_dex_num?: number | null, image?: string | null, types: Array<{ __typename?: 'Type', id: number, name?: string | null }>, dominant_color?: { __typename?: 'Dominant_Color', light?: string | null, dark?: string | null, original?: string | null } | null }> };

export type SearchPokemonListQueryVariables = Exact<{
  name?: InputMaybe<Scalars['String']['input']>;
  nat_dex_number?: InputMaybe<Scalars['Int']['input']>;
}>;


export type SearchPokemonListQuery = { __typename?: 'Query', searchForPokemon: Array<{ __typename?: 'Pokemon', id: number, name?: string | null, nat_dex_num?: number | null, image?: string | null, is_default?: boolean | null, types: Array<{ __typename?: 'Type', id: number, name?: string | null }>, dominant_color?: { __typename?: 'Dominant_Color', light?: string | null, dark?: string | null, original?: string | null } | null }> };

export type GetSinglePokemonQueryVariables = Exact<{
  id: Scalars['Int']['input'];
  game: Scalars['String']['input'];
  prevId: Scalars['Int']['input'];
  nextId: Scalars['Int']['input'];
}>;


export type GetSinglePokemonQuery = { __typename?: 'Query', pokemon?: (
    { __typename?: 'Pokemon', id: number, name?: string | null, image?: string | null, nat_dex_num?: number | null, games: Array<{ __typename?: 'Game', id: number, name?: string | null }>, types: Array<{ __typename?: 'Type', id: number, name?: string | null }>, dominant_color?: { __typename?: 'Dominant_Color', light?: string | null, dark?: string | null, original?: string | null } | null }
    & { ' $fragmentRefs'?: { 'PokemonBannerFragment': PokemonBannerFragment;'PokemonOverviewDetailsFragment': PokemonOverviewDetailsFragment;'PokemonOverviewStatsFragment': PokemonOverviewStatsFragment;'PokemonTypeEffectivenessFragment': PokemonTypeEffectivenessFragment;'PokemonEvolutionFragment': PokemonEvolutionFragment;'PokemonMovesFragment': PokemonMovesFragment } }
  ) | null, prevPokemon?: { __typename?: 'Pokemon', id: number, name?: string | null, image?: string | null, nat_dex_num?: number | null } | null, nextPokemon?: { __typename?: 'Pokemon', id: number, name?: string | null, image?: string | null, nat_dex_num?: number | null } | null };

export type GetTrainerProfileQueryVariables = Exact<{
  id: Scalars['Int']['input'];
}>;


export type GetTrainerProfileQuery = { __typename?: 'Query', trainer?: { __typename?: 'Trainer', id: number, name: string, party: Array<{ __typename?: 'Pokemon', id: number, name?: string | null, image?: string | null, nat_dex_num?: number | null, dominant_color?: { __typename?: 'Dominant_Color', light?: string | null, original?: string | null, dark?: string | null } | null, types: Array<{ __typename?: 'Type', id: number, name?: string | null }> }> } | null };

export type EditTrainerNameMutationVariables = Exact<{
  trainerId: Scalars['Int']['input'];
  name: Scalars['String']['input'];
}>;


export type EditTrainerNameMutation = { __typename?: 'Mutation', editTrainerName?: { __typename?: 'Trainer', id: number, name: string } | null };

export const PokemonBannerFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PokemonBanner"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Pokemon"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"nat_dex_num"}},{"kind":"Field","name":{"kind":"Name","value":"types"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]} as unknown as DocumentNode<PokemonBannerFragment, unknown>;
export const PokemonEvolutionDataFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Pokemon"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"generation"}},{"kind":"Field","name":{"kind":"Name","value":"evolution_trigger"}},{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Move"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Item"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"cost"}},{"kind":"Field","name":{"kind":"Name","value":"bag_pocket"}},{"kind":"Field","name":{"kind":"Name","value":"effect"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Type"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Location"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"region"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"games"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Gender"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"OtherEvolutionCriteria"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}}]}}]}}]} as unknown as DocumentNode<PokemonEvolutionDataFragmentFragment, unknown>;
export const PokemonEvolutionChainFragmentFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PokemonEvolutionChainFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Pokemon"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"evolves_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"evolves_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"evolves_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"evolves_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}}]}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Pokemon"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"generation"}},{"kind":"Field","name":{"kind":"Name","value":"evolution_trigger"}},{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Move"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Item"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"cost"}},{"kind":"Field","name":{"kind":"Name","value":"bag_pocket"}},{"kind":"Field","name":{"kind":"Name","value":"effect"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Type"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Location"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"region"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"games"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Gender"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"OtherEvolutionCriteria"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}}]}}]}}]} as unknown as DocumentNode<PokemonEvolutionChainFragmentFragment, unknown>;
export const PokemonEvolutionFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PokemonEvolution"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Pokemon"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionChainFragment"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Pokemon"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"generation"}},{"kind":"Field","name":{"kind":"Name","value":"evolution_trigger"}},{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Move"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Item"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"cost"}},{"kind":"Field","name":{"kind":"Name","value":"bag_pocket"}},{"kind":"Field","name":{"kind":"Name","value":"effect"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Type"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Location"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"region"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"games"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Gender"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"OtherEvolutionCriteria"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PokemonEvolutionChainFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Pokemon"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"evolves_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"evolves_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"evolves_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"evolves_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<PokemonEvolutionFragment, unknown>;
export const PokemonMovesFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PokemonMoves"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Pokemon"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"moves"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"game"},"value":{"kind":"Variable","name":{"kind":"Name","value":"game"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"accuracy"}},{"kind":"Field","name":{"kind":"Name","value":"power"}},{"kind":"Field","name":{"kind":"Name","value":"pp"}},{"kind":"Field","name":{"kind":"Name","value":"damage_class"}},{"kind":"Field","name":{"kind":"Name","value":"effect"}},{"kind":"Field","name":{"kind":"Name","value":"damage_class"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"type"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"learn_methods"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"method"}},{"kind":"Field","name":{"kind":"Name","value":"level_learned_at"}},{"kind":"Field","name":{"kind":"Name","value":"machine"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"machine_number"}},{"kind":"Field","name":{"kind":"Name","value":"item"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<PokemonMovesFragment, unknown>;
export const PokemonOverviewDetailsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PokemonOverviewDetails"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Pokemon"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"height"}},{"kind":"Field","name":{"kind":"Name","value":"weight"}},{"kind":"Field","name":{"kind":"Name","value":"genus"}},{"kind":"Field","name":{"kind":"Name","value":"abilities"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"is_hidden"}}]}},{"kind":"Field","name":{"kind":"Name","value":"egg_groups"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"gender_rate"}},{"kind":"Field","name":{"kind":"Name","value":"capture_rate"}},{"kind":"Field","name":{"kind":"Name","value":"growth_rate"}},{"kind":"Field","name":{"kind":"Name","value":"base_experience"}},{"kind":"Field","name":{"kind":"Name","value":"base_happiness"}},{"kind":"Field","name":{"kind":"Name","value":"pokedex_entries"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"game"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]} as unknown as DocumentNode<PokemonOverviewDetailsFragment, unknown>;
export const PokemonOverviewStatsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PokemonOverviewStats"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Pokemon"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"base_stats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hp"}},{"kind":"Field","name":{"kind":"Name","value":"attack"}},{"kind":"Field","name":{"kind":"Name","value":"defense"}},{"kind":"Field","name":{"kind":"Name","value":"special_attack"}},{"kind":"Field","name":{"kind":"Name","value":"special_defense"}},{"kind":"Field","name":{"kind":"Name","value":"speed"}}]}}]}}]} as unknown as DocumentNode<PokemonOverviewStatsFragment, unknown>;
export const PokemonTypeEffectivenessFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PokemonTypeEffectiveness"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Pokemon"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"types"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"double_damage_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"half_damage_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"no_damage_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]} as unknown as DocumentNode<PokemonTypeEffectivenessFragment, unknown>;
export const AddToPartyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"addToParty"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"trainerId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"pokemonId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"addPokemonToParty"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"trainerId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"trainerId"}}},{"kind":"Argument","name":{"kind":"Name","value":"pokemonId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"pokemonId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<AddToPartyMutation, AddToPartyMutationVariables>;
export const DeleteFromPartyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"deleteFromParty"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"trainerId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"pokemonId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"removePokemonFromParty"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"trainerId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"trainerId"}}},{"kind":"Argument","name":{"kind":"Name","value":"pokemonId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"pokemonId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}}]}}]}}]} as unknown as DocumentNode<DeleteFromPartyMutation, DeleteFromPartyMutationVariables>;
export const GetPartyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetParty"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"trainer"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"party"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"image"}}]}}]}}]}}]} as unknown as DocumentNode<GetPartyQuery, GetPartyQueryVariables>;
export const GetPokemonListDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetPokemonList"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"pageSize"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"filter"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Boolean"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"allPokemon"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"Argument","name":{"kind":"Name","value":"pageSize"},"value":{"kind":"Variable","name":{"kind":"Name","value":"pageSize"}}},{"kind":"Argument","name":{"kind":"Name","value":"filter"},"value":{"kind":"Variable","name":{"kind":"Name","value":"filter"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"nat_dex_num"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"types"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"dominant_color"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"light"}},{"kind":"Field","name":{"kind":"Name","value":"dark"}},{"kind":"Field","name":{"kind":"Name","value":"original"}}]}}]}}]}}]} as unknown as DocumentNode<GetPokemonListQuery, GetPokemonListQueryVariables>;
export const SearchPokemonListDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"SearchPokemonList"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"name"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"nat_dex_number"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"searchForPokemon"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"name"},"value":{"kind":"Variable","name":{"kind":"Name","value":"name"}}},{"kind":"Argument","name":{"kind":"Name","value":"nat_dex_number"},"value":{"kind":"Variable","name":{"kind":"Name","value":"nat_dex_number"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"nat_dex_num"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"is_default"}},{"kind":"Field","name":{"kind":"Name","value":"types"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"dominant_color"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"light"}},{"kind":"Field","name":{"kind":"Name","value":"dark"}},{"kind":"Field","name":{"kind":"Name","value":"original"}}]}}]}}]}}]} as unknown as DocumentNode<SearchPokemonListQuery, SearchPokemonListQueryVariables>;
export const GetSinglePokemonDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetSinglePokemon"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"game"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"prevId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"nextId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"pokemon"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"games"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"nat_dex_num"}},{"kind":"Field","name":{"kind":"Name","value":"types"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonBanner"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonOverviewDetails"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonOverviewStats"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonTypeEffectiveness"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolution"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonMoves"}},{"kind":"Field","name":{"kind":"Name","value":"dominant_color"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"light"}},{"kind":"Field","name":{"kind":"Name","value":"dark"}},{"kind":"Field","name":{"kind":"Name","value":"original"}}]}}]}},{"kind":"Field","alias":{"kind":"Name","value":"prevPokemon"},"name":{"kind":"Name","value":"pokemon"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"prevId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"nat_dex_num"}}]}},{"kind":"Field","alias":{"kind":"Name","value":"nextPokemon"},"name":{"kind":"Name","value":"pokemon"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"nextId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"nat_dex_num"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Pokemon"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"generation"}},{"kind":"Field","name":{"kind":"Name","value":"evolution_trigger"}},{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Move"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Item"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"cost"}},{"kind":"Field","name":{"kind":"Name","value":"bag_pocket"}},{"kind":"Field","name":{"kind":"Name","value":"effect"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Type"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Location"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"region"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"games"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Gender"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"OtherEvolutionCriteria"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolution_criteria_name"}},{"kind":"Field","name":{"kind":"Name","value":"value"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PokemonEvolutionChainFragment"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Pokemon"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"evolves_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"evolves_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"evolves_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"Field","name":{"kind":"Name","value":"evolves_to"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"evolves_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}}]}}]}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PokemonBanner"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Pokemon"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"nat_dex_num"}},{"kind":"Field","name":{"kind":"Name","value":"types"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PokemonOverviewDetails"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Pokemon"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"height"}},{"kind":"Field","name":{"kind":"Name","value":"weight"}},{"kind":"Field","name":{"kind":"Name","value":"genus"}},{"kind":"Field","name":{"kind":"Name","value":"abilities"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"is_hidden"}}]}},{"kind":"Field","name":{"kind":"Name","value":"egg_groups"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"gender_rate"}},{"kind":"Field","name":{"kind":"Name","value":"capture_rate"}},{"kind":"Field","name":{"kind":"Name","value":"growth_rate"}},{"kind":"Field","name":{"kind":"Name","value":"base_experience"}},{"kind":"Field","name":{"kind":"Name","value":"base_happiness"}},{"kind":"Field","name":{"kind":"Name","value":"pokedex_entries"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"game"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PokemonOverviewStats"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Pokemon"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"base_stats"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hp"}},{"kind":"Field","name":{"kind":"Name","value":"attack"}},{"kind":"Field","name":{"kind":"Name","value":"defense"}},{"kind":"Field","name":{"kind":"Name","value":"special_attack"}},{"kind":"Field","name":{"kind":"Name","value":"special_defense"}},{"kind":"Field","name":{"kind":"Name","value":"speed"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PokemonTypeEffectiveness"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Pokemon"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"types"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"double_damage_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"half_damage_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"no_damage_from"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PokemonEvolution"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Pokemon"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionDataFragment"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"PokemonEvolutionChainFragment"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PokemonMoves"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Pokemon"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"moves"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"game"},"value":{"kind":"Variable","name":{"kind":"Name","value":"game"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"accuracy"}},{"kind":"Field","name":{"kind":"Name","value":"power"}},{"kind":"Field","name":{"kind":"Name","value":"pp"}},{"kind":"Field","name":{"kind":"Name","value":"damage_class"}},{"kind":"Field","name":{"kind":"Name","value":"effect"}},{"kind":"Field","name":{"kind":"Name","value":"damage_class"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"type"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"learn_methods"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"method"}},{"kind":"Field","name":{"kind":"Name","value":"level_learned_at"}},{"kind":"Field","name":{"kind":"Name","value":"machine"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"machine_number"}},{"kind":"Field","name":{"kind":"Name","value":"item"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetSinglePokemonQuery, GetSinglePokemonQueryVariables>;
export const GetTrainerProfileDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetTrainerProfile"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"trainer"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"party"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"nat_dex_num"}},{"kind":"Field","name":{"kind":"Name","value":"dominant_color"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"light"}},{"kind":"Field","name":{"kind":"Name","value":"original"}},{"kind":"Field","name":{"kind":"Name","value":"dark"}}]}},{"kind":"Field","name":{"kind":"Name","value":"types"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]}}]}}]} as unknown as DocumentNode<GetTrainerProfileQuery, GetTrainerProfileQueryVariables>;
export const EditTrainerNameDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"editTrainerName"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"trainerId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"name"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"editTrainerName"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"trainerId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"trainerId"}}},{"kind":"Argument","name":{"kind":"Name","value":"name"},"value":{"kind":"Variable","name":{"kind":"Name","value":"name"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]} as unknown as DocumentNode<EditTrainerNameMutation, EditTrainerNameMutationVariables>;