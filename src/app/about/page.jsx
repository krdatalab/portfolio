import WorkTimeline from "../../components/WorkTimeline";
import { experiences } from "../../data/experience";

export const metadata = {
  title: "Portfolio - About",
  description: "The about page of my portfolio.",
};

export default function About() {
  return (
    <main className="page">
      <section className="hero">
        <h1 className="hero-title">About me</h1>
        <p className="hero-subtitle">Education, research, teaching, and professional support experience.</p>
      </section>

      <div className="about-grid">
        <img className="about-photo" src="/portfolio/KR.jpeg" alt="Kirti Bandana Ram" />
        <div className="about-body">
          <p>
            I am Kirti Bandana Ram, a detail-oriented professional with more than a decade of experience across
            education, healthcare, research, laboratory work, and administrative support.
          </p>
          <p>
            I am currently studying Business Intelligence Engineering at Ensign College. I apply SQL and Python to data
            analysis and algorithms, and I have experience with Scrum leadership, project coordination, and clear
            progress reporting.
          </p>
          <p>
            My work has included developing accessible Canvas instruction for judiciary-impacted learners, using
            AI-assisted HTML to customize lessons and assessments, and reviewing content against course objectives and
            institute requirements. I also bring experience in chemistry teaching, laboratory safety, research
            reporting, and healthcare outreach.
          </p>
          <p>
            I hold a BA in Psychology from Brigham Young University–Hawaii and a Post Graduate Diploma in Chemistry from
            the University of the South Pacific. I am fluent in English and Hindi and work effectively with diverse
            stakeholders.
          </p>
        </div>
      </div>

      <h2 className="section-title">Experience</h2>
      <WorkTimeline experiences={experiences} />
    </main>
  );
}
