/** Editorial backlog only. Never imported by public routes. Approve facts before moving them to portfolio.ts. */
export const technologyCandidates = [
  'JavaScript', 'TypeScript', 'HTML', 'CSS', 'React', 'Next.js', 'Tailwind CSS',
  'Supabase', 'Relational databases', 'SQL', 'REST APIs', 'JSON', 'Git', 'GitHub',
  'Vercel', 'Stripe', 'Windows', 'Linux', 'Networking', 'Virtual reality',
].map((name) => ({ name, category: null, reviewed: false }));
export const caseStudyDraft = {
  problem: null, importance: null, observations: null, approach: null, tools: null,
  ai: null, challenges: null, solution: null, outcomes: null, learning: null, improvements: null,
};
