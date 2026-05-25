import SectionLabel from "@/components/SectionLabel";
import { getProjectBySlug } from "@/lib/projects.plugin";
import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";

const baseUrl = "https://pedrouzcategui.com";

type Params = {
  params: { project: string } | Promise<{ project: string }>;
};

type ProjectPageMetadata = {
  title?: string;
  excerpt?: string;
  slug?: string;
  tech?: string[];
  date?: string;
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { project } = (await params) as { project: string };
  const projectModule = await getProjectBySlug(project);

  if (!projectModule) {
    return {
      title: "Project Not Found | Pedro Uzcátegui",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const metadata = (projectModule.metadata ?? {}) as ProjectPageMetadata;
  const slug = metadata.slug ?? project;
  const title = metadata.title ?? slug;
  const description =
    metadata.excerpt ||
    `${title} project breakdown by Pedro Uzcátegui, including implementation details and outcomes.`;
  const canonicalUrl = `${baseUrl}/projects/${slug}`;

  return {
    title: `${title} | Projects | Pedro Uzcátegui`,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: "article",
      images: [
        {
          url: "/og-home.jpg",
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-home.jpg"],
    },
  };
}

export default async function Page({ params }: Params) {
  const { project } = (await params) as { project: string };
  const projectModule = await getProjectBySlug(project);
  if (!projectModule) return notFound();

  const ProjectContent = projectModule.default;
  const metadata = (projectModule.metadata ?? {}) as ProjectPageMetadata;
  const slug = metadata.slug ?? project;
  const title = metadata.title ?? slug;
  const description = metadata.excerpt;
  const canonicalUrl = `${baseUrl}/projects/${slug}`;
  const projectStructuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: title,
    description,
    url: canonicalUrl,
    datePublished: metadata.date,
    creator: {
      "@type": "Person",
      name: "Pedro Uzcátegui",
    },
    keywords: metadata.tech,
  };

  return (
    <div>
      <Script
        id="project-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectStructuredData),
        }}
      />
      <SectionLabel>{title}</SectionLabel>
      {metadata.excerpt && <p>{metadata.excerpt}</p>}
      <div className="mt-6">
        <ProjectContent />
      </div>
    </div>
  );
}
