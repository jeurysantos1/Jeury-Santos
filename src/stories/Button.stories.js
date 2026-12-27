
export default { tags:['autodocs'], title:"Components/Button", argTypes:{label:{control:"text"},variant:{control:"select",options:["primary","ghost"]},arrow:{control:"boolean"},disabled:{control:"boolean"}},
 parameters:{docs:{description:{component:"Live .btn — primary carries the rotating conic glow and fills with the brand gradient on hover; ghost is the quiet secondary."}}}};
const render=({label,variant,arrow,disabled})=>`<button class="ds-btn ds-btn-${variant}" ${disabled?"disabled":""}>${label}${arrow?' <span class="ds-arrow">→</span>':""}</button>`;
export const Primary={args:{label:"View the work",variant:"primary",arrow:true,disabled:false},render};
export const Ghost={args:{label:"Résumé",variant:"ghost",arrow:false,disabled:false},render};
export const Disabled={args:{label:"View the work",variant:"primary",arrow:true,disabled:true},render};
export const Pair={render:()=>`<div class="ds-row"><a class="ds-btn ds-btn-primary" href="#">View the work <span class="ds-arrow">→</span></a><a class="ds-btn ds-btn-ghost" href="#">Résumé</a></div>`};
