import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hanif Food & Caterers | Wedding Catering in Karachi" },
      {
        name: "description",
        content:
          "Premier Karachi wedding caterer. Baraat, Valima, Nikah, Mehndi, and private events for 225 to 1,000+ guests. Atif Hanif, Laloo Khait, Liaquatabad.",
      },
    ],
  }),
  component: HomePage,
});
