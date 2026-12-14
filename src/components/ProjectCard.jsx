export default function ProjectCard({ name, content }) {
  return (
    <article className="card project-card" data-testid="projectCard">
      <h2 className="project-title" data-testid="projectCardName">
        {name}
      </h2>
      <p className="article-body" data-testid="projectCardContent">
        {content}
      </p>
    </article>
  );
}
