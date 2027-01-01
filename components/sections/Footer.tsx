import { Logo } from "../Brand";
import DocsLink from "../DocsLink";
import { CHANGELOG_URL, DOCS_URL, GITHUB_URL, SIGN_IN_URL, SIGN_UP_URL } from "@/lib/site";

const COLUMNS = [
  {
    head: "Company",
    links: [
      ["About us", "/about"],
      ["Products", "/products"],
      ["Voiceit", "https://voiceit.oragonlabs.com/"],
      // Hidden for now, with the page: ["Investors", "/investors"],
    ],
  },
  {
    head: "Explore",
    links: [
      ["Home", "/"],
      ["Labs", "/labs"],
      ["Field notes", "/labs/notes"],
      ["Benchmarks", "/labs/notes/oragon-vs-ollama"],
      ["Oragon models", "/models"],
      ["Oragon SDK", "/sdk"],
      ["Docs", DOCS_URL],
      ["Changelog", CHANGELOG_URL],
      ["Oragon on PyPI", "https://pypi.org/project/oragon/"],
      ["Sign up", SIGN_UP_URL],
      ["Sign in", SIGN_IN_URL],
    ],
  },
  {
    head: "Contact",
    links: [
      ["hello@oragonlabs.com", "mailto:hello@oragonlabs.com"],
      ["Partner with us", "/#contact"],
      ["Privacy policy", "/privacy"],
    ],
  },
  {
    head: "Follow",
    links: [
      ["GitHub", GITHUB_URL],
      ["LinkedIn", "https://www.linkedin.com/company/oragonlabs"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-bone">
      <div className="px-5 py-16 md:px-12">
        <div className="mx-auto max-w-[1180px]">
          {/* Side-by-side only from `lg`. At `md` the blurb and the three link
              columns together need more width than the viewport has, and
              "hello@oragonlabs.com" is one unbreakable 157px word — it pushed
              the page into horizontal scroll on phones in landscape. */}
          <div className="flex flex-col justify-between gap-10 lg:flex-row">
            <div className="max-w-[38ch]">
              <Logo />
              <p className="mt-5 text-[15px] leading-relaxed text-ink-2">
                Oragonlabs is an AI research lab developing mission-critical
                solutions that are sovereign and affordable for businesses,
                governments and everyday people in emerging markets.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-14 gap-y-8 sm:grid-cols-4">
              {COLUMNS.map((col) => (
                <div key={col.head}>
                  <p className="eyebrow mb-4 md:mb-4">{col.head}</p>
                  {/* Rows are touch-sized on mobile and tighten back up on
                      desktop, where the pointer is precise. */}
                  <ul className="space-y-0 md:space-y-2.5">
                    {col.links.map(([label, href]) => {
                      const external = href.startsWith("http");
                      // The docs open in this tab and remember the page
                      // they were opened from, for their "← Back" links.
                      if (href === DOCS_URL) {
                        return (
                          <li key={label}>
                            <DocsLink className="inline-flex min-h-11 items-center text-[14.5px] text-ink-2 transition-colors hover:text-ink md:min-h-0">
                              {label}
                            </DocsLink>
                          </li>
                        );
                      }
                      return (
                        <li key={label}>
                          <a
                            href={href}
                            target={external ? "_blank" : undefined}
                            rel={external ? "noreferrer" : undefined}
                            className="inline-flex min-h-11 items-center text-[14.5px] text-ink-2 transition-colors hover:text-ink md:min-h-0"
                          >
                            {label}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="rule-dashed mt-14 flex flex-col justify-between gap-3 pt-7 text-[13px] text-grey sm:flex-row">
            <p>© {new Date().getFullYear()} Oragonlabs. All rights reserved.</p>
            <p>Sovereign. Close. Open. Within reach.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
