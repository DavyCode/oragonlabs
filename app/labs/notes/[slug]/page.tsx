import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/site";
import { NOTES, formatNoteDate, noteBySlug, type Block } from "@/lib/notes";
import PageHero from "@/components/PageHero";
import CodeBlock, { InstallLine } from "@/components/CodeBlock";
import { INSTALL } from "@/lib/sdk";
import { Arrow } from "@/components/Icons";
import StructuredData from "@/components/StructuredData";
import { noteData } from "@/lib/structured-data";

type Props = { params: Promise<{ slug: string }> };

/* Every note is built at deploy time; an unknown slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return NOTES.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = noteBySlug((await params).slug);
  if (!note) return {};
  return pageMetadata({
    title: note.title,
    description: note.summary,
    path: `/labs/notes/${note.slug}`,
  });
}

function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

function NoteBlock({ block }: { block: Block }) {
  switch (block.kind) {
    case "p":
      return (
        <p className="mt-6 max-w-[68ch] text-[17px] leading-relaxed text-ink-2">
          {block.text}
        </p>
      );
    case "h2":
      return (
        <h2 className="mt-16 text-[clamp(24px,2.8vw,32px)] font-semibold tracking-[-0.02em]">
          {block.text}
        </h2>
      );
    case "list":
      return (
        <ul className="mt-6 max-w-[68ch] list-disc space-y-3 pl-5 text-[17px] leading-relaxed text-ink-2 marker:text-grey">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div className="mt-8">
          <div className="overflow-x-auto border border-line bg-white">
            <table className="w-full min-w-[760px] text-left text-[15px]">
              <thead>
                <tr className="border-b border-line">
                  {block.head.map((h) => (
                    <th key={h} className="eyebrow px-6 py-4 text-[11.5px]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row[0]} className="border-b border-line align-top last:border-b-0">
                    {row.map((cell, i) => (
                      <td
                        key={i}
                        className={
                          i === 0
                            ? "px-6 py-4 font-medium"
                            : i === 1
                              ? "px-6 py-4 font-mono text-[14px]"
                              : i === 2
                                ? "px-6 py-4 font-mono text-[14px] text-ink-2"
                                : "px-6 py-4 text-ink-2"
                        }
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && (
            <p className="mt-4 max-w-[72ch] text-[14px] leading-relaxed text-grey">
              {block.caption}
            </p>
          )}
        </div>
      );
    case "image":
      return (
        <figure className="mt-8">
          <div className="overflow-x-auto border border-line bg-white">
            {/* A static SVG chart: next/image would only pass it through. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={block.src}
              alt={block.alt}
              width={block.width}
              height={block.height}
              loading="lazy"
              className="block h-auto w-full min-w-[640px]"
            />
          </div>
          {block.caption && (
            <figcaption className="mt-4 max-w-[72ch] text-[14px] leading-relaxed text-grey">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
    case "code":
      return (
        <CodeBlock
          code={block.code}
          lang={block.lang}
          label={block.label}
          className="mt-6 max-w-[760px]"
        />
      );
    case "links":
      return (
        <div className="mt-6 flex flex-col gap-3">
          {block.items.map(([label, href]) =>
            isExternal(href) ? (
              <a key={href} href={href} target="_blank" rel="noreferrer" className="link-arrow">
                {label} <Arrow />
              </a>
            ) : (
              <Link key={href} href={href} className="link-arrow">
                {label} <Arrow />
              </Link>
            ),
          )}
        </div>
      );
  }
}

export default async function NotePage({ params }: Props) {
  const note = noteBySlug((await params).slug);
  if (!note) notFound();

  return (
    <>
      <StructuredData data={noteData(note)} />
      <PageHero
        eyebrow={`Field notes · ${formatNoteDate(note.date)}`}
        title={note.title}
        lede={note.summary}
      />

      <article className="blueprint bg-white">
        <div className="px-5 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1180px]">
            {/* No Reveal here: it waits for a share of the whole article to
                be on screen, which leaves a long one blank at first. */}
            {note.body.map((block, i) => (
              <NoteBlock key={i} block={block} />
            ))}
          </div>
        </div>
      </article>

      <section className="relative bg-near-black text-white">
        <div className="pointer-events-none absolute inset-y-0 left-5 hidden border-l border-dashed border-white/15 md:left-12 md:block" />
        <div className="pointer-events-none absolute inset-y-0 right-5 hidden border-l border-dashed border-white/15 md:right-12 md:block" />
        <div className="px-5 py-20 md:px-12 md:py-24">
          <div className="mx-auto max-w-[1180px]">
            <p className="eyebrow mb-6 text-white/45">Try it</p>
            <h2 className="display max-w-[20ch] text-[clamp(28px,3.6vw,44px)]">
              Run Oragon on your own hardware.
            </h2>
            <div className="mt-8 max-w-[520px]">
              <InstallLine command={INSTALL} tone="dark" />
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link href="/sdk" className="btn btn-on-dark">
                Explore the SDK <Arrow />
              </Link>
              <Link href="/labs/notes" className="link-arrow text-white/80">
                All field notes <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
