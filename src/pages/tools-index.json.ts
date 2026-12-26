import type { APIRoute } from 'astro';
import { tools } from '../data/registry';

export const GET: APIRoute = () => {
  const payload = tools.map((t) => ({
    s: t.slug,
    t: t.title,
    c: t.category,
    k: (t.keywords || []).slice(0, 4).join(' ')
  }));
  return new Response(JSON.stringify(payload), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' }
  });
};
