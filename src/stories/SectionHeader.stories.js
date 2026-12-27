
export default { tags:['autodocs'], title:"Components/Section Header", argTypes:{eyebrow:{control:"text"},heading:{control:"text"}},
 parameters:{docs:{description:{component:"Eyebrow + display heading pattern used by About / Approach / Contact. Hero variant adds the glowing dot eyebrow and gradient line."}}}};
export const Standard={args:{eyebrow:"About me",heading:"I work where intent meets infrastructure."},render:({eyebrow,heading})=>`<div><p class="ds-sec-eyebrow">${eyebrow}</p><h2 class="ds-h2">${heading}</h2></div>`};
export const Hero={render:()=>`<div class="ds-stack"><span class="ds-eyebrow">Product Designer · Research-driven · Prototype-led</span><h1 style="font-size:clamp(2.4rem,5.6vw,4.7rem);font-weight:800;letter-spacing:-.035em;line-height:1.08">I design clarity into <span class="ds-grad">complex products.</span></h1><p class="ds-lede">I'm a product designer who turns complex, high-stakes systems into experiences that feel obvious.</p></div>`};
