import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/sections/Footer";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

// Brand book: Inter (SIL OFL). Variable axis so the wordmark's 450 suffix
// weight is available alongside the 600 it locks up against.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const TITLE =
  "Oragonlabs | AI research lab: AI you own, instead of AI you rent";
const DESCRIPTION =
  "Oragonlabs is an AI research lab building private AI you own: the Oragon engine and SDK, small language models (coming soon), and products such as Voiceit.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
