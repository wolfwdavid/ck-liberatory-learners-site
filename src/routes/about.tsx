import { createFileRoute } from "@tanstack/react-router";
import { images } from "@/lib/images";
import { PageBanner } from "@/components/site/PageBanner";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Liberatory Learners" },
      { name: "description", content: "Meet founder Ms. Hannah and learn the methodology, mission and philosophy behind Liberatory Learners." },
      { property: "og:title", content: "About — Liberatory Learners" },
      { property: "og:description", content: "Mixed ages, positive atmosphere, playful learning." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const sections = [
  {
    kicker: "Our Methodology",
    title: "Investigating who we are is the first step to solving systemic problems",
    body: [
      "Lead by Paulo Freire’s teaching from in his international bestseller, “Pedagogy of the Oppressed,”, Hannah Yukon urges the student to investigate their natural talents by exploring their personal story beyond geography and cultural history. By celebrating vulnerabilities, one is able to delve into the deeper parts of themselves that often hold unique perspectives that could be vital pieces of the puzzle that we are focused on solving.",
    ],
  },
  {
    kicker: "Our Mission",
    title: "Ready, Set, Go",
    body: ["We have an opportunity to turn things around. The time is right now. The world needs your love, spirit, ideas, imagination, and care."],
  },
  {
    kicker: "Our Philosophy",
    title: "Mixed Ages, Positive Atmosphere, Playful Learning",
    body: [
      "This space has been created for change makers. It was conceived for those who are called towards creating lasting positive impact within themselves, their community and the world.",
      "With over 10 years of teaching experience, I have found that some of the most rewarding classes have involved students from different ages learning simultaneously, where knowledge is not stored away under the assumption that someone who is 9 “won’t get it”. This often keeps children contained within boundaries that limit their potential. When information is shared in a way that allows for different perspectives to shine through, learning becomes a navigational game of understanding and acceptance.",
      "Being exposed to different age groups while learning about self increases moments of reflexivity; a vital component for our future leaders. When a 3rd grader teaches an 8th grader how to “make it stop raining forever” or how to “make a mine cart from scratch”, the art of teaching incites inter-generational teamwork. This way of learning develops skills that travel beyond the classroom. This is not regular school. However, there are principles behind attendance. The success of each class depends on each students willingness to share and reflect in an honest, accepting, and peaceful manner with respect to one’s identity.",
      "Liberatory Learners does not tolerate violence of any kind. Students who violate our request will be invited for a parent/guardian sit-in session where we examine general behavior and discuss strategies for future participation.",
    ],
  },
];

function About() {
  return (
    <>
      <PageBanner title="About" image={images.swirl} />
      <section className="mx-auto mt-20 grid max-w-6xl items-center gap-10 px-4 md:grid-cols-[280px_minmax(0,1fr)]">
        <img src={images.founder} alt="Ms. Hannah" className="mx-auto w-64 rounded-full border-2 border-border bg-secondary" />
        <div>
          <p className="text-sm font-bold tracking-widest text-accent uppercase">The Founder</p>
          <h2 className="mt-2 font-display text-4xl font-bold">Ms. Hannah</h2>
          <p className="mt-4 text-lg leading-relaxed">
            Born in New Zealand and raised in Singapore, Chiu-Yi Anna Hannah Ezra Yukon creates filmic narratives, theatrical comedic absurdist plays, interactive games that challenge the inter-connectivity between lineage, knowledge and creation. Folk music about vegan food and aliens, her work swirls around entangling capitalism and its hold on the subconscious in relation to building intimacy and vulnerability between strangers. She received an MFA in Writing from Pratt Institute and an MA in Community Development and Planning from Clark University where she also completed her B.A in Theatre Arts and Women and Gender Studies. She is the founder of tittiesforchange, The Research Hub for Utopian Ideas and the founder and CEO of Liberatory Learners, an interdisciplinary international Minecraft school. She currently resides in Brooklyn, New York with her roommates and cat, Micah. You can find out more about her work at{" "}
            <a href="https://www.cosmickitty.space" className="font-semibold underline" target="_blank" rel="noreferrer">www.cosmickitty.space</a>.
          </p>
        </div>
      </section>
      {sections.map((s, i) => (
        <section key={s.kicker} className="mx-auto mt-16 max-w-4xl px-4">
          <div className={`rounded-3xl border-2 border-border p-8 sm:p-12 ${i % 2 ? "bg-secondary" : "bg-card"}`}>
            <p className="text-sm font-bold tracking-widest text-accent uppercase">{s.kicker}</p>
            <h2 className="mt-2 font-display text-3xl font-bold">{s.title}</h2>
            {s.body.map((p) => (
              <p key={p.slice(0, 20)} className="mt-4 text-lg leading-relaxed">{p}</p>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
