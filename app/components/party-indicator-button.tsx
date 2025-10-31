import { CircleMinus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDeleteFromParty } from "~/graphql/mutations/delete-pokemon-from-party";
import cn from "~/utils/cn";
import { TRAINER_ID } from "./party-sidebar";
import OutlinedPokeball from "./outlined-pokeball";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "~/components/ui/tooltip";

export default function InPartyIndicatorButton({
  pokemonName,
  pokemonId,
  ...rest
}: {
  pokemonName: string;
  pokemonId: number;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { mutate: deleteFromParty } = useDeleteFromParty(TRAINER_ID);

  const [showDeleteButton, setShowDeleteButton] = useState(false);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const toggle = () => setShowDeleteButton((prev) => !prev);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node) &&
        showDeleteButton
      ) {
        setShowDeleteButton(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDeleteButton]);

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          ref={buttonRef}
          className={cn(
            "w-[30px] h-[30px] relative hover:scale-110 hover:cursor-pointer transform transition-transform duration-200",
            rest?.className
          )}
          aria-label={
            showDeleteButton
              ? `Remove ${pokemonName} from your party`
              : `${pokemonName} is in your party. Click to show delete button`
          }
          onClick={() => {
            if (showDeleteButton) {
              deleteFromParty({
                trainerId: TRAINER_ID,
                pokemonId: pokemonId,
              });
            } else {
              toggle();
            }
          }}
          {...rest}
        >
          <div
            className={cn(
              "absolute inset-0",
              showDeleteButton ? "flip-animation flip" : "flip-animation"
            )}
          >
            <OutlinedPokeball
              className="w-full h-full absolute"
              style={{
                backfaceVisibility: "hidden",
              }}
            />
            <CircleMinus
              className="w-full h-full text-gray-500 fill-white absolute"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
            />
          </div>
        </button>
      </TooltipTrigger>
      <TooltipContent>
        {showDeleteButton
          ? `Remove ${pokemonName} from your party`
          : `${pokemonName} is in your party. Click to show delete button`}
      </TooltipContent>
    </Tooltip>
  );
}
