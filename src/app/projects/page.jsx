import ProjectCard from "../../components/ProjectCard";

export const metadata = {
  title: "Portfolio - Projects",
  description: "The projects page of my portfolio.",
};

const projects = [
  {
    name: "Accessible Canvas Learning",
    logo: "/portfolio/html5.png",
    content:
      "Adapted institute manuals into structured Canvas lessons and assessment questions for judiciary-impacted learners. Used AI-assisted HTML and carefully reviewed, edited, and published content for clarity and alignment with course objectives.",
    link: "mailto:kirtibr@ensign.edu",
  },
  {
    name: "Business Intelligence Coursework",
    logo: "/portfolio/javascript.png",
    content:
      "Applied SQL and Python to data analysis, algorithms, and data structures while serving as Scrum leader and project manager for a student team.",
    link: "mailto:kirtibr@ensign.edu",
  },
  {
    name: "Laboratory Research",
    logo: "/portfolio/javascript.png",
    content:
      "Used experimental techniques and analytical research methods to evaluate findings, improve productivity, and maintain accurate laboratory processes.",
    link: "mailto:kirtibr@ensign.edu",
  },
  {
    name: "Community Climate Reporting",
    logo: "/portfolio/html5.png",
    content:
      "Managed reporting and milestones for a USAID-funded climate project and documented community resource-use areas for coastal conservation planning.",
    link: "mailto:kirtibr@ensign.edu",
  },
];

export default function Projects() {
  return (
    <main className="page">
      <section className="hero projects-hero">
        <h1 className="hero-title">Projects</h1>
        <p className="hero-subtitle">
          Selected academic, research, teaching, reporting, and community work from my professional experience.
        </p>
      </section>

      <section className="card-grid">
        {projects.map((project) => (
          <ProjectCard key={project.name} {...project} />
        ))}
      </section>
    </main>
  );
}
