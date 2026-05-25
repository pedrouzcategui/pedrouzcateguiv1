import { workflows } from "./workflows";
import Card from "@/components/Card";
import Image from "next/image";

export const metadata = {
  title: "n8n Templates | Pedro Uzcátegui",
  description: "Curated n8n workflow templates and automations.",
  alternates: { canonical: "https://pedrouzcategui.com/n8n" },
  openGraph: {
    title: "n8n Templates | Pedro Uzcátegui",
    description: "Curated n8n workflow templates and automations.",
    url: "https://pedrouzcategui.com/n8n",
    type: "website",
    images: [
      {
        url: "https://pedrouzcategui.com/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "n8n templates by Pedro Uzcátegui",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "n8n Templates | Pedro Uzcátegui",
    description: "Curated n8n workflow templates and automations.",
    images: ["https://pedrouzcategui.com/og-home.jpg"],
  },
};

export default function N8NTemplatesPage() {
  return (
    <>
      <header className="text-center mb-16">
        <h1 className="text-4xl text-secondary font-medium mb-6 tracking-tight">
          n8n Templates
        </h1>
      </header>

      <div className="grid auto-rows-fr items-stretch gap-6 grid-cols-1 sm:grid-cols-3">
        {workflows.map((workflow) => (
          <WorkflowCard key={workflow.id} workflow={workflow} />
        ))}
      </div>
    </>
  );
}

const WorkflowCard = ({
  workflow,
}: {
  workflow: (typeof workflows)[number];
}) => {
  return (
    <Card
      href={`/n8n/${workflow.id}`}
      title={workflow.title}
      category="Template"
      tags={workflow.tags}
      media={
        <div>
          <div className="relative aspect-video w-full overflow-hidden rounded-t-2xl bg-black/20">
            <Image
              src={"/n8n-example-workflow.webp"}
              alt="n8n workflow example"
              fill
              className="object-cover"
              sizes="(min-width: 640px) 50vw, 100vw"
              priority={false}
            />
          </div>

          <div className="p-4">
            <div className="flex items-center justify-between">
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-white/70">
                {workflow.stat}
              </span>
            </div>

            <p className="mt-4 text-xs md:text-sm text-gray-400">
              {workflow.description}
            </p>
          </div>
        </div>
      }
    />
  );
};
