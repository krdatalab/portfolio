const SKILLS = [
  { name: "Python", level: "Analytical use", percent: 30, icon: "/portfolio/python.svg" },
  { name: "SQL", level: "Server and data analysis", percent: 20, icon: "/portfolio/sql.svg" },
  { name: "Power BI", level: "Visualization", percent: 20, icon: "/portfolio/powerbi.svg" },
  { name: "Tableau", level: "Visualization", percent: 20, icon: "/portfolio/tableau.svg" },
  { name: "GitHub", level: "Version control", percent: 20, icon: "/portfolio/github.svg" },
];

const SkillItem = ({ name, level, percent, icon }) => (
  <li
    className="flex items-center gap-3 border-t border-[color:var(--border-subtle)] py-3 first:border-t-0"
    data-testid="skillItem"
  >
    <img src={icon} alt="" className="h-7 w-7 object-contain" />

    <div className="w-28">
      <p className="text-sm font-medium">{name}</p>
      <p className="text-xs text-[color:var(--text-muted)]">{level}</p>
    </div>

    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
      <div className="h-full rounded-full bg-[var(--skill-accent)]" style={{ width: `${percent}%` }} />
    </div>
  </li>
);

const Skills = () => (
  <section
    className="mb-4 rounded-xl border border-[color:var(--border-card)] bg-[var(--bg-card)] p-5 shadow-sm"
    data-testid="skillsSection"
  >
    <h2 className="mb-1 text-lg font-bold">Skills</h2>
    <p className="mb-4 text-sm text-[color:var(--text-secondary)]">
      Data analysis and visualization tools from my education and professional experience.
    </p>

    <ul>
      {SKILLS.map((skill) => (
        <SkillItem key={skill.name} {...skill} />
      ))}
    </ul>
  </section>
);

export default Skills;
