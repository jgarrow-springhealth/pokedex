import { useMutation, useQueryClient } from "@tanstack/react-query";
import { gql } from "~/__generated__/gql";
import { graphqlClient } from "~/lib/graphql-client";
import type { MutationRemovePokemonFromPartyArgs } from "~/__generated__/gql/graphql";

export const DELETE_FROM_PARTY = gql(`
  mutation deleteFromParty($trainerId: Int!, $pokemonId: Int!) {
    removePokemonFromParty(trainerId: $trainerId, pokemonId: $pokemonId) {
      id
    }
  }
`);

export const useDeleteFromParty = (
  queryVariables: MutationRemovePokemonFromPartyArgs
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["delete-from-party", queryVariables],
    mutationFn: async () =>
      graphqlClient.request(DELETE_FROM_PARTY, queryVariables),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["party", queryVariables.trainerId],
      });
    },
  });
};
