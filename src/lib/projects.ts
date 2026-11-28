export type Project = {
  slug: string;
  number: string;
  title: string;
  eyebrow: string;
  description: string;
  longDescription: string;
  role: string;
  stack: string[];
  highlights: string[];
  repo: string;
  demo?: string;
  mark: string;
  tone: string;
};

export const projects: Project[] = [
  {
    slug: "lineless", number: "01", title: "Lineless", eyebrow: "REAL-TIME QUEUE MANAGEMENT",
    description: "A calmer way to wait. Join a queue from a QR code, follow your place live, and let a simple dashboard do the organizing.",
    longDescription: "Lineless replaces the uncertainty of a physical line with a shared, real-time view. Visitors can join with a QR code or queue ID, while staff can manage the flow from an admin dashboard.",
    role: "Product design & full-stack development", stack: ["Next.js", "Supabase", "JavaScript"],
    highlights: ["Join queues with a QR code or short ID", "Follow live position updates", "Give admins controls to pause and resume a queue", "Support directions and notifications"],
    repo: "https://github.com/starDust1703/lineless", mark: "↗", tone: "moss",
  },
  {
    slug: "orglytics", number: "02", title: "Orglytics", eyebrow: "OPEN-SOURCE DATA & ML",
    description: "A research tool for exploring Google Summer of Code participation and turning historical activity into useful predictions.",
    longDescription: "Orglytics gathers historical organization participation data, shapes it into structured datasets, and applies machine learning to estimate which organizations may participate next year.",
    role: "Data collection, analysis & machine learning", stack: ["Python", "Machine Learning", "Excel"],
    highlights: ["Collect historical GSoC participation data", "Export clean, structured Excel datasets", "Predict next-year organization presence", "Make open-source program history easier to explore"],
    repo: "https://github.com/starDust1703/Orglytics", mark: "⌁", tone: "fern",
  },
  {
    slug: "crack", number: "03", title: "Crack", eyebrow: "MULTIPLAYER COLONY SANDBOX",
    description: "A strategy sandbox where tiny simulated colonies compete, collaborate, and paint their own stories across a shared map.",
    longDescription: "Crack is a browser-based multiplayer colony strategy game. Players allocate a strict 100-point budget across seven traits, then watch their colonies explore, gather food, reproduce, fight, form alliances, and claim territory.",
    role: "Game systems & full-stack development", stack: ["JavaScript", "Canvas", "WebSockets", "Supabase"],
    highlights: ["Rooms for 2–6 players with invite codes", "Deterministic simulations run locally on each client", "Seven colony traits with strategic trade-offs", "Live canvas rendering and match summaries"],
    repo: "https://github.com/wraith-io/wraith", demo: "https://crack7.vercel.app/", mark: "✳", tone: "night",
  },
  {
    slug: "game-theory", number: "04", title: "Game Theory", eyebrow: "INTERACTIVE STRATEGY",
    description: "An interactive Prisoner’s Dilemma that makes cooperation, betrayal, and classic strategies easier to explore.",
    longDescription: "This project turns a foundational idea in game theory into a playable experiment. Try different choices, see how trust and incentives shape outcomes, and explore the tension between individual and shared reward.",
    role: "Concept, interaction & development", stack: ["TypeScript", "Game theory"],
    highlights: ["Explore the classic Prisoner’s Dilemma", "Compare cooperation and betrayal", "Make abstract strategic ideas tangible through play"],
    repo: "https://github.com/starDust1703/game_theory", mark: "◇", tone: "clay",
  },
  {
    slug: "credsaathi", number: "05", title: "CredSaathi", eyebrow: "AGENTIC FINANCE",
    description: "A banking and lending assistant built around the idea of making financial questions feel more approachable.",
    longDescription: "CredSaathi is an agentic AI project focused on loan and banking use cases. It explores how a conversational assistant can guide people through common finance questions and workflows.",
    role: "AI product exploration & development", stack: ["Python", "Agentic AI"],
    highlights: ["Explore assistant-driven loan and banking flows", "Keep common financial questions approachable", "Built with the CredSaathi team"],
    repo: "https://github.com/starDust1703/CredSaathi", mark: "◎", tone: "gold",
  },
  {
    slug: "notes", number: "06", title: "Notes", eyebrow: "A PERSONAL KNOWLEDGE SPACE",
    description: "A first fully MERN-based web app: a focused place to write, collect, and revisit notes.",
    longDescription: "Notes is a full-stack web application built with the MERN stack. It was an early end-to-end project and a practical exploration of how a modern JavaScript application comes together, from interface through data storage.",
    role: "Full-stack development", stack: ["MongoDB", "Express", "React", "Node.js"],
    highlights: ["Full-stack JavaScript application", "Create a dedicated home for personal notes", "Built as a first complete MERN project"],
    repo: "https://github.com/starDust1703/Notes", mark: "✎", tone: "sage",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
