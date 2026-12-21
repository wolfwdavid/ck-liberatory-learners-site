import { createFileRoute } from "@tanstack/react-router";
import { images } from "@/lib/images";
import { ComingSoon, PageBanner } from "@/components/site/PageBanner";

export const Route = createFileRoute("/recorded-classes")({
  head: () => ({
    meta: [
      { title: "Recorded Classes — Liberatory Learners" },
      { name: "description", content: "Watch Liberatory Learners classes at your own pace." },
      { property: "og:title", content: "Recorded Classes — Liberatory Learners" },
      { property: "og:description", content: "Watch Liberatory Learners classes at your own pace." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RecordedClassesPage,
});

function RecordedClassesPage() {
  return (
    <>
      <PageBanner title="Recorded Classes" image={images.swirl} />
      <p className="mx-auto mt-12 max-w-2xl px-4 text-center text-lg">Watch Liberatory Learners classes at your own pace.</p>
      <ComingSoon what="recorded classes" />
    </>
  );
}
