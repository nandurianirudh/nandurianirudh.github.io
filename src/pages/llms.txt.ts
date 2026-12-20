// Plain-text profile for AI agents (llms.txt convention). Built from the same data as the site.
import type { APIRoute } from 'astro';
import { person, press, experience, builds, recognition } from '../data/site';

const work = Object.entries(import.meta.glob('./work/*.md', { eager: true }) as Record<string, any>)
  .map(([f, m]) => ({ slug: f.slice(7, -3), ...m.frontmatter }))
  .sort((a, b) => a.order - b.order);
const buildPages = Object.entries(import.meta.glob('./builds/*.md', { eager: true }) as Record<string, any>)
  .map(([f, m]) => ({ slug: f.slice(9, -3), ...m.frontmatter }))
  .sort((a, b) => a.order - b.order);
const plain = (h: string) => h.replace(/<[^>]+>/g, '');

export const GET: APIRoute = ({ site }) => {
  const u = (p: string) => new URL(p, site).toString();
  const lines = [
    `# ${person.name}`,
    '',
    `> ${person.name} takes AI from messy problem to shipped product. ${person.current.title} at ${person.current.org}, building a conversational personal finance agent (LLM agents, evals, guardrails). Previously more than half a decade of ML and analytics for Fortune 100 and Fortune 500 clients at Accenture and BRIDGEi2i. MBA, BITS School of Management (BITSoM), Class of 2026. Based in ${person.location}.`,
    '',
    `Also known as: ${person.shortName}, Nanduri Anirudh, ${person.pressName}.`,
    '',
    '## Case studies',
    '',
    ...work.map((w) => `- [${w.title}](${u(`/work/${w.slug}.md`)}): ${w.company}, ${w.period}. ${w.summary} Key result: ${w.metrics[0].value} ${w.metrics[0].label.toLowerCase()}.`),
    '',
    '## Experience',
    '',
    ...experience.map((r) => `- ${r.title}, ${r.org} (${r.dates}). ${plain(r.summary)}`),
    `- Full timeline: ${u('/experience/')}`,
    '',
    '## Recognition',
    '',
    ...recognition.map((r) => `- ${r.title}, ${r.org}. ${r.note}`),
    ...press.map((p) => `- Press: ${p.outlet}, "${p.title}" (${p.url})`),
    '',
    '## Skills',
    '',
    '- AI product: LLM agents, agent orchestration, evals (exact match, LLM-as-judge, human review), guardrails and PII masking, RAG, model selection for quality, latency and cost',
    '- ML and analytics: recommender systems, forecasting, anomaly and fraud detection, marketing mix modelling, optimisation and simulation',
    '- Leadership: building an AI function from scratch, stakeholder alignment, PoCs to funded projects, training 450+ colleagues',
    '',
    '## Builds (side projects)',
    '',
    ...buildPages.map((w) => `- [${w.title}](${u(`/builds/${w.slug}.md`)}): ${w.summary} Live at ${w.live}.`),
    ...builds.filter((b) => !b.hidden && !b.featured).map((b) => `- ${b.title}: ${b.blurb} (${b.repo})`),
    '',
    '## Links',
    '',
    `- Website: ${u('/')}`,
    `- Analytics profile: ${u('/analytics/')}`,
    `- Experience: ${u('/experience/')}`,
    `- Awards and certificates: ${u('/certificates/')}`,
    `- Resume (PDF): ${u(person.resumes.pm)}`,
    `- LinkedIn: ${person.linkedin}`,
    `- GitHub: ${person.github}`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
