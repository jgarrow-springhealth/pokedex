/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  fragment PokemonBanner on Pokemon {\n    id\n    name\n    image\n    nat_dex_num\n    types {\n      id\n      name\n    }\n  }\n": typeof types.PokemonBannerFragmentDoc,
    "\n  fragment PokemonOverviewDetails on Pokemon {\n    height\n    weight\n    genus\n    abilities {\n      id\n      name\n      is_hidden\n    }\n    egg_groups {\n      id\n      name\n    }\n    gender_rate\n    capture_rate\n    growth_rate\n    base_experience\n    base_happiness\n  }\n": typeof types.PokemonOverviewDetailsFragmentDoc,
    "\n  fragment PokemonOverviewStats on Pokemon {\n    base_stats {\n      hp\n      attack\n      defense\n      special_attack\n      special_defense\n      speed\n    }\n  }\n": typeof types.PokemonOverviewStatsFragmentDoc,
    "\n  fragment PokemonTypeEffectiveness on Pokemon {\n    name\n    types {\n      id\n      name\n      double_damage_from {\n        name\n      }\n      half_damage_from {\n        name\n      }\n      no_damage_from {\n        name\n      }\n    }\n  }\n": typeof types.PokemonTypeEffectivenessFragmentDoc,
    "\n  mutation addToParty($trainerId: Int!, $pokemonId: Int!) {\n    addPokemonToParty(trainerId: $trainerId, pokemonId: $pokemonId) {\n      id\n    }\n  }\n": typeof types.AddToPartyDocument,
    "\n  mutation deleteFromParty($trainerId: Int!, $pokemonId: Int!) {\n    removePokemonFromParty(trainerId: $trainerId, pokemonId: $pokemonId) {\n      id\n    }\n  }\n": typeof types.DeleteFromPartyDocument,
    "\n  query GetParty($id: Int!) {\n    trainer(id: $id) {\n      id\n      name\n      party {\n        id\n        image\n      }\n    }\n  }\n": typeof types.GetPartyDocument,
    "\n  query GetPokemonList($page: Int, $pageSize: Int, $filter: Boolean) {\n    allPokemon(page: $page, pageSize: $pageSize, filter: $filter) {\n      id\n      name\n      nat_dex_num\n      image\n      types {\n        id\n        name\n      }\n      dominant_color {\n        light\n        dark\n        original\n      }\n    }\n  }\n": typeof types.GetPokemonListDocument,
    "\n  query SearchPokemonList($name: String, $nat_dex_number: Int) {\n    searchForPokemon(name: $name, nat_dex_number: $nat_dex_number) {\n      id\n      name\n      nat_dex_num\n      image\n      is_default\n      types {\n        id\n        name\n      }\n      dominant_color {\n        light\n        dark\n        original\n      }\n    }\n  }  \n": typeof types.SearchPokemonListDocument,
    "\n  query GetSinglePokemon($id: Int!) {\n    pokemon(id: $id) {\n      id\n      name\n      image\n      ...PokemonBanner\n      ...PokemonOverviewDetails\n      ...PokemonOverviewStats\n      ...PokemonTypeEffectiveness\n      dominant_color {\n        light\n        dark\n        original\n      }\n    }\n  }\n": typeof types.GetSinglePokemonDocument,
    "\n  query GetTrainerProfile($id: Int!) {\n    trainer(id: $id) {\n      id\n      name\n      party {\n        id\n        name\n        image\n      }\n    }\n  }    \n": typeof types.GetTrainerProfileDocument,
    "\n  mutation editTrainerName($trainerId: Int!, $name: String!) {\n    editTrainerName(trainerId: $trainerId, name: $name) {\n      id\n      name\n    }\n  }\n": typeof types.EditTrainerNameDocument,
};
const documents: Documents = {
    "\n  fragment PokemonBanner on Pokemon {\n    id\n    name\n    image\n    nat_dex_num\n    types {\n      id\n      name\n    }\n  }\n": types.PokemonBannerFragmentDoc,
    "\n  fragment PokemonOverviewDetails on Pokemon {\n    height\n    weight\n    genus\n    abilities {\n      id\n      name\n      is_hidden\n    }\n    egg_groups {\n      id\n      name\n    }\n    gender_rate\n    capture_rate\n    growth_rate\n    base_experience\n    base_happiness\n  }\n": types.PokemonOverviewDetailsFragmentDoc,
    "\n  fragment PokemonOverviewStats on Pokemon {\n    base_stats {\n      hp\n      attack\n      defense\n      special_attack\n      special_defense\n      speed\n    }\n  }\n": types.PokemonOverviewStatsFragmentDoc,
    "\n  fragment PokemonTypeEffectiveness on Pokemon {\n    name\n    types {\n      id\n      name\n      double_damage_from {\n        name\n      }\n      half_damage_from {\n        name\n      }\n      no_damage_from {\n        name\n      }\n    }\n  }\n": types.PokemonTypeEffectivenessFragmentDoc,
    "\n  mutation addToParty($trainerId: Int!, $pokemonId: Int!) {\n    addPokemonToParty(trainerId: $trainerId, pokemonId: $pokemonId) {\n      id\n    }\n  }\n": types.AddToPartyDocument,
    "\n  mutation deleteFromParty($trainerId: Int!, $pokemonId: Int!) {\n    removePokemonFromParty(trainerId: $trainerId, pokemonId: $pokemonId) {\n      id\n    }\n  }\n": types.DeleteFromPartyDocument,
    "\n  query GetParty($id: Int!) {\n    trainer(id: $id) {\n      id\n      name\n      party {\n        id\n        image\n      }\n    }\n  }\n": types.GetPartyDocument,
    "\n  query GetPokemonList($page: Int, $pageSize: Int, $filter: Boolean) {\n    allPokemon(page: $page, pageSize: $pageSize, filter: $filter) {\n      id\n      name\n      nat_dex_num\n      image\n      types {\n        id\n        name\n      }\n      dominant_color {\n        light\n        dark\n        original\n      }\n    }\n  }\n": types.GetPokemonListDocument,
    "\n  query SearchPokemonList($name: String, $nat_dex_number: Int) {\n    searchForPokemon(name: $name, nat_dex_number: $nat_dex_number) {\n      id\n      name\n      nat_dex_num\n      image\n      is_default\n      types {\n        id\n        name\n      }\n      dominant_color {\n        light\n        dark\n        original\n      }\n    }\n  }  \n": types.SearchPokemonListDocument,
    "\n  query GetSinglePokemon($id: Int!) {\n    pokemon(id: $id) {\n      id\n      name\n      image\n      ...PokemonBanner\n      ...PokemonOverviewDetails\n      ...PokemonOverviewStats\n      ...PokemonTypeEffectiveness\n      dominant_color {\n        light\n        dark\n        original\n      }\n    }\n  }\n": types.GetSinglePokemonDocument,
    "\n  query GetTrainerProfile($id: Int!) {\n    trainer(id: $id) {\n      id\n      name\n      party {\n        id\n        name\n        image\n      }\n    }\n  }    \n": types.GetTrainerProfileDocument,
    "\n  mutation editTrainerName($trainerId: Int!, $name: String!) {\n    editTrainerName(trainerId: $trainerId, name: $name) {\n      id\n      name\n    }\n  }\n": types.EditTrainerNameDocument,
};

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = gql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function gql(source: string): unknown;

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment PokemonBanner on Pokemon {\n    id\n    name\n    image\n    nat_dex_num\n    types {\n      id\n      name\n    }\n  }\n"): (typeof documents)["\n  fragment PokemonBanner on Pokemon {\n    id\n    name\n    image\n    nat_dex_num\n    types {\n      id\n      name\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment PokemonOverviewDetails on Pokemon {\n    height\n    weight\n    genus\n    abilities {\n      id\n      name\n      is_hidden\n    }\n    egg_groups {\n      id\n      name\n    }\n    gender_rate\n    capture_rate\n    growth_rate\n    base_experience\n    base_happiness\n  }\n"): (typeof documents)["\n  fragment PokemonOverviewDetails on Pokemon {\n    height\n    weight\n    genus\n    abilities {\n      id\n      name\n      is_hidden\n    }\n    egg_groups {\n      id\n      name\n    }\n    gender_rate\n    capture_rate\n    growth_rate\n    base_experience\n    base_happiness\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment PokemonOverviewStats on Pokemon {\n    base_stats {\n      hp\n      attack\n      defense\n      special_attack\n      special_defense\n      speed\n    }\n  }\n"): (typeof documents)["\n  fragment PokemonOverviewStats on Pokemon {\n    base_stats {\n      hp\n      attack\n      defense\n      special_attack\n      special_defense\n      speed\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment PokemonTypeEffectiveness on Pokemon {\n    name\n    types {\n      id\n      name\n      double_damage_from {\n        name\n      }\n      half_damage_from {\n        name\n      }\n      no_damage_from {\n        name\n      }\n    }\n  }\n"): (typeof documents)["\n  fragment PokemonTypeEffectiveness on Pokemon {\n    name\n    types {\n      id\n      name\n      double_damage_from {\n        name\n      }\n      half_damage_from {\n        name\n      }\n      no_damage_from {\n        name\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation addToParty($trainerId: Int!, $pokemonId: Int!) {\n    addPokemonToParty(trainerId: $trainerId, pokemonId: $pokemonId) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation addToParty($trainerId: Int!, $pokemonId: Int!) {\n    addPokemonToParty(trainerId: $trainerId, pokemonId: $pokemonId) {\n      id\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation deleteFromParty($trainerId: Int!, $pokemonId: Int!) {\n    removePokemonFromParty(trainerId: $trainerId, pokemonId: $pokemonId) {\n      id\n    }\n  }\n"): (typeof documents)["\n  mutation deleteFromParty($trainerId: Int!, $pokemonId: Int!) {\n    removePokemonFromParty(trainerId: $trainerId, pokemonId: $pokemonId) {\n      id\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetParty($id: Int!) {\n    trainer(id: $id) {\n      id\n      name\n      party {\n        id\n        image\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetParty($id: Int!) {\n    trainer(id: $id) {\n      id\n      name\n      party {\n        id\n        image\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetPokemonList($page: Int, $pageSize: Int, $filter: Boolean) {\n    allPokemon(page: $page, pageSize: $pageSize, filter: $filter) {\n      id\n      name\n      nat_dex_num\n      image\n      types {\n        id\n        name\n      }\n      dominant_color {\n        light\n        dark\n        original\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetPokemonList($page: Int, $pageSize: Int, $filter: Boolean) {\n    allPokemon(page: $page, pageSize: $pageSize, filter: $filter) {\n      id\n      name\n      nat_dex_num\n      image\n      types {\n        id\n        name\n      }\n      dominant_color {\n        light\n        dark\n        original\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query SearchPokemonList($name: String, $nat_dex_number: Int) {\n    searchForPokemon(name: $name, nat_dex_number: $nat_dex_number) {\n      id\n      name\n      nat_dex_num\n      image\n      is_default\n      types {\n        id\n        name\n      }\n      dominant_color {\n        light\n        dark\n        original\n      }\n    }\n  }  \n"): (typeof documents)["\n  query SearchPokemonList($name: String, $nat_dex_number: Int) {\n    searchForPokemon(name: $name, nat_dex_number: $nat_dex_number) {\n      id\n      name\n      nat_dex_num\n      image\n      is_default\n      types {\n        id\n        name\n      }\n      dominant_color {\n        light\n        dark\n        original\n      }\n    }\n  }  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetSinglePokemon($id: Int!) {\n    pokemon(id: $id) {\n      id\n      name\n      image\n      ...PokemonBanner\n      ...PokemonOverviewDetails\n      ...PokemonOverviewStats\n      ...PokemonTypeEffectiveness\n      dominant_color {\n        light\n        dark\n        original\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetSinglePokemon($id: Int!) {\n    pokemon(id: $id) {\n      id\n      name\n      image\n      ...PokemonBanner\n      ...PokemonOverviewDetails\n      ...PokemonOverviewStats\n      ...PokemonTypeEffectiveness\n      dominant_color {\n        light\n        dark\n        original\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetTrainerProfile($id: Int!) {\n    trainer(id: $id) {\n      id\n      name\n      party {\n        id\n        name\n        image\n      }\n    }\n  }    \n"): (typeof documents)["\n  query GetTrainerProfile($id: Int!) {\n    trainer(id: $id) {\n      id\n      name\n      party {\n        id\n        name\n        image\n      }\n    }\n  }    \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation editTrainerName($trainerId: Int!, $name: String!) {\n    editTrainerName(trainerId: $trainerId, name: $name) {\n      id\n      name\n    }\n  }\n"): (typeof documents)["\n  mutation editTrainerName($trainerId: Int!, $name: String!) {\n    editTrainerName(trainerId: $trainerId, name: $name) {\n      id\n      name\n    }\n  }\n"];

export function gql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;