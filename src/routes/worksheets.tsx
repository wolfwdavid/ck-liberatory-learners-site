import { createFileRoute } from "@tanstack/react-router";
import { images } from "@/lib/images";
import { ComingSoon, PageBanner } from "@/components/site/PageBanner";

export const Route = createFileRoute("/worksheets")({
  head: () => ({
    meta: [
      { title: "Worksheets — Liberatory Learners" },
      { name: "description", content: "Downloadable Liberatory Learners worksheets to keep exploring at home." },
      { property: "og:title", content: "Worksheets — Liberatory Learners" },
      { property: "og:description", content: "Downloadable Liberatory Learners worksheets to keep exploring at home." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorksheetsPage,
});

function WorksheetsPage() {
  return (
    <>
      <PageBanner title="Worksheets" image={images.collage} />
      <p className="mx-auto mt-12 max-w-2xl px-4 text-center text-lg">Downloadable Liberatory Learners worksheets to keep exploring at home.</p>
      <ComingSoon what="worksheets" />
    </>
  );
}
