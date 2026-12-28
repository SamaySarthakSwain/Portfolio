import type { Metadata } from "next";
import {
  Space_Grotesk,
  Instrument_Serif,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Samay Sarthak Swain — AI/ML Engineer, Embedded Edge & Full-Stack",
  description:
    "B.Tech CSE (AI/ML) at NIST University (CGPA 8.8/10). 1st Place Odisha AI Hackathon 2026 (Team HEART / AURICARD), IIT Bhubaneswar TechZephyr 4.0 Grand Finalist, NALCO Ex-Intern, IEEE Webmaster.",
  authors: [{ name: "Samay Sarthak Swain" }],
  openGraph: {
    title: "Samay Sarthak Swain — Multimodal AI, Biomedical Signals & Full-Stack",
    description:
      "Building intelligent systems at the intersection of AI, research, embedded hardware, and human-centered interfaces.",
    type: "website",
    images: ["/images/profile/samay-hero.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Samay Sarthak Swain",
    email: "mailto:samaysarthakswain@gmail.com",
    jobTitle: "AI/ML Engineer, Embedded Systems & Full-Stack Developer",
    affiliation: [
      { "@type": "CollegeOrUniversity", name: "NIST University" },
      { "@type": "Organization", name: "IEEE Student Branch, NIST University" },
    ],
    sameAs: [
      "https://github.com/SamaySarthakSwain",
      "https://www.linkedin.com/in/samay-sarthak-swain-b9a277330/",
      "https://real-heart-pulse.vercel.app/",
      "https://letsexploreit.lovable.app/",
    ],
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full swiss-grid-bg text-[var(--ink-primary)] selection:bg-[var(--accent-signal)] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
