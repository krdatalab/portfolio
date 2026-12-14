import ArticleCard from "../components/ArticleCard";
import CurrentFocusWidget from "../components/CurrentFocusWidget";
import Link from "next/link";
import WorkWidget from "../components/WorkWidget";
import SkillsWidget from "../components/SkillsWidget";
import { experiences } from "../data/experience";

export const metadata = {
  title: "Portfolio - Home",
  description: "Home page of my portfolio.",
};

const articles = [
  {
    date: "Nov 2026",
    dateTime: "2026-11",
    title: "Accessible Canvas course development",
    content:
      "At Ensign College, I transform institute manuals and materials into accessible Canvas lessons and assessments for judiciary-impacted learners. I use AI-assisted HTML, carefully review the content, and align lessons with course objectives and institute requirements.",
    link: "/projects",
  },
  {
    date: "2024",
    dateTime: "2024",
    title: "Laboratory Research",
    content:
      "My research experience includes reproducible laboratory methods, experimental data analysis, safety documentation, and clear reporting of findings.",
    link: "/projects",
  },
  {
    date: "Jul 2026",
    dateTime: "2026-07",
    title: "Business Intelligence Coursework",
    content:
      "Through SQL, Python, Power BI, Tableau, and Scrum leadership, I organize tasks, analyze progress, and communicate project priorities.",
    link: "/projects",
  },
];

const latestArticles = [...articles].sort((a, b) => b.dateTime.localeCompare(a.dateTime));

const skills = [
  { name: "Python", icon: "/portfolio/python.svg", proficiency: 30 },
  { name: "SQL", icon: "/portfolio/sql.svg", proficiency: 20 },
  { name: "Power BI", icon: "/portfolio/powerbi.svg", proficiency: 20 },
  { name: "Tableau", icon: "/portfolio/tableau.svg", proficiency: 20 },
  { name: "GitHub", icon: "/portfolio/github.svg", proficiency: 20 },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-[1200px] px-5 pb-8 pt-3 sm:px-8 lg:px-10">
      <section
        className="mx-auto mb-10 flex max-w-[800px] flex-col items-center gap-5 text-center sm:flex-row sm:text-left sm:items-center sm:gap-6"
        aria-labelledby="intro-title"
      >
        <img
          className="h-40 w-40 shrink-0 rounded-full border-2 border-white object-cover shadow-sm dark:border-zinc-800"
          src="/portfolio/KR.jpeg"
          alt="Kirti Bandana Ram"
          width="160"
          height="160"
        />
        <div className="min-w-0">
          <p className="mb-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">
            Business Intelligence Engineering student
          </p>
          <h1
            id="intro-title"
            className="max-w-2xl text-left text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl"
          >
            Kirti Bandana Ram
          </h1>
          <a
            className="mt-2 inline-block text-sm font-medium text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition hover:text-[color:var(--accent-hover)] dark:text-zinc-300 dark:decoration-zinc-600"
            href="mailto:kirtibr@ensign.edu"
          >
            kirtibr@ensign.edu
          </a>
          <p className="mt-3 max-w-2xl text-left text-base leading-7 text-zinc-600 dark:text-zinc-300">
            Detail-oriented professional combining education, research, laboratory science, data analysis, and
            administrative support.
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[15rem_minmax(0,1fr)_18rem]">
        <aside className="min-w-0 space-y-5 lg:order-1" aria-label="Portfolio details">
          <CurrentFocusWidget
            title="What I’m doing"
            content="Completing an AAS in Business Intelligence Engineering at Ensign College while applying SQL, Python, and HTML to data and project work."
            link="/projects"
          />
          <SkillsWidget
            title="Skills"
            content="Tools and methods supported by my education and professional experience."
            skills={skills}
          />
        </aside>

        <section className="min-w-0 lg:order-2">
          <section aria-labelledby="latest-title">
            <div className="mb-2">
              <h2 id="latest-title" className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                Latest
              </h2>
            </div>
            <div className="divide-y divide-zinc-200 dark:divide-white/10">
              {latestArticles.map((article) => (
                <ArticleCard key={article.title} {...article} />
              ))}
            </div>
          </section>
        </section>

        <aside className="min-w-0 lg:order-3 lg:mt-6" aria-label="Work experience">
          <WorkWidget title="Work" content="Places I have worked at." experiences={experiences} />
        </aside>
      </div>
    </main>
  );
}
