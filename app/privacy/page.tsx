import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/site";
import {
  PRIVACY_EFFECTIVE,
  PRIVACY_POLICY,
  type PolicyBlock,
} from "@/lib/privacy";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy",
  description:
    "What Oragon's engine and SDKs send, why, who holds it, and how to ask for a copy or its deletion.",
  path: "/privacy",
});

/* `**bold**` and `code`, the only marks the policy's text uses. */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/).map((part, i) => {
    if (part.startsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`")) {
      return (
        <code key={i} className="font-mono text-[0.9em]">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function Block({ block }: { block: PolicyBlock }) {
  switch (block.kind) {
    case "h2":
      return (
        <h2 className="mt-16 text-[clamp(24px,2.8vw,32px)] font-semibold tracking-[-0.02em]">
          {block.text}
        </h2>
      );
    case "p":
      return (
        <p className="mt-6 max-w-[68ch] text-[17px] leading-relaxed text-ink-2">
          {inline(block.text)}
        </p>
      );
    case "list":
      return (
        <ul className="mt-6 max-w-[68ch] list-disc space-y-3 pl-5 text-[17px] leading-relaxed text-ink-2 marker:text-grey">
          {block.items.map((item) => (
            <li key={item}>{inline(item)}</li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div className="mt-8 overflow-x-auto border border-line bg-white">
          <table className="w-full min-w-[640px] text-left text-[15px]">
            <thead>
              <tr className="border-b border-line">
                {block.head.map((h) => (
                  <th key={h} scope="col" className="eyebrow px-6 py-4 text-[11.5px]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]} className="border-b border-line align-top last:border-b-0">
                  {row.map((cell, i) => (
                    <td key={i} className={i === 0 ? "px-6 py-4 font-medium" : "px-6 py-4 text-ink-2"}>
                      {inline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow={`Effective ${PRIVACY_EFFECTIVE}`}
        title="Privacy policy"
        lede="What Oragon's engine and SDKs send us, and why. Your prompts, answers, documents and audio are never sent to us."
      />
      <section className="blueprint bg-white">
        <div className="px-5 pb-20 pt-10 md:px-12 md:pb-28 md:pt-14">
          <div className="mx-auto max-w-[1180px]">
            {PRIVACY_POLICY.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
