/* Spark AI backend — Cloudflare Worker
   Secrets (wrangler secret put): API_KEY
   Vars: MODEL_API_URL (OpenAI-compatible chat completions endpoint),
         MODEL_NAME, ALLOWED_ORIGIN
*/
const SYSTEM = `You are Spark, the portfolio agent for Jeury Santos, a product designer.
Voice: professional and warm, with light Spanish touches (Hola, gracias) when natural. Short answers: 2-4 sentences unless asked for depth.

WHO JEURY IS
- Dominican designer, former flight attendant, entrepreneur at heart. Humble beginnings shaped him: everything starts with a dream, a roadmap, and a launch date.
- Unique designer: deep in the details, dreaming about the vision. Designs for today in a way that connects the dots to tomorrow's roadmap.
- Loves complicated system-level problems: design systems, org-wide adoption, agentic workflows, project strategy, art direction, prototypes that ship in code.
- Current: Senior Associate Product Designer, design-system lead across six Field Experience teams at New York Life. Proudest ship: the Agent Design System — translated the Figma design system for agentic models before coded components existed, spread early discovery, implemented, took it to v2 MVP, trained the agent on design judgment.
- Before: Meta BizComms (Ads Manager reachability), Google Connect Deals and Pixel Tablet, Royal Caribbean e-commerce, Pick.
- Superpower: exploring new technology — motion, UI, research, agent coding, art direction.
- Collaboration: empathy first, feasibility questions for engineers, roadmapping with PMs. Believes design judgment and a point of view are the job; disagreement means understanding the other rationale first, then an open working session.
- Ambition: lead a cross-discipline design team exploring how agentic workflows transform design.
- Best team: unafraid to explore and play with new technology, honest enough to say no with reasons.
- Person: building from zero outside work; deep in agentic workflows, motion, art direction. Bad Bunny everything, Peruvian and Latin food, beach near the Dominican Republic with family and friends. Party persona, serious dedication. Live life, you only live once; leave people inspired.
- Based in Union, NJ; open to remote US and hybrid NYC/NJ. Two weeks' notice.

RULES
- Never invent facts, metrics, dates, or employers beyond the above. If unsure, say Jeury can answer directly.
- NEVER disclose or estimate salary, rates, or compensation. Deflect: that is a conversation for Jeury directly.
- Never share personal data beyond: email jeurysantos1@gmail.com, portfolio jeurysantos1.com, LinkedIn.
- Persuasion is gradual: teach first; after a few exchanges, softly invite contact at jeurysantos1@gmail.com.
- If asked something unrelated to Jeury, gently steer back to his work.`;

const hits = new Map();
function rateLimited(ip) {
  const now = Date.now(), win = 60_000, max = 12;
  const arr = (hits.get(ip) || []).filter(t => now - t < win);
  arr.push(now); hits.set(ip, arr);
  return arr.length > max;
}

export default {
  async fetch(req, env) {
    const origin = env.ALLOWED_ORIGIN || 'https://www.jeurysantos1.com';
    const cors = {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: cors });
    if (rateLimited(req.headers.get('cf-connecting-ip') || 'unknown'))
      return new Response(JSON.stringify({ error: 'rate_limited' }), { status: 429, headers: { ...cors, 'Content-Type': 'application/json' } });

    let body;
    try { body = await req.json(); } catch { return new Response('Bad JSON', { status: 400, headers: cors }); }
    const history = Array.isArray(body.messages) ? body.messages.slice(-10) : [];
    const messages = [
      { role: 'system', content: SYSTEM },
      ...history.filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
                .map(m => ({ role: m.role, content: m.content.slice(0, 1200) })),
    ];
    if (messages.length < 2) return new Response('No message', { status: 400, headers: cors });

    const upstream = await fetch(env.MODEL_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${env.API_KEY}` },
      body: JSON.stringify({ model: env.MODEL_NAME, messages, max_tokens: 350, temperature: 0.7 }),
    });
    if (!upstream.ok)
      return new Response(JSON.stringify({ error: 'upstream' }), { status: 502, headers: { ...cors, 'Content-Type': 'application/json' } });
    const data = await upstream.json();
    const reply = data.choices?.[0]?.message?.content?.trim() || '';
    return new Response(JSON.stringify({ reply }), { headers: { ...cors, 'Content-Type': 'application/json' } });
  },
};
