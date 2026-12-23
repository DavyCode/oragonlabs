import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/site";
import { NOTES, formatNoteDate } from "@/lib/notes";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Contact from "@/components/sections/Contact";
import { Arrow } from "@/components/Icons";

export const metadata: Metadata = pageMetadata({
  title: "Field notes",
  description:
    "Short, concrete write-ups from Oragon Labs: what we measured, what we tried and what happened, with the scripts and results public.",
  path: "/labs/notes",
});

/* FIELD NOTES: the list of the lab's written posts. Each note's content
   lives in lib/notes.ts; this page only lists them, newest first. */
export default function NotesPage() {
  return (
    <>
      <PageHero
        eyebrow="Oragon Labs · Field notes"
        title="What we measured, and what happened."
        lede="Short, concrete write-ups from the lab. Every number comes with the script and the raw results, so you can check it on your own hardware."
      />

      <section className="blueprint bg-white">
        <div className="px-5 py-20 md:px-12 md:py-28">
          <div className="mx-auto max-w-[1180px]">
            <div className="grid gap-px border border-line bg-line">
              {NOTES.map((n, i) => (
                <Reveal key={n.slug} delay={i * 70}>
                  <Link
                    href={`/labs/notes/${n.slug}`}
                    className="group block h-full bg-white p-8 transition-colors hover:bg-bone md:p-10"
                  >
                    <p className="eyebrow text-[11.5px]">
                      {formatNoteDate(n.date)} · {n.tags.join(" · ")}
                    </p>
                    <h2 className="mt-4 max-w-[30ch] text-[clamp(22px,2.6vw,30px)] font-semibold leading-tight tracking-[-0.02em]">
                      {n.title}
                    </h2>
                    <p className="mt-4 max-w-[68ch] text-[16px] leading-relaxed text-ink-2">
                      {n.summary}
                    </p>
                    <span className="link-arrow mt-6">
                      Read the note <Arrow />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Contact
        eyebrow="Run it yourself"
        heading="Try Oragon on your own hardware."
        body="pip install oragon, then measure it against what you run today. Questions about the results? Talk to us."
      />
    </>
  );
}
