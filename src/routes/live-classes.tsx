import { createFileRoute, Link } from "@tanstack/react-router";
import { images } from "@/lib/images";
import { PageBanner } from "@/components/site/PageBanner";

export const Route = createFileRoute("/live-classes")({
  head: () => ({
    meta: [
      { title: "Live Classes — Liberatory Learners" },
      { name: "description", content: "Join Liberatory Learners classes together in real time." },
      { property: "og:title", content: "Live Classes — Liberatory Learners" },
      { property: "og:description", content: "Join Liberatory Learners classes together in real time." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LiveClassesPage,
});

function LiveClassesPage() {
  return (
    <>
      <PageBanner title="Live Classes" image={images.clouds} />
      <p className="mx-auto mt-12 max-w-2xl px-4 text-center text-lg">Join Liberatory Learners classes together in real time.</p>
      <section className="mx-auto mt-8 max-w-2xl px-4 text-center"><p>For the most up-to-date information and to register for our courses, please visit our Sawyer page using the provided link!</p><Link to="/sign-up" className="mt-6 inline-block rounded-full border-2 border-border bg-secondary px-8 py-3 font-bold">Sign Up With Sawyer</Link></section>
    </>
  );
}
