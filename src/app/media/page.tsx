import type { Metadata } from "next";
import Image from "next/image";
import { DownloadIcon } from "lucide-react";
import { Link } from "@/components/ui/link";

const description =
  "Headshot and bio for Nick Diego, for use by event organizers, podcast hosts, and publications.";

export const metadata: Metadata = {
  title: "Media",
  description,
  openGraph: {
    title: "Media",
    description,
    url: "/media",
    images: [
      {
        url: "/api/og?title=Media&subtitle=Headshot and bio",
        width: 1200,
        height: 630,
        alt: "Media resources for Nick Diego",
      },
    ],
  },
  twitter: {
    title: "Media",
    description,
    images: ["/api/og?title=Media&subtitle=Headshot and bio"],
  },
  alternates: {
    canonical: "/media",
  },
};

export default function MediaPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-6 md:py-12">
      <h1 className="text-3xl font-medium mb-4">Media</h1>

      <p className="text-copy text-pretty leading-relaxed mb-12">
        A headshot and bio for event organizers, podcast hosts, and
        publications. Feel free to use them wherever you need to introduce me.
      </p>

      <div className="space-y-16">
        <section>
          <h2 className="text-2xl font-medium mb-6">Headshot</h2>
          <div className="flex flex-col sm:flex-row gap-6 sm:items-end">
            <Image
              src="/images/avatar.png"
              alt="Headshot of Nick Diego"
              width={506}
              height={507}
              className="w-56 h-auto rounded-xl border border-border"
            />
            <div className="space-y-3">
              <a
                href="/images/avatar.png"
                download="nick-diego-headshot.png"
                className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-80"
              >
                <DownloadIcon className="size-4" aria-hidden="true" />
                Download headshot
              </a>
              <p className="text-sm text-muted-foreground">PNG, 506 × 507</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-medium mb-6">Bio</h2>
          <div className="space-y-6">
            <p className="text-copy text-pretty leading-relaxed">
              Nick Diego is a developer and WordPress Core contributor on the
              Growth &amp; Data team at{" "}
              <Link href="https://automattic.com">Automattic</Link>, currently
              working on{" "}
              <Link href="https://wordpress.studio">WordPress Studio</Link>.
              Nick also contributes to the WordPress project across the Meta,
              Core AI, and Core teams.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-medium mb-6">Get in touch</h2>
          <p className="text-copy text-pretty leading-relaxed">
            Need something else, like a different photo or a longer bio? Reach
            out at <Link href="https://x.com/nickmdiego">@nickmdiego</Link>.
            You can also find past talks on the{" "}
            <Link href="/speaking">speaking</Link> page.
          </p>
        </section>
      </div>
    </div>
  );
}
