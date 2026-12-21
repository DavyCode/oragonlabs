/**
 * Releases of the Oragon SDK (`pip install oragon`), newest first, in plain
 * words. The full record is CHANGELOG.md in the SDK. A release with no
 * `version` is the next one: it shows as "Next release" until it is on PyPI,
 * then gets its version and date here.
 */
export type Release = {
  version: string | null;
  date: string | null; // ISO date it reached PyPI
  changes: string[];
};

export const RELEASES: Release[] = [
  {
    version: null,
    date: null,
    changes: [
      "Free chat runs up to 16 requests at once, up from 4.",
      "Text to speech says its first word sooner: about 0.16 s on an Apple M4.",
      "Document answers are checked against their sources. Free accounts get 5,000 checks a month.",
      "Small models choose more reliably between calling a tool and answering.",
      "JSON that must match a schema is about four times faster with several requests at once.",
      "A slow or unreachable licence server no longer holds up a start.",
      "A fair warning at 50%, 80% and 95% before chat needs a free account.",
      "Chat with open models is never slowed.",
      "Linux from Ubuntu 20.04, Debian 11 and Red Hat 8.",
    ],
  },
  {
    version: "0.1.10",
    date: "2026-12-17",
    changes: [
      "Text to speech: client.audio.speak(text).",
      "Voice calls: client.voice.open() starts a spoken conversation.",
      "Phone and browser calls on paid plans.",
      "Use the SDK with any server: Oragon(base_url=...).",
      "ORAGON_AUTO_DOWNLOAD=0 keeps the SDK off the network unless you ask.",
      "A setting the engine cannot read is refused at once, instead of waiting.",
      "Every error the SDK raises can be imported from oragon.",
      "Clearer names for settings, and python -m oragon --version.",
    ],
  },
  {
    version: "0.1.8",
    date: "2026-12-14",
    changes: [
      "More throughput on CPU, on machines with four or more cores.",
      "Streamed answers end on time, and run faster on Apple GPUs.",
      "A running engine still answers to a renamed model's old name.",
    ],
  },
  {
    version: "0.1.7",
    date: "2026-12-14",
    changes: [
      "The SDK is open source, and one small package.",
      "Open models download only from Oragon's signed catalogue.",
      "Faster answers that repeat their input, on by default.",
      "More lanes finish more work: eight lanes finish 67% more on an Apple GPU.",
      "Back on the CPU when the GPU fails.",
      "Transcription favours your own words: vocabulary=[...].",
      "Long recordings show progress and can be stopped.",
      "Device tokens, for applications you ship.",
    ],
  },
];

/** The newest version on PyPI. */
export const LATEST = RELEASES.find((r) => r.version)?.version ?? "";

export function releaseDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
