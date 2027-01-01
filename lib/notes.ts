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
    slug: "ollama-alternative-for-many-users",
    title: "An Ollama alternative for many users at once: how to choose",
    date: "2027-01-01",
    summary:
      "Ollama slowing down as more people use your app? First try one setting. If that is not enough, here is when to choose Oragon, vLLM or llama.cpp, with measured numbers.",
    tags: ["Guides", "Ollama", "CPU", "GPU"],
    body: [
      {
        kind: "p",
        text: "Ollama is an easy way to run a model for yourself. The trouble often starts when an app built on it gets real users: several people ask at once, and answers take longer and longer to begin. This guide covers what to try first, and what to move to if you need more.",
      },
      { kind: "h2", text: "Why Ollama slows down with many users" },
      {
        kind: "p",
        text: "On most machines, Ollama answers one request at a time for each model unless you change a setting. Everyone else waits in line, so the more people ask, the longer each one waits for the first word.",
      },
      { kind: "h2", text: "Try this first" },
      {
        kind: "p",
        text: "Set OLLAMA_NUM_PARALLEL to the number of requests you want answered together, such as 4, and restart Ollama. It needs more memory, because each request takes its own share. If your app is then fast enough, you don't need to switch.",
      },
      { kind: "h2", text: "Which one to choose" },
      {
        kind: "table",
        head: ["Your situation", "Look at", "Good to know", "Why"],
        rows: [
          [
            "One person, or a few now and then",
            "Ollama",
            "Runs on Windows too",
            "Simple to install, with a large model library. One request on its own can be faster than on Oragon.",
          ],
          [
            "Many users, on a server or Mac without an NVIDIA card",
            "Oragon",
            "No Windows yet",
            "Made for many requests at once, including on a CPU. Also does voice, and JSON that matches your schema.",
          ],
          [
            "Many users, on NVIDIA cards, with a team to run it",
            "vLLM",
            "Open source",
            "A widely used choice for GPU servers, with detailed control. Oragon runs vLLM for you on NVIDIA cards, so choose it for the simpler setup, not for more speed than vLLM.",
          ],
          [
            "You want to set every option yourself",
            "llama.cpp server",
            "Open source",
            "Runs on many kinds of hardware and answers several requests at once.",
          ],
        ],
      },
      { kind: "h2", text: "What we measured with 16 requests at once" },
      {
        kind: "p",
        text: "We make Oragon, so check these for yourself: the scripts and raw results are public. Ollama was set to 16 in parallel, not left on its default.",
      },
      {
        kind: "table",
        head: ["Test", "Oragon", "Ollama", "What it means"],
        rows: [
          [
            "Text per second, Apple M4, CPU only",
            "236",
            "104",
            "2.3 times the text with no GPU, when requests share a long system prompt.",
          ],
          [
            "Text per second, NVIDIA T4",
            "2,080",
            "743",
            "2.8 times the text. Oragon ran the full 16-bit model, Ollama its 4-bit file.",
          ],
          [
            "One request on its own, NVIDIA T4",
            "171",
            "239",
            "Ollama is faster when only one person is asking.",
          ],
        ],
        caption:
          "Tokens (pieces of words) a second, with the Qwen2.5 0.5B model, December 2026. We did not test vLLM on its own or the llama.cpp server here. Bigger models are slower everywhere, so measure with yours.",
      },
      { kind: "h2", text: "How to move from Ollama to Oragon" },
      {
        kind: "list",
        items: [
          "Install it: pip install oragon",
          "Start a model: oragon serve qwen2.5-1.5b",
          "If your code uses the OpenAI client, change two things: the address, to http://127.0.0.1:8080/v1, and the model name.",
          "If your code uses the ollama library, move those calls to the OpenAI client first. Oragon does not speak Ollama's own API.",
          "Test with as many requests at once as you expect on a busy day, not just one.",
        ],
      },
      { kind: "h2", text: "Before you switch" },
      {
        kind: "list",
        items: [
          "Oragon's SDK is open source (Apache 2.0). Its engine is closed source.",
          "It is free, including in production, up to US$1M a year in revenue, with up to 16 requests answered at once. More than 16 needs a paid plan.",
          "Before it first starts, the engine asks you to agree to send usage counts, and does not run without a yes. Your prompts, answers and audio are never part of it.",
          "It runs on macOS and Linux. Windows is not supported yet.",
        ],
      },
      {
        kind: "links",
        items: [
          ["Step by step: switch from Ollama", `${GITHUB_URL}/blob/main/docs/switch-from-ollama.md`],
          ["All the results, and where Ollama is ahead", "/labs/notes/oragon-vs-ollama"],
          ["The benchmark scripts", `${GITHUB_URL}/tree/main/benchmarks`],
          ["Ollama's own settings for many requests", "https://docs.ollama.com/faq"],
        ],
      },
    ],
  },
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
          "Machines: a 16 GB MacBook with an Apple M4 (on its GPU, and on its CPU only), and a cloud machine with an NVIDIA T4 graphics card.",
          "For text per second on the Mac, all requests share one long system prompt, as an assistant's instructions would be. On the T4 they share none.",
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
            "236",
            "104",
            "2.3 times the text on a machine with no GPU.",
          ],
          [
            "Text per second, Apple M4 GPU",
            "721",
            "496",
            "About 1.5 times the text on the same Mac's GPU.",
          ],
          [
            "Text per second, NVIDIA T4",
            "2,080",
            "743",
            "2.8 times the text on the same graphics card.",
          ],
          [
            "2,000 requests at once, CPU only",
            "All answered in 18 minutes",
            "1,540 still waiting after 10 minutes",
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
          "Text per second counts tokens (pieces of words) written by all 16 requests together. December 2026. The CPU-only figures are from 29 December, with Oragon 0.1.18.",
      },
      {
        kind: "image",
        src: `${CHARTS}/at-a-glance.svg`,
        alt: "Oragon and Ollama, same machine, both at 16 requests at once: text per second on an Apple M4 GPU (721 and 496), an NVIDIA T4 (2,080 and 743) and CPU only (236 and 104); orders read from messages, memory used, start to first word, a long prompt and the same question asked again",
        width: 960,
        height: 526,
        caption: "Every result at a glance. Each panel says whether higher or lower is better.",
      },
      { kind: "h2", text: "Where Ollama is ahead" },
      {
        kind: "list",
        items: [
          "One request on its own on the T4: 239 tokens a second against Oragon's 171.",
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
          ["Every chart, machine by machine", `${GITHUB_URL}#oragon-against-ollama`],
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
