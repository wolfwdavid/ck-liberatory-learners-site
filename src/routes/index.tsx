import { createFileRoute, Link } from "@tanstack/react-router";
import { Box, Clapperboard, Footprints, Lightbulb, Library, Music, UtensilsCrossed } from "lucide-react";
import { images } from "@/lib/images";
import { ContactForm } from "@/components/site/ContactForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Liberatory Learners — Your Interdisciplinary Playground" },
      { name: "description", content: "A space for interdisciplinary play where each student investigates their own curiosities about the world." },
      { property: "og:title", content: "Liberatory Learners — Your Interdisciplinary Playground" },
      { property: "og:description", content: "Minecraft, vegan culinary arts, literacy, movement, film, creative thinking and music classes for playful minds." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const subjects = [
  { icon: Box, label: "Minecraft", color: "bg-leaf" },
  { icon: UtensilsCrossed, label: "Vegan Culinary Arts", color: "bg-accent" },
  { icon: Library, label: "Literacy", color: "bg-sky" },
  { icon: Footprints, label: "Movement", color: "bg-secondary" },
  { icon: Clapperboard, label: "Film", color: "bg-accent" },
  { icon: Lightbulb, label: "Creative Thinking", color: "bg-secondary" },
  { icon: Music, label: "Music", color: "bg-leaf" },
];

const testimonials = [
  {
    name: "Rosamund Davis",
    img: images.rosie,
    quote:
      "Ms. Hannah is amazing. My two children (ages 7&11) looked forward to class every single week. To have someone who is able to draw connections between important topics and also relate to children in a genuine way is truly a gift. My younger child wanted to invite Ms. Hannah to her birthday, and both reference something she taught them almost daily, even several months after the end of the class. We are definitely going to sign up again in the fall.",
  },
  {
    name: "Amy Fox",
    img: images.founder,
    quote: "I’m very impressed by how the class combines gaming challenges with a vision for imagining a more sustainable future. What a great combination!",
  },
  {
    name: "Hazel Veilleux",
    img: images.founder,
    quote:
      "It is a great class that really challenges your creativity and your ability to work with what you are given. Besides the in-game building, I learned many different real-life things that inspired me to do what is right!",
  },
];

const learnWays = [
  { to: "/live-classes", title: "Live Classes", text: "Join a class together in real time." },
  { to: "/recorded-classes", title: "Recorded Classes", text: "Learn at your own pace, whenever suits you." },
  { to: "/worksheets", title: "Worksheets", text: "Downloadable activities to keep exploring." },
] as const;

function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b-2 border-border">
        <img src={images.collage} alt="Collage of Liberatory Learners workshops and Minecraft builds" className="absolute inset-0 -z-10 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-primary/55" />
        <div className="mx-auto flex min-h-[78vh] max-w-6xl flex-col items-center justify-center px-4 py-24 text-center text-primary-foreground">
          <h1 className="font-display text-5xl leading-none font-bold uppercase sm:text-7xl">
            Welcome to your interdisciplinary playground
          </h1>
          <Link to="/curriculum" className="mt-8 rounded-full border-2 border-primary-foreground bg-secondary px-8 py-3 font-bold text-secondary-foreground transition-transform hover:-translate-y-0.5">
            View the Curriculum
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-20 text-center">
        <p className="font-display text-2xl leading-relaxed sm:text-3xl">
          Liberatory Learners is a space for <mark className="bg-secondary px-1">interdisciplinary</mark> play designed to{" "}
          <mark className="bg-secondary px-1">investigate</mark>, in a <mark className="bg-secondary px-1">personalized</mark> way, each student’s individual{" "}
          <mark className="bg-secondary px-1">curiosities</mark> about their world
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4">
        <h2 className="text-center font-display text-4xl font-bold uppercase">Classes incorporate</h2>
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {subjects.map(({ icon: Icon, label, color }) => (
            <li key={label} className="flex flex-col items-center gap-3 rounded-3xl border-2 border-border bg-card p-5 text-center">
              <span className={`grid h-16 w-16 place-items-center rounded-full border-2 border-border ${color}`}>
                <Icon className="h-8 w-8 text-primary" />
              </span>
              <span className="font-semibold">{label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-4">
        <h2 className="text-center font-display text-4xl font-bold uppercase">Ways to learn</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {learnWays.map((w) => (
            <Link key={w.to} to={w.to} className="rounded-3xl border-2 border-border bg-secondary p-8 shadow-[6px_6px_0_var(--border)] transition-transform hover:-translate-y-1">
              <h3 className="font-display text-2xl font-bold">{w.title}</h3>
              <p className="mt-2">{w.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-4">
        <h2 className="text-center font-display text-4xl font-bold uppercase">Testimonials</h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col rounded-3xl border-2 border-border bg-card p-6">
              <blockquote className="flex-1 text-lg">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <img src={t.img} alt="" loading="lazy" className="h-12 w-12 rounded-full border-2 border-border object-cover" />
                <span className="font-display font-semibold">{t.name}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto mt-24 grid max-w-5xl gap-10 px-4 md:grid-cols-2">
        <h2 className="font-display text-5xl font-bold">Get in touch with us</h2>
        <ContactForm />
      </section>
    </>
  );
}
