// Plain Markdown copies of each case study, for AI agents and other tools.
// Not linked from the visible site; listed in /llms.txt.
import type { APIRoute } from 'astro';
import { person } from '../../data/site';

const raw = import.meta.glob('./*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const mods = import.meta.glob('./*.md', { eager: true }) as Record<string, any>;

export function getStaticPaths() {
  return Object.keys(import.meta.glob('./*.md')).map((f) => ({ params: { slug: f.slice(2, -3) } }));
}

export const GET: APIRoute = ({ params, site }) => {
  const file = `./${params.slug}.md`;
  const fm = mods[file].frontmatter;
  const body = raw[file].replace(/^---[\s\S]*?\n---\n/, '').trim();
  const metrics = fm.metrics.map((m: { value: string; label: string }) => `- ${m.label}: ${m.value}`).join('\n');
  const text = `# ${fm.title}

${fm.summary}

- Author: ${person.name}
- Type: ${fm.company} (${fm.period})${fm.live ? `\n- Live: ${fm.live}` : ''}
- Role: ${fm.role}
- Team: ${fm.team}
- Toolkit: ${fm.tags.join(', ')}
- Web page: ${new URL(`/builds/${params.slug}/`, site)}

## Key figures

${metrics}

${body}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
