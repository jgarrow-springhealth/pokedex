import {
  useMutation,
  useQueryClient,
  type UseMutationOptions,
} from "@tanstack/react-query";
import { gql } from "~/__generated__/gql";
import { graphqlClient } from "~/lib/graphql-client";
import type {
  AddToPartyMutation,
  MutationAddPokemonToPartyArgs,
} from "~/__generated__/gql/graphql";

export const ADD_POKEMON_TO_PARTY = gql(`
  mutation addToParty($trainerId: Int!, $pokemonId: Int!) {
    addPokemonToParty(trainerId: $trainerId, pokemonId: $pokemonId) {
      id
    }
  }
`);

export const useAddPokemonToParty = (
  trainerId: number,
  currentPartyLength: number
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (queryVariables: MutationAddPokemonToPartyArgs) => {
      if (currentPartyLength < 6) {
        return graphqlClient.request(ADD_POKEMON_TO_PARTY, queryVariables);
      }
      return null;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["party", trainerId],
      });
      await queryClient.invalidateQueries({
        queryKey: ["trainer", trainerId],
      });
    },
  });
};
