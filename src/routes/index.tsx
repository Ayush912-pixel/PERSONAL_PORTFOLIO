import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ayush Agarwal — CS Student & Aspiring Software Developer" },
      {
        name: "description",
        content:
          "Portfolio of Ayush Agarwal, a second-year B.Tech Computer Science student at Galgotias University interested in software development and backend fundamentals.",
      },
      { property: "og:title", content: "Ayush Agarwal — CS Student & Aspiring Software Developer" },
      {
        property: "og:description",
        content:
          "Explore Ayush Agarwal's education, technical skills, projects, certifications, and resume.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});