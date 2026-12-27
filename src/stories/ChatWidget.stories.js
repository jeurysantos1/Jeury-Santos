
import { SPARK_IMAGES } from "../spark-images.js";
const idle = SPARK_IMAGES.idle;
export default { tags:['autodocs'], title:"Components/Spark Chat Widget", parameters:{docs:{description:{component:"Shell of the jeury.agent chat panel (agent/agent.css): glass panel, Spark header, bubbles, suggestion chips, pill input. Live behavior (streaming, state motion) stays in agent.js."}}}};
export const Panel={render:()=>`<div class="ds-chat"><div class="ds-chat-head"><span class="ds-spark ds-chat-ava"><img src="${idle}" alt="Spark"/></span><div><div class="ds-chat-title">Spark</div><div class="ds-chat-status">Online — ask me about Jeury</div></div></div>
<div class="ds-chat-thread"><div class="ds-bubble bot">¡Hola! I'm Spark, Jeury's portfolio agent. Ask me about his design-system work.</div><div class="ds-bubble user">Tell me about the Agent Design System</div><div class="ds-bubble bot">At New York Life he translated the Figma design system for agentic models — v2 MVP, training the agent on design judgment.</div></div>
<div class="ds-chat-chips"><button class="ds-chip">Show me the work</button><button class="ds-chip">Design systems?</button></div>
<div class="ds-chat-input-row"><input class="ds-input" placeholder="Ask Spark anything…" aria-label="Ask Spark"/><button class="ds-send" aria-label="Send">↑</button></div></div>`};
