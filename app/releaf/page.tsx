import type { Metadata } from "next";
import ReleafCaseStudy from "../components/ReleafCaseStudy";

export const metadata: Metadata = {
  title: "Releaf — Case study",
  description:
    "Product design case study: an AI IBD companion with voice flare logging and photo-based meal tracking.",
};

export default function ReleafPage() {
  return <ReleafCaseStudy />;
}
