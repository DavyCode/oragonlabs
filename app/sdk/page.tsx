import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { pageMetadata } from "@/lib/site";
import DocsLink from "@/components/DocsLink";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CodeBlock, { InstallLine } from "@/components/CodeBlock";
import Contact from "@/components/sections/Contact";
import { Arrow } from "@/components/Icons";
import StructuredData from "@/components/StructuredData";
import { ORAGON_DATA } from "@/lib/structured-data";
import {
  HELLO,
  HELLO_OUTPUT,
  INSTALL,
  INSTALL_STEPS,
  PLATFORMS,
  PYPI_URL,
  SDK_POINTS,
  SDK_STATS,
  SIGNUP_URL,
  MORE_FEATURES,
} from "@/lib/sdk";

export const metadata: Metadata = pageMetadata({
  title: "Oragon SDK: run LLMs and voice on your own CPU or GPU",
  description:
    "Oragon is an inference engine and SDK for running language models and voice on your own machines, many requests at once. OpenAI-compatible API. pip install oragon.",
  path: "/sdk",
});

/* Common questions, kept in step with the data page, the README and the
   licence. */
const FAQ: [string, ReactNode][] = [
  [
    "Isn't this just Ollama?",
    "Both run the same open model files. Oragon is built for serving: many requests at once, answers checked against your documents, JSON that matches your schema, speech to text, and a licence for shipping it in a product. Our benchmarks compare the two on the same file and machine, with every script public.",
  ],
  [
    "Is it as good as ChatGPT?",
    "No, and we don't claim it is. Oragon runs open models, so answer quality depends on the model you choose. What Oragon adds is serving them reliably for high-volume work: sorting, extracting and answering from documents.",
  ],
  [
    "Does my data leave my machine?",
    <>
      No. Prompts, answers and audio never leave it. Before it first starts,
      the engine asks you to agree to send usage counts, on every plan. What
      does travel: a device ID (a one-way hash), usage counts, and your account
      key if you connected one; a paid plan&apos;s machines also send load
      figures and the hostname. Never content.{" "}
      <DocsLink path="/data" className="underline">
        The full list
      </DocsLink>
      .
    </>,
  ],
  [
    "Do I need a GPU?",
    "No. It runs on a CPU and uses a GPU automatically when there is one.",
  ],
  [
    "Which computers does it run on?",
    "macOS 11+ on Apple silicon, and Linux on x86-64 (Ubuntu 20.04+, Debian 11+, Red Hat 8+). Linux arm64 runs on the CPU. Windows and Intel Macs are coming.",
  ],
  [
    "Is it open source?",
    "The SDK is open source (Apache 2.0). The engine is closed source and free within the free tier: up to US$1M a year in revenue and 16 lanes at once. Paid plans go further.",
  ],
];

