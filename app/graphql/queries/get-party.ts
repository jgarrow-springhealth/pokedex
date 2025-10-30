import { useQuery } from "@tanstack/react-query";
import { gql } from "~/__generated__/gql";
import { graphqlClient } from "~/lib/graphql-client";
import type { GetPartyQueryVariables } from "~/__generated__/gql/graphql";

export const GET_PARTY = gql(`
  query GetParty($id: Int!) {
    trainer(id: $id) {
      id
      name
      party {
        id
        image
      }
    }
  }
`);

export const useGetParty = (queryVariables: GetPartyQueryVariables) => {
  return useQuery({
    queryKey: ["party", queryVariables.id],
    queryFn: async () => graphqlClient.request(GET_PARTY, queryVariables),
  });
};
