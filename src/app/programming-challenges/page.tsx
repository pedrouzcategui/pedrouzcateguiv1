import ChallengeCard from "./components/ChallengeCard";
import { getProgrammingChallenges } from "@/lib/programming-challenges";

export const metadata = {
  title: "Programming Challenges | Pedro Uzcátegui",
  description:
    "LeetCode-style programming challenges with solutions and explanations.",
  alternates: {
    canonical: "https://pedrouzcategui.com/programming-challenges",
  },
  openGraph: {
    title: "Programming Challenges | Pedro Uzcátegui",
    description:
      "LeetCode-style programming challenges with solutions and explanations.",
    url: "https://pedrouzcategui.com/programming-challenges",
    type: "website",
    images: [
      {
        url: "https://pedrouzcategui.com/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "Programming challenges by Pedro Uzcátegui",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Programming Challenges | Pedro Uzcátegui",
    description:
      "LeetCode-style programming challenges with solutions and explanations.",
    images: ["https://pedrouzcategui.com/og-home.jpg"],
  },
};

export default async function ProgrammingChallengesPage() {
  const challenges = await getProgrammingChallenges();

  return (
    <>
      <header className="text-center mb-16">
        <h1 className="text-4xl font-medium mb-6 tracking-tight">
          Programming Challenges
        </h1>
      </header>

      <div className="space-y-6">
        {challenges.map((challenge) => (
          <ChallengeCard
            key={`${challenge.number}-${challenge.slug}`}
            number={challenge.number}
            slug={challenge.slug}
            title={challenge.title}
            difficulty={challenge.difficulty}
            excerpt={challenge.excerpt}
          />
        ))}
      </div>
    </>
  );
}
