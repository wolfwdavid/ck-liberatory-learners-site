import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/site/PageBanner";
import { images } from "@/lib/images";
export const Route = createFileRoute("/sign-up")({
  head: () => ({meta:[{title:"Sign Up With Sawyer — Liberatory Learners"},{name:"description",content:"Find up-to-date course information and register with Sawyer."},{property:"og:title",content:"Sign Up With Sawyer — Liberatory Learners"},{property:"og:description",content:"Register for our courses on our existing Sawyer page."},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary_large_image"}]}),
  component: SignUp,
});
function SignUp(){return <><PageBanner title="Sign Up With Sawyer" image={images.swirl}/><section className="mx-auto max-w-3xl px-4 py-16 text-center"><p className="text-xl">For the most up-to-date information and to register for our courses, please visit our Sawyer page using the provided link!</p><a className="mt-8 inline-block rounded-full border-2 border-border bg-secondary px-8 py-3 font-bold" href="https://www.hisawyer.com/cosmic-kitty-1/schedules" target="_blank" rel="noreferrer">Sign up for our classes with Sawyer!</a></section></>}
