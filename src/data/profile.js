// Edit your details here — the entire site updates from this object.
export const PROFILE = {
  name: 'Nivedha K Velu',
  role: 'Software Engineer',
  status: 'transitioning: software → AI',
  tagline:
    "I build reliable software, and I'm now going deep on machine learning — from the math up.",
  email: 'you@email.com',

  links: {
    linkedin: 'https://linkedin.com/in/your-handle',
    github: 'https://github.com/your-handle',
    resume: 'resume.pdf', // drop a resume.pdf into /public, or use a full URL
  },

  // Wrap phrases in **double asterisks** to highlight them.
  bio: [
    "I'm a **software engineer** with a few years shipping production web apps. Clean APIs, sensible architecture, and code other people can actually read.",
    "Lately I've been pulled toward **AI and machine learning** — not just calling an API, but understanding what happens underneath. I'm rebuilding the fundamentals: linear algebra, backprop, and small models from scratch.",
  ],

  learning: [
    'PyTorch & tensors',
    'Transformers from scratch',
    'Linear algebra for ML',
    'RAG & embeddings',
  ],

  skills: [
    { label: 'languages', items: ['Python', 'JavaScript', 'TypeScript', 'SQL'] },
    {
      label: 'ai / ml',
      items: ['PyTorch', 'NumPy', 'Pandas', 'scikit-learn', 'Hugging Face'],
    },
    { label: 'web', items: ['React', 'Node.js', 'FastAPI', 'PostgreSQL'] },
    { label: 'tooling', items: ['Git', 'Docker', 'Linux', 'AWS'] },
  ],

  projects: [
    {
      title: 'Neural net from scratch',
      desc: 'A small feed-forward network built with only NumPy — forward pass, backprop, and gradient descent, no frameworks.',
      stack: ['Python', 'NumPy'],
      link: '#',
    },
    {
      title: 'Semantic search API',
      desc: 'A search service that ranks documents by meaning using sentence embeddings and a vector index.',
      stack: ['FastAPI', 'Embeddings'],
      link: '#',
    },
    {
      title: 'Realtime dashboard',
      desc: 'A production web app with live data, auth, and a clean component library. My day-job kind of work.',
      stack: ['React', 'Node', 'Postgres'],
      link: '#',
    },
    {
      title: 'Fine-tuning experiment',
      desc: 'Fine-tuned a small open model on a niche dataset and measured the lift against the base model.',
      stack: ['PyTorch', 'Hugging Face'],
      link: '#',
    },
  ],

  timeline: [
    {
      when: '2024 — now',
      title: 'Going deep on AI',
      desc: 'Studying ML fundamentals and building projects that force me to understand the internals, not just the interface.',
    },
    {
      when: '2022 — 2024',
      title: 'Software Engineer',
      desc: 'Shipped and maintained production web applications end to end, from database to UI.',
    },
    {
      when: '2021',
      title: 'Started building',
      desc: 'Wrote my first real apps and fell for the craft of turning ideas into working software.',
    },
  ],
};
