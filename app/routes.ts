import { type RouteConfig, route } from "@react-router/dev/routes";

export default [
  route("/", "routes/home.tsx"),
  route("/pokemon", "routes/pokemon.tsx"),
  route("/pokemon/:pokemonId", "routes/pokemon.$pokemonId.tsx"),
  route("/trainer", "routes/trainer.tsx"),
] satisfies RouteConfig;
