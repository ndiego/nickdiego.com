import type { Metadata } from "next";
import { Link } from "@/components/ui/link";

const description =
  "Growth & Data at Automattic, WordPress Core contributor, builder of Spellbinder, and retired hospitality marketer.";

export const metadata: Metadata = {
  title: "About",
  description,
  openGraph: {
    title: "About",
    description,
    url: "/about",
    images: [
      {
        url: "/api/og?title=About&subtitle=Nick Diego",
        width: 1200,
        height: 630,
        alt: "About Nick Diego",
      },
    ],
  },
  twitter: {
    title: "About",
    description,
    images: ["/api/og?title=About&subtitle=Nick Diego"],
  },
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-6 md:py-12">
      <h1 className="text-[var(--text-heading)] text-3xl font-medium mb-8">
        Hi, I&apos;m Nick.
      </h1>

      <div className="space-y-6">
        <p className="text-copy text-pretty leading-relaxed">
          I&apos;m a developer and WordPress Core contributor with experience
          building and maintaining a range of tools and products. I work on the
          Growth &amp; Data team at{" "}
          <Link href="https://automattic.com">Automattic</Link>, where
          I&apos;m currently working on{" "}
          <Link href="https://wordpress.studio">WordPress Studio</Link>. I
          also contribute to the WordPress project across the Meta, Core AI,
          and Core teams.
        </p>

        <p className="text-copy text-pretty leading-relaxed">
          On the side, I build{" "}
          <Link href="https://spellbinder.gg">Spellbinder</Link>, a platform
          for Magic: The Gathering discovery, analysis, deck building, and
          collection management. It&apos;s built with Next.js and powered by
          AI-driven workflows.
        </p>

        <p className="text-copy text-pretty leading-relaxed">
          This site is where I share ongoing work, AI workflows, code snippets,
          WordPress tutorials, and personal updates along the way.
        </p>

        <p className="text-copy text-pretty leading-relaxed">
          For more on what I&apos;m working on, check out the{" "}
          <Link href="/projects">projects</Link> page. If you&apos;d like to
          reach out, you can find me at{" "}
          <Link href="https://x.com/nickmdiego">@nickmdiego</Link> or through
          the social links below.
        </p>
      </div>
    </div>
  );
}
