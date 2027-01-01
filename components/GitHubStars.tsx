import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { GITHUB_API_URL } from "@/lib/site";
import { Star } from "./Icons";

/* The SDK repository's star count, kept current without a deploy: the page
   asks GitHub again at most once an hour, on the server, so a visitor's
   browser never does. */
const REFRESH_SECONDS = 3600;

async function starCount(): Promise<number | null> {
  try {
    const res = await fetch(GITHUB_API_URL, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: REFRESH_SECONDS },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
    const { stargazers_count: count } = await res.json();
    if (typeof count !== "number") throw new Error("GitHub sent no star count");
    return count;
  } catch (error) {
    // While building, GitHub being down must not stop a deploy: show no
    // number. Later, failing the refresh makes Next keep the page it already
    // has, with the last good number, and try again.
    if (process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD) return null;
    throw error;
  }
}

/** A star and the count, to sit inside a link to the repository. */
export default async function GitHubStars() {
  const count = await starCount();
  if (count === null) return null;
  const shown = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(count);
  return (
    <span className="inline-flex items-center gap-1.5 border-l border-current/30 pl-2.5 tabular-nums">
      <Star /> {shown}
      <span className="sr-only">{count === 1 ? "star" : "stars"}</span>
    </span>
  );
}
