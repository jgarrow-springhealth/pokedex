import { gql } from "~/__generated__/gql";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router";
import { TRAINER_ID } from "~/components/party-sidebar";
import { graphqlClient } from "~/lib/graphql-client";
import { CircleMinus, Pencil, PencilOff, Save, ArrowLeft } from "lucide-react";
import { useDeleteFromParty } from "~/graphql/mutations/delete-pokemon-from-party";
import PokemonCard from "~/components/pokemon-card";
import type { Route } from "./+types/trainer";
import type {
  GetTrainerProfileQueryVariables,
  MutationEditTrainerNameArgs,
} from "~/__generated__/gql/graphql";

const GET_TRAINER_PROFILE = gql(`
  query GetTrainerProfile($id: Int!) {
    trainer(id: $id) {
      id
      name
      party {
        id
        name
        image
        nat_dex_num
        dominant_color {
          light
          original
          dark
        }
        types {
          id
          name
        }
      }
    }
  }    
`);

const EDIT_TRAINER_NAME = gql(`
  mutation editTrainerName($trainerId: Int!, $name: String!) {
    editTrainerName(trainerId: $trainerId, name: $name) {
      id
      name
    }
  }
`);

const useGetTrainerProfile = (
  queryVariables: GetTrainerProfileQueryVariables
) => {
  return useQuery({
    queryKey: ["trainer", TRAINER_ID],
    queryFn: async () =>
      graphqlClient.request(GET_TRAINER_PROFILE, queryVariables),
  });
};

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Trainer Page" },
    { name: "description", content: "Trainer information" },
  ];
}

export default function TrainerPage() {
  const [updatedName, setUpdatedName] = useState("");
  const [isEditTrainerMode, setIsEditTrainerMode] = useState(false);
  const [isEditPartyMode, setIsEditPartyMode] = useState(false);
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useGetTrainerProfile({ id: TRAINER_ID });
  const { mutate: deleteFromParty } = useDeleteFromParty(TRAINER_ID);

  const { mutate: editTrainerName } = useMutation({
    mutationFn: async (queryVariables: MutationEditTrainerNameArgs) =>
      graphqlClient.request(EDIT_TRAINER_NAME, queryVariables),
    onSuccess: async () => {
      setIsEditTrainerMode(false);
      setUpdatedName("");
      await queryClient.invalidateQueries({
        queryKey: ["trainer", TRAINER_ID],
      });
    },
  });

  if (isLoading) return <p>Loading...</p>;

  if (error) return <p>Error: {error.message}</p>;

  if (data?.trainer) {
    const { trainer } = data;

    const handleEditTrainerToggle = () => {
      if (isEditTrainerMode) {
        // Call the mutation with the updated name when toggling off the edit mode
        editTrainerName({
          trainerId: TRAINER_ID,
          name: updatedName,
        });
      }
      setIsEditTrainerMode((prev) => !prev);
    };

    return (
      <div className="my-8 mx-auto w-full max-w-[1000px] space-y-12">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Pokédex</span>
          </Link>
        </div>
        <h1 className="text-3xl font-semibold">Trainer</h1>
        <section className="relative flex items-center rounded-lg space-y-3 space-x-6 py-4 px-3">
          <button
            onClick={() => {
              handleEditTrainerToggle();
            }}
            className="text-sm absolute flex flex-col space-y-3 items-center top-0 right-0 p-2 rounded-full hover:scale-110 hover:shadow-md transform transition-transform duration-200"
            aria-label={
              isEditTrainerMode ? "Done editing trainer" : "Edit trainer"
            }
          >
            {isEditTrainerMode ? (
              <Save className="w-6 h-6" />
            ) : (
              <Pencil className="w-6 h-6" />
            )}
          </button>

          <div className="w-[125px] h-[125px] rounded-full overflow-hidden ">
            <img
              src="https://static.wixstatic.com/media/2a44af_326b425cd93d436e885ba47fe78d1be5~mv2.jpg/v1/fill/w_558,h_485,al_c,lg_1,q_80,enc_auto/2a44af_326b425cd93d436e885ba47fe78d1be5~mv2.jpg"
              alt="Nessa"
              className="w-full h-full "
            />
          </div>
          <div className="text-2xl font-semibold">
            {isEditTrainerMode ? (
              <label>
                Name:
                <input
                  type="text"
                  defaultValue={trainer.name ?? ""}
                  onChange={(e) => setUpdatedName(e.target.value)}
                  className="border-2 rounded-md ml-3 p-2 font-normal"
                />
              </label>
            ) : (
              trainer.name
            )}
          </div>
        </section>
        <hr />
        <section className="relative rounded-lg space-y-3 py-4 px-3">
          <button
            aria-label={isEditPartyMode ? "Done editing party" : "Edit party"}
            onClick={() => setIsEditPartyMode((prev) => !prev)}
            className="text-sm absolute flex flex-col space-y-3 items-center top-0 right-0 p-2 rounded-full hover:scale-110 hover:shadow-md transform transition-transform duration-200"
          >
            {isEditPartyMode ? (
              <PencilOff className="w-6 h-6" />
            ) : (
              <Pencil className="w-6 h-6" />
            )}
          </button>

          <h2 className="text-2xl font-semibold">Party</h2>
          {Array.isArray(trainer?.party) && trainer?.party.length ? (
            <ul className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
              {trainer.party.map((pokemon, index) => {
                return (
                  <li key={`${pokemon?.id}-${index}`} className="relative">
                    {isEditPartyMode ? (
                      <button
                        onClick={() => {
                          if (pokemon?.id) {
                            console.log("deleting pokemon", pokemon.id);
                            deleteFromParty({
                              trainerId: TRAINER_ID,
                              pokemonId: pokemon.id,
                            });
                          }
                        }}
                        className="absolute top-[6px] left-[6px] w-[30px] h-[30px] rounded-full hover:scale-110 hover:shadow-md transform transition-transform duration-200 z-20"
                      >
                        <CircleMinus className="w-full h-full text-gray-500 fill-white" />
                      </button>
                    ) : null}

                    <PokemonCard
                      pokemon={pokemon as any}
                      trainerParty={trainer.party}
                      shouldShowPartyIndicatorButton={false}
                    />
                  </li>
                );
              })}
            </ul>
          ) : (
            <p>No Pokemon in party</p>
          )}
        </section>
      </div>
    );
  }
}
