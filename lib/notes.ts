import { GITHUB_URL } from "./site";

/* Field notes: the lab's written posts, listed at /labs/notes.
   Every figure in a note must come from a published result file in the
   SDK repository (benchmarks/results/), and each note links to it. Say
   where the other side is ahead, too: a note that only shows wins is an
   advert. Plain words, no em dashes. Newest note first. */

export type Block =
  | { kind: "p"; text: string }
  | { kind: "h2"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "table"; head: string[]; rows: string[][]; caption?: string }
  | { kind: "links"; items: [string, string][] }
  /** A chart from public/notes/<slug>/, copied from the SDK repository's
      docs/media so it matches the published one. `alt` says what it shows. */
  | { kind: "image"; src: string; alt: string; width: number; height: number; caption?: string };

export type Note = {
  slug: string;
  title: string;
  /** ISO date, shown as e.g. 22 December 2026. */
  date: string;
  /** One or two sentences for the list, metadata and share card. */
  summary: string;
  tags: string[];
  body: Block[];
};

const RESULTS = `${GITHUB_URL}/tree/main/benchmarks/results`;
const CHARTS = "/notes/oragon-vs-ollama";

export const NOTES: Note[] = [
  {
    slug: "oragon-vs-ollama",
    title: "Oragon and Ollama on the same machine, 16 requests at once",
    date: "2026-12-22",
    summary:
      "We ran Oragon and Ollama side by side on the same machines with the same model. Here is what we measured, where each one is ahead, and how to run it yourself.",
    tags: ["Benchmarks", "CPU", "GPU"],
    body: [
      {
        kind: "p",
        text: "Most AI features are not used by one person at a time. A support line, a team assistant or a back office reading orders gets many requests at once. So we measured what happens when 16 requests arrive together, not just one.",
      },
      { kind: "h2", text: "How we tested" },
      {
        kind: "list",
        items: [
          "Same machine for each pair, one runtime at a time, nothing else running.",
          "Same model, Qwen2.5 0.5B, from the same model file on the Mac.",
          "Both set to 16 requests at once: 16 lanes in Oragon, 16 parallel in Ollama.",
          "Machines: a 16 GB MacBook with an Apple M4 (on its GPU, and on its CPU only), and an NVIDIA T4 graphics card on Kaggle.",
          "On the T4, Oragon runs the full 16-bit model and Ollama its 4-bit file, each the way it normally runs there.",
        ],
      },
      { kind: "h2", text: "What we measured" },
      {
        kind: "table",
        head: ["Test", "Oragon", "Ollama", "What it means"],
        rows: [
          [
            "Text per second, Apple M4, CPU only",
            "222",
            "100",
            "2.2 times the text on a machine with no GPU.",
          ],
          [
            "Text per second, Apple M4 GPU",
            "721",
            "496",
            "About 1.5 times the text on the same Mac's GPU.",
          ],
          [
            "Text per second, NVIDIA T4",
            "2,059",
            "748",
            "2.8 times the text on the same graphics card.",
          ],
          [
            "2,000 requests at once, CPU only",
            "All answered in 19 minutes",
            "1,546 still waiting after 10 minutes",
            "A sudden rush is worked through, not left hanging.",
          ],
          [
            "Orders read from messages, Apple M4 GPU, 8 at once",
            "5.5 a second",
            "2.2 a second",
            "Both got all 16 orders right; Oragon read them 2.5 times as fast.",
          ],
          [
            "Speech to text on a Mac",
            "7.3% words wrong, 2.4 times faster",
            "8.1% words wrong",
            "Oragon on the CPU, Ollama on the Apple GPU.",
          ],
        ],
        caption:
          "Text per second counts tokens (pieces of words) written by all 16 requests together. December 2026.",
      },
      {
        kind: "image",
        src: `${CHARTS}/at-a-glance.svg`,
        alt: "Oragon and Ollama, same machine, both at 16 requests at once: text per second on an Apple M4 GPU (721 and 496), an NVIDIA T4 (2,059 and 748) and CPU only (222 and 100); orders read from messages, memory used, start to first word, a long prompt and the same question asked again",
        width: 960,
        height: 526,
        caption: "Every result at a glance. Each panel says whether higher or lower is better.",
      },
      { kind: "h2", text: "Machine by machine" },
      {
        kind: "image",
        src: `${CHARTS}/benchmark-vs-ollama-cpu.svg`,
        alt: "Apple M4, CPU only: tokens per second and time to first token at 1 to 32 requests at once, 2,000 requests at once (Ollama left 1,546 unanswered after 10 minutes), a long prompt, a repeated question and JSON to a schema",
        width: 1040,
        height: 600,
        caption: "Apple M4, CPU only. No GPU at all.",
      },
      {
        kind: "image",
        src: `${CHARTS}/benchmark-vs-ollama.svg`,
        alt: "Apple M4 GPU: tokens per second and time to first token at 1 to 32 requests at once, 2,000 requests at once, a long prompt, a repeated question and JSON to a schema",
        width: 1040,
        height: 600,
        caption: "Apple M4, on its GPU.",
      },
      {
        kind: "image",
        src: `${CHARTS}/benchmark-vllm-vs-ollama-t4.svg`,
        alt: "NVIDIA T4: total tokens per second at 1 to 32 requests at once (173 and 238 at 1, 2,059 and 748 at 16, 2,019 and 730 at 32), time to first token, and peak memory (5.1 and 1.5 GB)",
        width: 960,
        height: 380,
        caption: "NVIDIA T4. Oragon runs the full 16-bit model, Ollama its 4-bit file. For one request alone, Ollama is faster, and it uses less memory.",
      },
      {
        kind: "image",
        src: `${CHARTS}/voice-vs-ollama.svg`,
        alt: "Voice on an Apple M4, Oragon on the CPU and Ollama on the Apple GPU: speech to text word errors 7.3% and 8.1%, speed 33.6 and 14.0 times real time; text to speech first word heard 158 and 187 ms, speed 9.3 and 44.0 times real time",
        width: 960,
        height: 390,
        caption: "Voice, Apple M4: Oragon on the CPU, Ollama on the Apple GPU (its voice runs only there). Once speaking, Ollama's voice is faster.",
      },
      { kind: "h2", text: "Where Ollama is ahead" },
      {
        kind: "list",
        items: [
          "One request on its own on the T4: 238 tokens a second against Oragon's 173.",
          "Memory on the T4: 1.5 GB against 5.1 GB. Oragon sets aside GPU memory up front so it can take many requests at once.",
          "On the Apple M4 GPU, it finished the 2,000 requests sooner: 5.6 minutes against 6.9.",
          "Its voice speaks 4.7 times faster once it has started (on the Apple GPU only).",
        ],
      },
      { kind: "h2", text: "What this means for you" },
      {
        kind: "p",
        text: "If your app serves one person at a time, both will do the job. If many people use it at once, or you run on servers without a GPU, Oragon got more done on the same hardware in every test above. Your numbers will depend on your machine and model, so measure on your own.",
      },
      { kind: "h2", text: "Run it yourself" },
      {
        kind: "p",
        text: "Every script, setting and raw result is public. Run them on your own hardware and compare.",
      },
      {
        kind: "links",
        items: [
          ["The benchmark scripts", `${GITHUB_URL}/tree/main/benchmarks`],
          ["The raw results", RESULTS],
          ["The charts in the SDK README", `${GITHUB_URL}#oragon-against-ollama`],
        ],
      },
    ],
  },
];

export function noteBySlug(slug: string): Note | undefined {
  return NOTES.find((n) => n.slug === slug);
}

export function formatNoteDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
