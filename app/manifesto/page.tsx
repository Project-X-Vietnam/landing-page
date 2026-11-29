import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { ManifestoArticle } from "@/components/ManifestoSection";

const description =
  "Project X Vietnam's manifesto: the real gap was never the tool, but the knowledge and the trusted network to adopt it.";

export const metadata: Metadata = {
  title: "The plan: tech, for good, for Vietnam | Project X Vietnam",
  description,
  alternates: { canonical: "/manifesto" },
  openGraph: {
    title: "The plan: tech, for good, for Vietnam",
    description,
    url: "https://projectxvietnam.org/manifesto",
    type: "article",
    siteName: "Project X Vietnam",
  },
  twitter: {
    card: "summary_large_image",
    title: "The plan: tech, for good, for Vietnam",
    description,
  },
};

export default function ManifestoPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-white text-[#183253]">
      <SiteNav />
      <ManifestoArticle />
      <SiteFooter />
    </main>
  );
}
