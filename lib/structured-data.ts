import { DOCS_URL, GITHUB_URL, SITE_NAME, SITE_URL } from "./site";
import { PYPI_URL } from "./sdk";
import type { Note } from "./notes";

/* What search engines and AI assistants are told about us, as schema.org
   data. Two names, never mixed: Oragonlabs (also written Oragon Labs) is the
   company; Oragon is its engine and SDK. Only facts the pages already state. */

const COMPANY_ID = `${SITE_URL}/#company`;
const ORAGON_ID = `${SITE_URL}/sdk#oragon`;
const context = { "@context": "https://schema.org" };

/** The company and its website. On the homepage. */
export const COMPANY_DATA = {
  ...context,
  "@graph": [
    {
      "@type": "Organization",
      "@id": COMPANY_ID,
      name: SITE_NAME,
      alternateName: "Oragon Labs",
      url: SITE_URL,
      logo: `${SITE_URL}/apple-icon`,
      description:
        "An AI research lab that builds the Oragon engine and SDK, small language models, and products that run on them.",
      sameAs: ["https://github.com/OragonLabs", "https://www.linkedin.com/company/oragonlabs"],
    },
    { "@type": "WebSite", name: SITE_NAME, url: SITE_URL, publisher: { "@id": COMPANY_ID } },
  ],
};

/** Oragon, the engine and SDK. On /sdk. */
export const ORAGON_DATA = {
  ...context,
  "@type": "SoftwareApplication",
  "@id": ORAGON_ID,
  name: "Oragon",
  alternateName: "Oragon SDK",
  description:
    "An inference engine and SDK for running language models and voice on your own machines, for many requests at once, on CPU or GPU.",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "macOS, Linux",
  url: `${SITE_URL}/sdk`,
  downloadUrl: PYPI_URL,
  softwareHelp: { "@type": "CreativeWork", url: DOCS_URL },
  sameAs: [GITHUB_URL, PYPI_URL],
  publisher: { "@type": "Organization", "@id": COMPANY_ID, name: SITE_NAME, url: SITE_URL },
};

/** One field note. On its own page. */
export const noteData = (note: Note) => ({
  ...context,
  "@type": "BlogPosting",
  headline: note.title,
  description: note.summary,
  datePublished: note.date,
  url: `${SITE_URL}/labs/notes/${note.slug}`,
  about: { "@type": "SoftwareApplication", "@id": ORAGON_ID, name: "Oragon", url: `${SITE_URL}/sdk` },
  author: { "@type": "Organization", "@id": COMPANY_ID, name: SITE_NAME, url: SITE_URL },
  publisher: { "@type": "Organization", "@id": COMPANY_ID, name: SITE_NAME, url: SITE_URL },
});
