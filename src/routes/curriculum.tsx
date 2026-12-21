import { createFileRoute } from "@tanstack/react-router";
import { images } from "@/lib/images";
import { courses } from "@/lib/curriculum";
import { PageBanner } from "@/components/site/PageBanner";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/curriculum")({
  head: () => ({
    meta: [
      { title: "Curriculum — Liberatory Learners" },
      { name: "description", content: "Minecraft classes: Plastic Museum, Amazing Animals, Advanced Architecture, Interactive Stories and Building Utopia." },
      { property: "og:title", content: "Curriculum — Liberatory Learners" },
      { property: "og:description", content: "Week-by-week outlines of our interdisciplinary Minecraft classes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Curriculum,
});

function Curriculum() {
  return (
    <>
      <PageBanner title="Curriculum" kicker="Minecraft Classes" image={images.clouds} />
      <nav className="mx-auto mt-12 flex max-w-5xl flex-wrap justify-center gap-2 px-4" aria-label="Classes">
        {courses.map((c, i) => (
          <a key={c.title} href={`#course-${i}`} className="rounded-full border-2 border-border bg-card px-4 py-1.5 text-sm font-semibold hover:bg-secondary">
            {c.title}
          </a>
        ))}
      </nav>
      {courses.map((c, i) => (
        <section key={c.title} id={`course-${i}`} className="mx-auto mt-16 max-w-4xl scroll-mt-28 px-4">
          <h2 className="font-display text-4xl font-bold">{c.title}</h2>
          {c.intro.map((p) => (
            <p key={p.slice(0, 30)} className="mt-4 text-lg leading-relaxed">{p}</p>
          ))}
          <Accordion type="multiple" className="mt-8 overflow-hidden rounded-3xl border-2 border-border bg-card">
            {c.weeks.map((w, j) => (
              <AccordionItem key={w.title} value={String(j)} className="border-border px-6">
                <AccordionTrigger className="gap-4 text-left">
                  <span className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
                    <span className="rounded-full bg-secondary px-3 py-0.5 text-xs font-bold whitespace-nowrap">{w.week}</span>
                    <span className="font-display text-lg font-semibold">{w.title}</span>
                  </span>
                </AccordionTrigger>
                {w.desc && <AccordionContent className="text-base leading-relaxed">{w.desc}</AccordionContent>}
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      ))}
    </>
  );
}
