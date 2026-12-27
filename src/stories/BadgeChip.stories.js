
export default { tags:['autodocs'], title:"Components/Badge & Chip", parameters:{docs:{description:{component:"Three real pill families: skill tags (About), work filters with counts, and Spark suggestion chips."}}}};
export const SkillTags={render:()=>`<div class="ds-tags">${["Figma","FigJam","Framer","Protopie","HTML / CSS","JavaScript","Claude Code"].map(t=>`<span class="ds-tag">${t}</span>`).join("")}</div>`};
export const Filters={render:()=>`<div class="ds-row">${[["All",6,true],["Meta",3,false],["Google",2,false],["Royal Caribbean",1,false]].map(([l,n,a])=>`<button class="ds-chip-filter ${a?"active":""}">${l} <span class="n">${n}</span></button>`).join("")}</div>`};
export const SuggestionChips={render:()=>`<div class="ds-row" style="background:rgba(13,16,21,.86);padding:18px;border-radius:16px">${["Show me the work","Design systems?","¿Hablas español?"].map(t=>`<button class="ds-chip">${t}</button>`).join("")}</div>`};
