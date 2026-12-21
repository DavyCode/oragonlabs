import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { LATEST, RELEASES, releaseDate } from "@/lib/changelog";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Contact from "@/components/sections/Contact";
import { Arrow } from "@/components/Icons";

export const metadata: Metadata = pageMetadata({
  title: "Changelog",
  description: "What changed in each release of the Oragon SDK, newest first.",
  path: "/changelog",
});

export default function ChangelogPage() {
  return (
    <>
      <PageHero
        eyebrow="Changelog"
        title="What changed in the Oragon SDK."
        lede="Every release, newest first, in plain words. Update with pip install -U oragon."
        actions={
          <a
            href="https://pypi.org/project/oragon/#history"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-on-dark"
          >
            Release history on PyPI <Arrow />
          </a>
        }
        meta={[
          { k: "Latest", v: LATEST },
          { k: "Install", v: "pip install oragon" },
        ]}
      />

      <section className="blueprint bg-white">
        <div className="px-5 py-24 md:px-12 md:py-28">
          <div className="mx-auto max-w-[1180px]">
            {RELEASES.map((r, i) => (
              <Reveal key={r.version ?? "next"}>
                <div
                  className={`grid gap-6 md:grid-cols-[220px_1fr] ${
                    i > 0 ? "rule-dashed mt-12 pt-12" : ""
                  }`}
                >
                  <div>
                    <h2 className="text-[24px] font-semibold tracking-[-0.02em]">
                      {r.version ?? "Next release"}
                    </h2>
                    <p className="mt-2 font-mono text-[11px] uppercase tracking-[1px] text-grey">
                      {r.date ? releaseDate(r.date) : "Coming soon"}
                    </p>
                  </div>
                  <ul className="space-y-3 text-[15.5px] leading-relaxed text-ink-2">
                    {r.changes.map((c) => (
                      <li key={c} className="flex gap-3">
                        <span aria-hidden className="text-grey">
                          ·
                        </span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Contact
        eyebrow="Talk to us"
        heading="Running Oragon in production?"
        body="Tell us what you need next. We ship often, and every change is listed here."
      />
    </>
  );
}
