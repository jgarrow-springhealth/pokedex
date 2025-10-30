import type { Route } from "./+types/trainer";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Trainer Page" },
    { name: "description", content: "Trainer information" },
  ];
}

export default function TrainerPage() {
  return (
    <div>
      <h1>Trainer Page</h1>
      {/* Add your trainer content here */}
    </div>
  );
}

