import { createFileRoute } from "@tanstack/react-router";
import { PageBanner } from "@/components/site/PageBanner";
import { images } from "@/lib/images";
import { internContent } from "@/lib/interns";
export const Route = createFileRoute("/liberatory-learners-interns")({
 head:()=>({meta:[{title:"Liberatory Learners Interns"},{name:"description",content:"Meet the Liberatory Learners interns, part of NYC's SYEP program since 2021."},{property:"og:title",content:"Liberatory Learners Interns"},{property:"og:description",content:"Meet our research, creative and community team."},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary_large_image"}]}),
 component:Interns,
});
function Interns(){return <><PageBanner title="Liberatory Learners Interns" image={images.clouds}/><section className="mx-auto max-w-4xl space-y-6 px-4 py-16"><img src={images.interns} alt="Liberatory Learners intern team" loading="lazy" className="w-full rounded-3xl border-2 border-border" width={1200} height={900}/>{internContent.map((p,i)=>p.includes('(202') ? <h2 key={i} className="pt-5 font-display text-2xl font-semibold">{p}</h2> : <p key={i} className="text-lg leading-relaxed">{p}</p>)}</section></>}
