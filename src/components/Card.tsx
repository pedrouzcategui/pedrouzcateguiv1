import Link from "next/link";

export type CardProps = {
  title: string;
  image?: string;
  media?: React.ReactNode;
  href: string;
  tags: string[];
  category: string;
};

const Card = ({ title, image, media, href, tags, category }: CardProps) => {
  return (
    <Link href={href} className="block h-full">
      <div className="relative flex h-full flex-col w-full cursor-pointer rounded-2xl border border-terciary/50 bg-(--card-bg)/90 p-4 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.22),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_30%)] opacity-70" />

        {/* Image Container */}
        <div className="relative overflow-hidden aspect-6/3 rounded-xl bg-(--card-media-bg) border border-white/10">
          {media ? (
            media
          ) : (
            <img
              src={`/projects/${image}`}
              alt={title}
              className="w-full h-full object-cover"
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/35 via-transparent to-transparent" />
        </div>

        {/* Content Area */}
        <div className="relative z-10 mt-4 flex flex-1 flex-col gap-2 pb-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-2 md:max-w-[80%] md:pr-4">
              <h3 className="text-lg font-semibold uppercase text-foreground tracking-[0.12em]">
                {title}
              </h3>
            </div>

            <div className="flex shrink-0 gap-2 text-foreground/70 text-[10px] font-normal uppercase tracking-[0.18em]">
              <span>{category}</span>
              {" - "}
              <span>2025</span>
            </div>
          </div>
        </div>

        {/* Tags / Skills - anchored bottom-left for equal alignment */}
        <div className="absolute bottom-4 left-4 right-4 overflow-hidden whitespace-nowrap text-foreground/65">
          <p className="text-xs md:text-sm uppercase font-light">
            {tags?.join(", ")}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default Card;
