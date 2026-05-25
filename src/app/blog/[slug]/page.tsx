import { getBlogPostObject } from "@/lib/posts.plugin";
import type { Metadata } from "next";
import Script from "next/script";

const baseUrl = "https://pedrouzcategui.com";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // 1. Await the params to get the slug
  const { slug } = await params;
  const fileName = `${slug}.mdx`;

  // 2. Fetch the actual metadata from your MDX file
  // We wrap this in a try/catch in case the file name doesn't exist
  try {
    const { metadata } = await getBlogPostObject(fileName);
    const canonicalUrl = `${baseUrl}/blog/${slug}`;
    const description =
      metadata.excerpt ||
      metadata.description ||
      `Read more about ${metadata.title}`;

    return {
      title: `${metadata.title} | Pedro Uzcátegui`,
      description,
      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        title: metadata.title,
        description,
        url: canonicalUrl,
        siteName: "Pedro Uzcátegui",
        type: "article",
        publishedTime: metadata.date, // Uses the date from your MDX frontmatter
        authors: [metadata.author || "Pedro Uzcátegui"],
        images: [
          {
            url: "/og-home.jpg",
            width: 1200,
            height: 630,
            alt: metadata.title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: metadata.title,
        description,
        images: ["/og-home.jpg"],
      },
    };
  } catch (error) {
    // Fallback metadata if the file isn't found
    return {
      title: "Post Not Found | Pedro Uzcátegui",
      robots: {
        index: false,
        follow: false,
      },
    };
  }
}

const BlogPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const fileName = `${slug}.mdx`;

  // This call is cached by Next.js, so it doesn't repeat the file-read
  // performed in generateMetadata
  const { default: Post, metadata } = await getBlogPostObject(fileName);
  const canonicalUrl = `${baseUrl}/blog/${slug}`;
  const description =
    metadata.excerpt ||
    metadata.description ||
    `Read more about ${metadata.title}`;
  const blogPostingStructuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: metadata.title,
    description,
    datePublished: metadata.date,
    author: {
      "@type": "Person",
      name: metadata.author || "Pedro Uzcátegui",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    url: canonicalUrl,
  };

  return (
    <article className="max-w-2xl mx-auto py-10">
      <Script
        id="blog-post-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogPostingStructuredData),
        }}
      />
      <header className="mb-8">
        <h1 className="text-4xl font-bold mb-4">{metadata.title}</h1>
        <div className="text-gray-500 text-sm">
          <span>{metadata.date}</span>
          <span className="mx-2">•</span>
          <span>{metadata.author}</span>
        </div>
      </header>

      {/* The actual MDX content */}
      <div className="prose lg:prose-xl">
        <Post />
      </div>
    </article>
  );
};

export default BlogPage;
