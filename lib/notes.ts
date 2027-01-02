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
  | { kind: "code"; code: string; lang: "python" | "shell"; label?: string }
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
    slug: "run-llm-without-gpu",
    title: "Running an LLM without a GPU: 1 to 32 requests at once, measured",
    date: "2027-01-01",
    summary:
      "Yes, you can run an LLM on a CPU, and serve several people with it. Here is how fast it was with 1 to 32 requests at once, and how to test your own machine.",
    tags: ["Guides", "CPU", "Benchmarks"],
    body: [
      {
        kind: "p",
        text: "You can run a small language model without a graphics card. On an Apple M4 laptop using only its CPU, a small model wrote 118 tokens a second for one request, and 236 a second in total for 16 requests at once. A token is a piece of a word. Larger models are slower, so the model you pick matters most.",
      },
      { kind: "h2", text: "What we measured" },
      {
        kind: "p",
        text: "We make Oragon, so check these for yourself: the scripts and raw results are public. Both programs ran the same model file on the CPU only, each set to answer up to 16 requests at once. All requests shared one long system prompt, as an assistant's instructions would be.",
      },
      {
        kind: "table",
        head: ["Requests at once", "Oragon", "Ollama", "Typical wait for the first word"],
        rows: [
          ["1", "118", "74", "Oragon 0.06 s, Ollama 0.15 s"],
          ["4", "174", "66", "Oragon 0.09 s, Ollama 0.21 s"],
          ["8", "218", "93", "Oragon 0.09 s, Ollama 0.36 s"],
          ["16", "236", "104", "Oragon 0.12 s, Ollama 0.72 s"],
          ["32", "227", "99", "Oragon 4.3 s, Ollama 10.2 s"],
        ],
        caption:
          "Tokens a second, all requests added together. Qwen2.5 0.5B (4-bit), Apple M4 with 16 GB, CPU only, Oragon 0.1.18 and Ollama 0.40.19, 29 December 2026. The wait is the median.",
      },
      { kind: "h2", text: "What this means for you" },
      {
        kind: "list",
        items: [
          "Up to 16 at once, the first word usually came in about a tenth of a second on Oragon.",
          "At 32 at once, half of the requests wait for a free place, so the first word takes seconds. Plan for your busiest moment, not your average.",
          "The speed is shared. With 16 at once, each answer gets about 15 tokens a second.",
          "Requests with nothing in common, or long new documents, are slower than this table.",
          "An M4 is a fast laptop chip. A small cloud server will usually be slower.",
        ],
      },
      { kind: "h2", text: "Choosing a model for a CPU" },
      {
        kind: "p",
        text: "Start with the smallest model that gets your task right, then go up only if the answers are not good enough. On the same CPU, one request on its own ran at about 150 tokens a second with the 0.5B model and about 65 with the 1.5B model. The smallest models suit sorting messages and pulling out details. Open questions usually need a larger one.",
      },
      { kind: "h2", text: "Test your own machine" },
      {
        kind: "code",
        lang: "shell",
        code: "pip install oragon\noragon doctor                # what this machine can run\noragon serve qwen2.5-1.5b    # an OpenAI-compatible server",
      },
      {
        kind: "p",
        text: "Then, in a second terminal, send it 1, 8, 16 and 32 requests at once with the same script we publish:",
      },
      {
        kind: "code",
        lang: "shell",
        code: "git clone https://github.com/OragonLabs/oragon-sdk\ncd oragon-sdk\npython benchmarks/concurrency.py --only oragon",
      },
      { kind: "h2", text: "When you do need a GPU" },
      {
        kind: "p",
        text: "Get one when the smallest model that does your job is too slow on your CPU, when you read long new documents all day, or when many people need answers at the same moment. The same code runs on both, so you can start without one.",
      },
      {
        kind: "links",
        items: [
          [
            "The raw CPU results",
            `${GITHUB_URL}/blob/main/benchmarks/results/m4-macbook-16gb-cpu-scenarios.json`,
          ],
          ["How we test, and every other result", `${GITHUB_URL}/tree/main/benchmarks`],
          ["Choosing between Ollama, Oragon, vLLM and llama.cpp", "/labs/notes/ollama-alternative-for-many-users"],
        ],
      },
    ],
  },
  {
    slug: "ollama-tool-calling-not-working",
    title: "Ollama tool calling not working? Five things to check",
    date: "2027-01-01",
    summary:
      "If a local model ignores your tools, calls the wrong one or prints the call as text, check the context length first. Then check these four things.",
    tags: ["Guides", "Ollama", "Agents"],
    body: [
      {
        kind: "p",
        text: "When tool calling fails on Ollama, check the context length first. On a machine with less than 24 GB of graphics memory, Ollama gives a model 4,096 tokens by default. Your tools, instructions and chat history all have to fit in that. When they don't, the start of the prompt can be cut, and the model may never see your tools.",
      },
      { kind: "h2", text: "1. Give it more context" },
      {
        kind: "p",
        text: "Stop Ollama, then start it with a larger context. Ollama's own guide suggests at least 64,000 tokens for agents and coding tools. That needs a lot of memory, so if your machine can't hold it, go as high as it can.",
      },
      {
        kind: "code",
        lang: "shell",
        code: "OLLAMA_CONTEXT_LENGTH=32768 ollama serve\nollama ps    # the CONTEXT column shows what the model really got",
      },
      { kind: "h2", text: "2. Use a model that supports tools" },
      {
        kind: "p",
        text: "Not every model was trained to call tools. Pick one from the tools list in Ollama's library, linked below.",
      },
      { kind: "h2", text: "3. Don't rely on tool_choice" },
      {
        kind: "p",
        text: "Ollama's OpenAI-compatible address does not support tool_choice, so code that uses it to force a call will not get one reliably. Say in your instructions when the tool must be used, and check the reply.",
      },
      { kind: "h2", text: "4. Look for the call in the text" },
      {
        kind: "p",
        text: "Small models sometimes write the call as plain text, so tool_calls is empty and the JSON sits in the message. Print the whole reply before you decide the model ignored you.",
      },
      { kind: "h2", text: "5. Make the choice easier" },
      {
        kind: "list",
        items: [
          "Send only the tools this request could need.",
          "Say in each description when to use the tool, not just what it is.",
          "Use clear argument names, such as order_id instead of id.",
          "Try the next model size up.",
        ],
      },
      { kind: "h2", text: "How much the model and the server matter" },
      {
        kind: "p",
        text: "We sent the same 115 tool-calling cases to Ollama and to Oragon, which we make, using the same model files. A case counts as right only if the tool and its arguments are right, or if nothing was called when nothing should be.",
      },
      {
        kind: "table",
        head: ["Model", "Oragon", "Ollama", "What it means"],
        rows: [
          ["Qwen3 4B", "108", "106", "The best result on both."],
          ["Qwen3 1.7B", "105", "97", "Oragon ahead by 8."],
          ["Qwen3 0.6B", "101", "106", "Ollama ahead by 5."],
          ["Qwen2.5 1.5B", "95", "84", "Oragon ahead by 11."],
          ["Phi-4 mini", "95", "51", "The biggest gap: with this model, the server mattered most."],
          ["Qwen2.5 0.5B", "91", "89", "About even."],
        ],
        caption:
          "Right out of 115. Apple M4 with 16 GB, 19 December 2026, 8,192 tokens of context on both. Your own tools will give different numbers.",
      },
      { kind: "h2", text: "Keep Ollama and let the SDK run the tools" },
      {
        kind: "p",
        text: "The open-source Oragon SDK also works with the Ollama you already run. It picks up tool calls written as text, runs your Python functions, and raises an error when the input is too long for the context size it knows. Used this way, nothing is sent to Oragon.",
      },
      {
        kind: "code",
        lang: "python",
        code: `from oragon import Oragon

def order_status(order_id: str) -> dict:
    """Where an order is, by its number."""
    return {"order_id": order_id, "status": "shipped"}

client = Oragon(base_url="http://localhost:11434/v1", model="qwen3:4b")
reply = client.chat.act(
    messages="Where is my order 1042?",
    tools=[order_status],
)
print(reply.choices[0].message.content)`,
      },
      {
        kind: "links",
        items: [
          ["Ollama: context length", "https://docs.ollama.com/context-length"],
          ["Ollama: models that support tools", "https://ollama.com/search?c=tools"],
          ["Ollama: what its OpenAI-compatible API supports", "https://docs.ollama.com/api/openai-compatibility"],
          ["The 115 test cases", `${GITHUB_URL}/tree/main/benchmarks/quality`],
          [
            "The raw results",
            `${GITHUB_URL}/blob/main/benchmarks/results/m4-macbook-16gb-quality-vs-ollama.json`,
          ],
          ["Use the SDK with any server", `${GITHUB_URL}/blob/main/docs/any-server.md`],
        ],
      },
    ],
  },
  {
    slug: "opencode-local-llm",
    title: "How to use opencode with a local LLM",
    date: "2027-01-01",
    summary:
      "Run the opencode coding agent on a model on your own machine, in four steps, with the full opencode.json to copy.",
    tags: ["Guides", "Coding", "Agents"],
    body: [
      {
        kind: "p",
        text: "opencode is a coding agent for the terminal. It can use any model server that speaks the OpenAI API, so you can run it on your own machine and your code stays there. You need three things: a model server with a large context, a short opencode.json, and a model that supports tools.",
      },
      { kind: "h2", text: "1. Start the model" },
      {
        kind: "code",
        lang: "shell",
        code: "pip install oragon\noragon serve qwen3-4b --context 32768 --lanes 2 --shared-cache 32768",
      },
      {
        kind: "p",
        text: "opencode's own instructions are long, which is why the context is set to 32,768 tokens. It also sends two requests at a time, so it gets two lanes (places for a request to run) that share one memory.",
      },
      { kind: "h2", text: "2. Save opencode.json in your project" },
      {
        kind: "code",
        lang: "shell",
        label: "opencode.json",
        code: `{
  "providers": {
    "local": {
      "name": "Local (served by Oragon)",
      "package": "@opencode/ai/providers/openai-compatible",
      "settings": { "baseURL": "http://127.0.0.1:8080/v1" },
      "models": {
        "qwen3-4b": {
          "name": "Qwen3 4B",
          "capabilities": { "tools": true, "input": ["text"], "output": ["text"] },
          "limit": { "context": 32768, "output": 4096 }
        }
      }
    }
  },
  "model": "local/qwen3-4b"
}`,
      },
      { kind: "h2", text: "3. Open it and ask something" },
      { kind: "code", lang: "shell", code: "opencode" },
      {
        kind: "p",
        text: "The first reply takes the longest, while the model reads opencode's instructions. Qwen3 also thinks before it answers. For a simple question, end your message with /no_think to get a quicker reply.",
      },
      { kind: "h2", text: "4. Pick the right size of model" },
      {
        kind: "p",
        text: "A 4B model suits questions about your code and small edits. Don't expect it to match a large cloud model on long tasks. For those, run the largest model your machine can hold, and change its name in both the command and opencode.json.",
      },
      { kind: "h2", text: "If something goes wrong" },
      {
        kind: "list",
        items: [
          "Connection refused: start the server first, and check that the port in baseURL is the one it printed.",
          "The prompt does not fit: keep --context and limit.context at the same number, 32768 or more.",
          "The computer slows down: close other apps, or use a smaller model.",
        ],
      },
      { kind: "h2", text: "Before you start" },
      {
        kind: "p",
        text: "We tried these steps with opencode 2.6. Oragon runs on macOS and Linux, not Windows yet. Its SDK is open source and its engine is closed source, free up to US$1M a year in revenue. Before the engine first starts, it asks you to agree to send usage counts, and does not run without a yes. Your prompts and code are never part of them. opencode also works with Ollama: its guide is linked below.",
      },
      {
        kind: "links",
        items: [
          ["The full guide, kept up to date", `${GITHUB_URL}/blob/main/docs/integrations.md#use-it-in-opencode`],
          ["Using opencode with Ollama", "https://docs.ollama.com/integrations/opencode"],
          ["If the model ignores its tools", "/labs/notes/ollama-tool-calling-not-working"],
          ["opencode", "https://opencode.ai"],
        ],
      },
    ],
  },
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