export default function SdkPage() {
  return (
    <>
      <StructuredData data={ORAGON_DATA} />
      <PageHero
        eyebrow="Oragon SDK · Python"
        title="Run AI models inside your own software."
        lede="Oragon is the Oragonlabs engine as a Python package. Local-first model serving for software that has to work: on hardware you don't control, with data that can't leave. One install, no API key."
        actions={
          <>
            <a href="#install" className="btn btn-on-dark">
              Start now, no account <Arrow />
            </a>
            <DocsLink className="btn btn-pill border-white/35 bg-transparent text-white hover:bg-white hover:text-black">
              Read the docs <Arrow />
            </DocsLink>
          </>
        }
      />

      {/* --- Install --------------------------------------------------- */}
      <section id="install" className="bg-white">
        <div className="px-5 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1180px]">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
              <Reveal className="min-w-0">
                <div className="mb-8 flex flex-wrap items-center gap-4">
                  <span className="border border-ink px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.5px]">
                    Beta · On PyPI
                  </span>
                  <span className="eyebrow">Free to start</span>
                </div>
                <h2 className="display text-[clamp(28px,3.6vw,44px)]">
                  That is the whole install.
                </h2>
                <p className="mt-6 max-w-[48ch] text-[17px] leading-relaxed text-ink">
                  The engine is inside the package: no compiler, no separate
                  download. The model loads once and stays ready, so the second
                  request doesn&apos;t pay for the first one&apos;s startup.
                </p>
                <div className="mt-8">
                  <InstallLine command={INSTALL} />
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={SIGNUP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="btn"
                  >
                    Free account, after 10 million tokens <Arrow />
                  </a>
                  <a
                    href={PYPI_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost"
                  >
                    View on PyPI <Arrow />
                  </a>
                  <a href="#examples" className="btn btn-ghost">
                    What else it does <Arrow />
                  </a>
                </div>
              </Reveal>

              <Reveal delay={80} className="min-w-0 space-y-4">
                <CodeBlock code={INSTALL_STEPS} lang="shell" label="1 · Install" />
                <CodeBlock
                  code={HELLO}
                  label="2 · hello.py"
                  output={HELLO_OUTPUT}
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* --- Why ------------------------------------------------------- */}
      <section className="border-y border-line bg-bone">
        <div className="px-5 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1180px]">
            <Reveal>
              <p className="eyebrow mb-6">Why Oragon</p>
              <h2 className="display max-w-[22ch] text-[clamp(28px,3.6vw,44px)]">
                An odd answer from the model becomes something your code can
                catch.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {SDK_POINTS.map((p, i) => (
                <Reveal key={p.k} delay={i * 60} className="h-full">
                  <div className="h-full bg-white p-7">
                    <span className="font-mono text-[13px] text-grey">{p.k}</span>
                    <h3 className="mt-4 text-[18px] font-semibold tracking-[-0.015em]">
                      {p.title}
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-ink-2">
                      {p.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- Examples -------------------------------------------------- */}
      <section id="examples" className="blueprint bg-white">
        <div className="px-5 pb-6 pt-20 md:px-12 md:pt-24">
          <div className="mx-auto max-w-[1180px]">
            <Reveal>
              <p className="eyebrow mb-6">What you can do</p>
              <h2 className="display max-w-[18ch] text-[clamp(28px,3.6vw,44px)]">
                Start for free.
              </h2>
              <p className="mt-6 max-w-[62ch] text-[17px] leading-relaxed text-ink-2">
                One API for every engine: embedded in your process, or shared
                across processes on a paid plan, with a hosted engine to come.
                Where the model runs is a deployment choice, not a rewrite.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="px-5 pb-20 pt-4 md:px-12 md:pb-24">
          <div className="mx-auto max-w-[1180px]">
            <Reveal>
              <div className="rule-dashed pt-8">
                <p className="eyebrow mb-8">Also in the box</p>
                <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
                  {MORE_FEATURES.map((f) => (
                    <div key={f.title} className="bg-white p-7">
                      <h3 className="text-[17px] font-semibold tracking-[-0.015em]">
                        {f.title}
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-relaxed text-ink-2">
                        {f.body}
                      </p>
                    </div>
                  ))}
                </div>
                <a
                  href={PYPI_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="link-arrow mt-8"
                >
                  Code for every feature on PyPI <Arrow />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* --- Measured --------------------------------------------------
          Figures from the package README's benchmark table. Keep the
          caption honest about the machine they came from. */}
      <section className="relative bg-near-black text-white">
        <div className="pointer-events-none absolute inset-y-0 left-5 hidden border-l border-dashed border-white/15 md:left-12 md:block" />
        <div className="pointer-events-none absolute inset-y-0 right-5 hidden border-l border-dashed border-white/15 md:right-12 md:block" />
        <div className="px-5 py-24 md:px-12 md:py-28">
          <div className="mx-auto max-w-[1180px]">
            <Reveal>
              <p className="eyebrow mb-6 text-white/45">Measured, not estimated</p>
              <h2 className="display max-w-[20ch] text-[clamp(28px,3.6vw,44px)]">
                Built for the smallest machine, first.
              </h2>
              <p className="mt-6 max-w-[62ch] text-[16.5px] leading-relaxed text-white/60">
                A 16 GB MacBook with an Apple M4, running qwen2.5-1.5b and no
                GPU server. Servers do better. Speed per request is set by your
                hardware and answer quality by the model; what Oragon adds is
                everything around it.
              </p>
            </Reveal>
            <Reveal delay={80}>
              <dl className="mt-12 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
                {SDK_STATS.map((s) => (
                  <div key={s.label} className="bg-near-black px-6 py-7">
                    <dt className="text-[12.5px] uppercase tracking-[0.5px] text-white/40">
                      {s.label}
                    </dt>
                    <dd className="mt-2.5 font-mono text-[26px] leading-none">
                      {s.value}
                    </dd>
                    <dd className="mt-2 text-[13px] text-white/40">{s.unit}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal>
              <Link href="/labs/notes/oragon-vs-ollama" className="link-arrow mt-10 text-white/80">
                Oragon and Ollama on the same machine <Arrow />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* --- Platforms, pricing, data --------------------------------- */}
      <section className="bg-white">
        <div className="px-5 py-20 md:px-12 md:py-24">
          <div className="mx-auto grid max-w-[1180px] gap-12 lg:grid-cols-2">
            <Reveal className="min-w-0">
              <p className="eyebrow mb-6">Runs on</p>
              <h2 className="display text-[clamp(26px,3vw,36px)]">
                Same code on a laptop, a server or a GPU.
              </h2>
              <p className="mt-5 max-w-[48ch] text-[16px] leading-relaxed text-ink-2">
                CPU is a first-class path, not a fallback. If a GPU is there it
                is used automatically. Every feature works the same on every
                platform; only the speed-up differs.
              </p>
              <dl className="mt-8 border border-line">
                {PLATFORMS.map(([label, value]) => (
                  <div key={label} className="spec-cell">
                    <dt className="spec-label">{label}:</dt>
                    <dd className="spec-value">{value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={80} className="min-w-0">
              <p className="eyebrow mb-6">Pricing &amp; your data</p>
              <h2 className="display text-[clamp(26px,3vw,36px)]">
                Free to build with, and free in production up to US$1M.
              </h2>
              <p className="mt-5 max-w-[48ch] text-[16px] leading-relaxed text-ink-2">
                Commercial use is allowed on the free tier for anyone with up to
                US$1M a year in revenue, in money raised and, for public
                bodies and non-profits, in budget. No limit on users or servers.
              </p>
              <dl className="mt-8 border border-line">
                {([
                  ["Free", "Up to 16 chat lanes and 4 speech lanes plus the queue, and every feature, including the HTTP API, GPU serving and speech to text"],
                  ["Paid", "More lanes, many processes sharing one model, more speech, Oragon's licensed models, offline use for the licence's whole validity, and production above US$1M"],
                  [
                    "Account",
                    <>
                      None for a computer&apos;s first 10 million chat tokens, then a{" "}
                      <a href={SIGNUP_URL} target="_blank" rel="noreferrer" className="underline">
                        free account
                      </a>
                    </>,
                  ],
                  ["Prompts & answers", "Never leave the machine, and neither does audio"],
                  ["What goes online", "Model and engine downloads, usage counts (the engine asks you to agree first, on every plan), a check when speech starts, and a daily look for Oragon notices and new speech models. Never content"],
                  ["Air-gapped", "Paid licences work offline for their whole validity; on a machine that cannot reach your account, set ORAGON_CHECKIN=1 to agree. Free chat works offline for up to 10 days between check-ins (37 with a free account), speech for up to 10"],
                ] as [string, ReactNode][]).map(([label, value]) => (
                  <div key={label} className="spec-cell">
                    <dt className="spec-label">{label}:</dt>
                    <dd className="spec-value">{value}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={PYPI_URL}
                target="_blank"
                rel="noreferrer"
                className="link-arrow mt-8"
              >
                Full documentation on PyPI <Arrow />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* --- Common questions: bone, between the white pricing band and
          the black contact band. */}
      <section id="faq" className="bg-bone">
        <div className="px-5 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1180px]">
            <Reveal>
              <p className="eyebrow mb-6">Common questions</p>
              <h2 className="display max-w-[18ch] text-[clamp(26px,3vw,36px)]">
                What people ask first.
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <dl className="mt-10 grid gap-px border border-line bg-line md:grid-cols-2">
                {FAQ.map(([question, answer]) => (
                  <div key={question} className="bg-white p-7">
                    <dt className="text-[17px] font-semibold tracking-[-0.01em]">{question}</dt>
                    <dd className="mt-3 text-[15.5px] leading-relaxed text-ink-2">{answer}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <Contact
        heading="Building on Oragon?"
        body="Tell us what you're shipping. If you need more lanes, a shared engine across processes or a licensed model, we'll set it up with you."
      />
    </>
  );
}
