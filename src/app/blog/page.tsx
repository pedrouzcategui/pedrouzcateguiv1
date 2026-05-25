import { getPosts } from "@/lib/posts.plugin";
import BlogPost from "./components/BlogPost";

export type PostMetadata = {
  id: string;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
};

export const metadata = {
  title: "Blog | Pedro Uzcátegui",
  description:
    "Read my latest articles on software development, A.I, and life in general.",
  alternates: {
    canonical: "https://pedrouzcategui.com/blog",
  },
  openGraph: {
    title: "Blog | Pedro Uzcátegui",
    description:
      "Read my latest articles on software development, A.I, and life in general.",
    url: "https://pedrouzcategui.com/blog",
    type: "website",
    images: [
      {
        url: "https://pedrouzcategui.com/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "Pedro Uzcátegui Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Pedro Uzcátegui",
    description:
      "Read my latest articles on software development, A.I, and life in general.",
    images: ["https://pedrouzcategui.com/og-home.jpg"],
  },
};

export default async function BlogPage() {
  const postsx = await getPosts();
  return (
    <>
      {/* Header Section */}
      <header className="text-center mb-16">
        <h1 className="text-4xl font-medium mb-6 tracking-tight">Blog</h1>
      </header>

      {/* Blog Post Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {postsx.map(
          ({
            default: _,
            metadata,
          }: {
            default: any;
            metadata: PostMetadata;
          }) => {
            return <BlogPost {...metadata} key={metadata.id} />;
          },
        )}
      </div>
    </>
  );
}
