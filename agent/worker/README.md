# Spark AI backend

1. Create a free Cloudflare account, install wrangler: `npm i -g wrangler`
2. `cd agent/worker && wrangler login`
3. Set the model API key as a secret (never in code): `wrangler secret put API_KEY`
4. Deploy: `wrangler deploy` — copy the worker URL it prints.
5. In `index.html`, pass the endpoint when initializing Spark:
   `JeuryAgent.init({ renderDock:false, triggerSelector:'#dock-agent', aiEndpoint:'https://spark-agent.<you>.workers.dev' })`
6. Push. Spark answers known topics instantly from his trained knowledge base,
   and uses the model for open conversation, falling back to the knowledge base if the model is unreachable.
