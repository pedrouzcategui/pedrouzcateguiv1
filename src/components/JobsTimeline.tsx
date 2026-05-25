"use client";
import { useRef } from "react";
import SectionLabel from "./SectionLabel";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Badge from "./Badge";

gsap.registerPlugin(ScrollTrigger);

type JobExperienceProps = {
  id: string; // Added ID for the counter
  job_title: string;
  company: string;
  description: string;
  from: Date;
  to: Date | "NOW";
  tags?: string[];
};

const jobExperiences: JobExperienceProps[] = [
  {
    id: "1",
    job_title: "Director of Tech",
    company: "Gym Member Machine",
    description:
      "I now lead the technical direction of the company, aligning product decisions with operations and building systems that scale across teams.",
    from: new Date("2026-05-01"),
    to: "NOW",
    tags: [
      "Leadership",
      "AI Automation",
      "Systems Design",
      "Product Strategy",
      "Cloudflare",
    ],
  },
  {
    id: "2",
    job_title: "Operations Specialist",
    company: "Gym Member Machine",
    description:
      "I'm now deeply involved in crucial company projects, collaborating closely with other departments. My focus has broadened from solely building automations to also critically evaluating the strategic value and implementation feasibility of departmental requests.",
    from: new Date("2025-02-01"),
    to: new Date("2026-05-01"),
    tags: ["Python", "Make", "Zapier", "N8N", "ClickUp", "Cloudflare"],
  },
  {
    id: "3",
    job_title: "Automation Specialist",
    company: "Gym Member Machine",
    description:
      "As an automation specialist, I bring expertise in utilizing various tools such as GoHighLevel, ClickUp, Airtable, Make, and Zapier to streamline processes. Additionally, I possess the ability to code custom automations, work with APIs, and resolve client issues through effective communication and troubleshooting. With a strong focus on optimizing efficiency, I am committed to delivering exceptional results that drive business success.",
    from: new Date("2023-01-01"),
    to: new Date("2025-02-01"),
    tags: [
      "JavaScript",
      "Python",
      "Make",
      "GoHighLevel",
      "ClickUp",
      "Airtable",
      "Zapier",
    ],
  },
  {
    id: "4",
    job_title: "Full Stack Web Developer",
    company: "Ingeniust",
    description:
      "Helped build a rental car and boat rental applications using React.js, Vue.js, Laravel, Redux, component design with Storybook, as well as the usage of SSH, FTPs, and Linux for deployment.",
    from: new Date("2022-09-01"),
    to: new Date("2023-02-01"),
    tags: [
      "React.js",
      "Next.js",
      "Vue.js",
      "Redux.js",
      "React Query",
      "Tailwind.css",
      "Node.js",
      "Laravel",
    ],
  },
  {
    id: "5",
    job_title: "Full Stack Developer",
    company: "Chase B Snow Consulting",
    description:
      "Working with Integromat/Make, APIs and QA Testing for our clients. Created multiple integrations using Slack, Facebook Marketing (Insights) API, GoHighLevel, ClickUp, Google Spreadsheets and a lot more of APIs. Also developed a GHL Theme Customizer with React.js to modify dashboards.",
    from: new Date("2021-09-01"),
    to: new Date("2022-09-01"),
    tags: [
      "Integromat/Make",
      "APIs",
      "QA Testing",
      "Slack",
      "Facebook Marketing API",
      "Google Spreadsheets",
    ],
  },
];

const formatJobDate = (date: Date | "NOW"): string => {
  if (date === "NOW") return "Present";

  return date.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
};

type JobExperienceGroup = {
  company: string;
  jobs: JobExperienceProps[];
};

const getExperienceGroups = (
  jobs: JobExperienceProps[],
): JobExperienceGroup[] => {
  return jobs.reduce<JobExperienceGroup[]>((groups, job) => {
    const currentGroup = groups[groups.length - 1];

    if (currentGroup?.company === job.company) {
      currentGroup.jobs.push(job);
      return groups;
    }

    groups.push({ company: job.company, jobs: [job] });
    return groups;
  }, []);
};

const JobExperience = ({
  job_title,
  description,
  from,
  to,
  tags,
}: JobExperienceProps) => {
  return (
    <div className="grid gap-6 border-t border-terciary/40 py-7 first:border-t-0 first:pt-0 last:pb-0 lg:grid-cols-[minmax(220px,0.7fr)_minmax(0,1.5fr)] lg:gap-10">
      <div className="min-w-0">
        <h2 className="mb-3 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          {job_title}
        </h2>
        <span className="text-sm font-light text-foreground/55">
          {formatJobDate(from)} - {formatJobDate(to)}
        </span>
      </div>

      <div className="flex min-w-0 flex-col gap-5">
        <p className="max-w-4xl text-base font-normal leading-7 text-foreground/85 md:text-lg">
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {tags?.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      </div>
    </div>
  );
};

const ExperienceGroup = ({ group }: { group: JobExperienceGroup }) => {
  return (
    <article className="job-item surface-glass rounded-3xl p-6 opacity-0 translate-y-12 md:p-8">
      <header className="mb-8 flex flex-col gap-3 border-b border-terciary/40 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-indigo-300/80">
            Company
          </p>
          <h3 className="text-2xl font-semibold text-foreground md:text-3xl">
            {group.company}
          </h3>
        </div>
        <span className="w-fit rounded-full border border-terciary/60 px-3 py-1 text-xs uppercase tracking-[0.18em] text-foreground/60">
          {group.jobs.length} {group.jobs.length === 1 ? "role" : "roles"}
        </span>
      </header>

      <div>
        {group.jobs.map((job) => (
          <JobExperience key={job.id} {...job} />
        ))}
      </div>
    </article>
  );
};

export const JobsExperience = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const experienceGroups = getExperienceGroups(jobExperiences);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(".job-item");

      items.forEach((item) => {
        gsap.to(item, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power4.out",
          scrollTrigger: {
            trigger: item, // Each item is its own trigger
            start: "top 85%", // Starts when the top of the item hits 85% of viewport
            // toggleActions: "play reverse play reverse",
          },
        });
      });
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className="content-gradient-panel mt-20 min-h-screen rounded-4xl px-4 py-16 md:px-8 md:py-20"
    >
      <header className="mb-24">
        <SectionLabel>Work Experience</SectionLabel>
      </header>

      <div className="space-y-6">
        {experienceGroups.map((group) => (
          <ExperienceGroup key={group.company} group={group} />
        ))}
      </div>
    </section>
  );
};
