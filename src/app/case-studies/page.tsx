import SectionLabel from "@/components/SectionLabel";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Case Studies | Pedro Uzcátegui",
  description:
    "Case studies on AI and automation systems built by Pedro Uzcátegui.",
  alternates: {
    canonical: "https://pedrouzcategui.com/case-studies",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function CaseStudiesPage() {
  return (
    <div className="page-ambient min-h-screen font-sans text-secondary">
      <div className="w-[95%] mx-auto pt-32 pb-24">
        <SectionLabel>Case Studies</SectionLabel>
        <CaseStudy />
      </div>
    </div>
  );
}

const CaseStudy = () => {
  return (
    <div>
      <h3>This is the title of the case study</h3>
      <p>This is a paragraph of what was done in this Case Study</p>
      <span>This</span> <span>Are</span> <span>The</span>{" "}
      <span>Categories</span>
      <button>
        <Link href={`/case-study/url`}>Link to read the case study</Link>
      </button>
    </div>
  );
};
