import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/projects";

type ProjectPageProps = { params: Promise<{ project: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ project: slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { project: slug } = await params;
  const project = getProject(slug);
  return project ? { title: `${project.title} — Hriddhiman Dutta`, description: project.description } : {};
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { project: slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <main id="top" className="project-page">
      <header className="site-header wrap">
        <Link className="wordmark" href="/"><span className="wordmark-icon">h.</span><span>Hriddhiman<i>·</i></span></Link>
        <nav aria-label="Main navigation" className="main-nav"><Link href="/#work">Work</Link><Link href="/#about">About</Link><Link href="/#contact">Contact</Link></nav>
        <Link className="header-availability" href="/"><span /> Back to portfolio</Link>
      </header>
      <div className="wrap project-detail">
        <Link href="/#work" className="back-link">← All projects</Link>
        <div className={`detail-art tone-${project.tone}`}><div className="detail-art-top"><span>FIELD NOTES / {project.number}</span><span>PROJECT STUDY</span></div><div className="detail-art-center"><span className="detail-orbit" /><span className="detail-orbit detail-orbit-inner" /><span className="detail-mark">{project.mark}</span></div><span className="detail-art-bottom">{project.eyebrow}</span></div>
        <div className="detail-title-row"><div><p className="eyebrow"><span className="eyebrow-line" /> {project.eyebrow}</p><h1>{project.title}<span>.</span></h1></div><a className="button button-dark" href={project.repo} target="_blank" rel="noreferrer">View repository <span aria-hidden="true">↗</span></a></div>
        <div className="detail-body-grid"><div className="detail-summary"><span className="section-kicker">THE IDEA</span><p>{project.longDescription}</p></div><div className="detail-meta"><div><span className="section-kicker">MY FOCUS</span><p>{project.role}</p></div><div><span className="section-kicker">BUILT WITH</span><div className="skill-list detail-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></div></div></div>
        <section className="detail-highlights"><div className="detail-highlights-heading"><span className="section-kicker">A FEW DETAILS</span><span className="project-number">{project.number} <span>/ 06</span></span></div><ul>{project.highlights.map((highlight, index) => <li key={highlight}><span>0{index + 1}</span><p>{highlight}</p><span aria-hidden="true">↗</span></li>)}</ul></section>
        <div className="next-project"><div><span className="section-kicker">UP NEXT</span><h2>{nextProject.title}</h2></div><Link className="button button-outline" href={`/${nextProject.slug}`}>Explore project <span aria-hidden="true">→</span></Link></div>
      </div>
      <footer className="project-footer"><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Hriddhiman Dutta</span><Link href="/#contact">Get in touch ↗</Link><Link href="/#top">Back to home ↑</Link></div></footer>
    </main>
  );
}
