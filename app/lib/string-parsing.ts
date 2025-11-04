export function replaceHyphensWithSpaces(str: string) {
  return str.replace(/-/g, " ") ?? "";
}

export function replaceUnderscoresWithSpaces(str: string) {
  return str.replace(/_/g, " ") ?? "";
}

export function capitalizeFirstLetter(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function capitalizeWords(str: string) {
  return str.split(" ").map(capitalizeFirstLetter).join(" ");
}

export function formatPokemonName(name: string) {
  if (name === "Nidoran F") return "Nidoran ♀";
  if (name === "Nidoran M") return "Nidoran ♂";
  return capitalizeFirstLetter(replaceHyphensWithSpaces(name));
}