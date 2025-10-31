import cn from "../utils/cn";
import { CirclePlus } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "~/components/ui/tooltip";

export default function AddToPartyButton({
  pokemonName,
  ...rest
}: { pokemonName: string } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          aria-label={`Add ${pokemonName} to party`}
          className={cn(
            "w-[30px] h-[30px] hover:scale-110 transform transition-transform duration-200 hover:cursor-pointer",
            rest?.className
          )}
          {...rest}
        >
          <CirclePlus className="w-full h-full text-gray-500 fill-white" />
        </button>
      </TooltipTrigger>
      <TooltipContent>Add {pokemonName} to party</TooltipContent>
    </Tooltip>
  );
}
