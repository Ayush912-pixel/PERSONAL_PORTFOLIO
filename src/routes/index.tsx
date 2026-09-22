import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ayush Agarwal — Computer Science Student Portfolio" },
      {
        name: "description",
        content: "Portfolio of a second-year BTech Computer Science student interested in software and web development.",
      },
      { property: "og:title", content: "Ayush Agarwal — Computer Science Student Portfolio" },
      {
        property: "og:description",
        content: "Explore my skills, projects, education, certificates, and resume for internship opportunities.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});