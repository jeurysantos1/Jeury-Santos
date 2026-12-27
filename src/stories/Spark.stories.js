import { SPARK_IMAGES } from "../spark-images.js";
const { idle, opening, thinking, success, error, sleepy } = SPARK_IMAGES;

const states=[["idle",idle,"Resting / dock bob"],["opening",opening,"Chat opens — wave/pop"],["thinking",thinking,"Typing — tilt"],["success",success,"Email click / 5th turn — jump"],["error",error,"AI failure — shake"],["sleepy",sleepy,"60s idle — breathe"]];
export default { tags:['autodocs'], title:"Components/Spark Mascot", parameters:{docs:{description:{component:"Spark, the portfolio agent mascot — chubby plush star, transparent cutouts only, never flat SVG or full-square. Six expression states from agent/spark/."}}}};
export const AllStates={render:()=>`<div class="ds-row" style="align-items:flex-start">${states.map(([n,src,d])=>`<figure style="margin:0;text-align:center;width:132px"><span class="ds-spark" style="width:120px;height:120px"><img src="${src}" alt="Spark ${n}"/></span><figcaption style="font-size:12px;color:var(--text-soft)"><b style="color:var(--text)">${n}</b><br/>${d}</figcaption></figure>`).join("")}</div>`};
export const DockSize={render:()=>`<div class="ds-row"><span class="ds-spark ds-spark--bob" style="width:44px;height:44px"><img src="${idle}" alt="Spark idle"/></span><span style="color:var(--text-soft);font-size:13px">44px dock size, bobbing — as in the live glass dock</span></div>`};
