import Link from "next/link";
import { projects } from "@/lib/projects";

const socials = [
  { label: "GitHub", href: process.env.GITHUB ?? "https://github.com/starDust1703" },
  { label: "LinkedIn", href: process.env.LINKEDIN ?? "https://linkedin.com/in/hriddhiman" },
  { label: "LeetCode", href: process.env.LEETCODE ?? "https://leetcode.com/u/hriddhiman-dutta/" },
  { label: "Codeforces", href: process.env.CODEFORCES ?? "https://codeforces.com/profile/stellarStack" },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

export default function Home() {
  const name = process.env.NAME ?? "Hriddhiman Dutta";
  const college = process.env.COLLEGE ?? "Kalyani Government Engineering College";

  return (
    <main id="top">
      <header className="site-header wrap">
        <Link className="wordmark" href="/" aria-label={`${name}, home`}><span className="wordmark-icon">h.</span><span>{name.split(" ")[0]}<i>·</i></span></Link>
        <nav aria-label="Main navigation" className="main-nav">
          <a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a>
        </nav>
        <a className="header-availability" href={`mailto:${process.env.EMAIL ?? "hriddhiman22008@gmail.com"}`}><span /> Available for opportunities</a>
      </header>

      <section className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> CS student & builder <span className="eyebrow-dot">✳</span> India</p>
          <h1>Thoughtful code.<br /><em>Grounded</em> in curiosity.</h1>
          <p className="hero-description">I’m {name.split(" ")[0]}, a computer science student who enjoys turning big ideas into useful, human-centered software.</p>
          <div className="hero-actions"><a className="button button-dark" href="#work">Explore my work <Arrow /></a><a className="text-link" href={`mailto:${process.env.EMAIL ?? "hriddhiman22008@gmail.com"}`}>Let’s talk <Arrow diagonal /></a></div>
          <div className="hero-note"><span className="note-rule" /> Curious by nature, happiest building things that make a difference.</div>
        </div>
        <div className="sky-art" aria-label="A small illustrated night sky over a forest">
          <div className="sky-label"><span>FIELD NOTES</span><span>01 — ∞</span></div>
          <div className="constellation"><span className="star star-one" /><span className="star star-two" /><span className="star star-three" /><span className="star star-four" /><span className="star star-five" /><span className="star-line line-a" /><span className="star-line line-b" /><span className="star-line line-c" /></div>
          <div className="moon" />
          <div className="sky-quote"><span>BUILD</span><span className="quote-divider">/</span><span>LEARN</span><span className="quote-divider">/</span><span>REPEAT</span></div>
          <div className="mountain mountain-back" /><div className="mountain mountain-front" />
          <div className="sky-caption"><span>Somewhere between<br />the stars & the soil.</span><span className="caption-coordinates">22° 58′ N<br />88° 26′ E</span></div>
          <div className="tree tree-left"><i /><i /><i /></div><div className="tree tree-right"><i /><i /><i /></div>
        </div>
      </section>

      <section className="intro-strip"><div className="wrap intro-inner"><span className="section-kicker">A LITTLE ABOUT ME</span><p>Space nerd by night. <span>Builder by instinct.</span> Always learning, always looking for the next interesting problem.</p><a href="#about" aria-label="Read more about me"><Arrow /></a></div></section>

      <section id="work" className="work-section wrap section-space">
        <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> SELECTED WORK</p><h2>Made with <em>intention.</em></h2></div><p className="section-aside">A few things I’ve been building<br />and learning along the way.</p></div>
        <div className="project-grid">
          {projects.map((project) => <Link className={`project-card tone-${project.tone}`} href={`/${project.slug}`} key={project.slug}>
            <div className="project-card-top"><span className="project-number">{project.number} <span>/ 06</span></span><span className="project-mark">{project.mark}</span></div>
            <div className="project-art" aria-hidden="true"><span className="art-orbit orbit-one" /><span className="art-orbit orbit-two" /><span className="art-glyph">{project.mark}</span><span className="art-stamp">{project.number}</span></div>
            <div className="project-card-copy"><p className="project-type">{project.eyebrow}</p><h3>{project.title}</h3><p>{project.description}</p><div className="project-card-bottom"><div className="tag-list">{project.stack.slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}</div><span className="card-link">Discover <Arrow diagonal /></span></div></div>
          </Link>)}
        </div>
        <a className="all-projects-link" href={process.env.GITHUB ?? "https://github.com/starDust1703"} target="_blank" rel="noreferrer">See everything on GitHub <Arrow diagonal /></a>
      </section>

      <section id="about" className="about-section"><div className="wrap about-grid"><div><p className="eyebrow"><span className="eyebrow-line" /> THE PERSON BEHIND THE PIXELS</p><h2>Head in the cosmos.<br /><em>Hands in the code.</em></h2></div><div className="about-copy"><p>I’m a CS student at <strong>{college}</strong>, interested in building practical software and understanding the systems behind it.</p><p>Outside the editor, I’m usually reading about space, exploring a new idea, or solving problems one careful step at a time. My rule of thumb: build, fail, learn, repeat.</p><div className="skill-block"><span className="section-kicker">THINGS I WORK WITH</span><div className="skill-list"><span>C++</span><span>JavaScript</span><span>Python</span><span>React</span><span>Next.js</span><span>Node.js</span><span>Supabase</span><span>MongoDB</span><span>Git</span></div></div></div></div></section>

      <section className="links-section wrap"><div className="links-label"><p className="eyebrow"><span className="eyebrow-line" /> AROUND THE WEB</p><h2>Find me <em>out there.</em></h2></div><div className="social-links">{socials.map((social, index) => <a href={social.href} key={social.label} target="_blank" rel="noreferrer"><span className="social-index">0{index + 1}</span><span>{social.label}</span><Arrow diagonal /></a>)}</div></section>

      <footer id="contact" className="footer"><div className="wrap footer-main"><div><p className="eyebrow"><span className="eyebrow-line" /> HAVE A GOOD ONE IN MIND?</p><h2>Let’s make<br /><em>something matter.</em></h2></div><a className="button button-light" href={`mailto:${process.env.EMAIL ?? "hriddhiman22008@gmail.com"}`}>Say hello <Arrow diagonal /></a></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} {name}</span><span>Made slowly, with curiosity <i>✳</i></span><a href="#top">Back to top ↑</a></div></footer>
    </main>
  );
}
