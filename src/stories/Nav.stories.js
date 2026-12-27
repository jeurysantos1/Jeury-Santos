
const moon=`<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
export default { tags:['autodocs'], title:"Components/Nav & Dock", parameters:{docs:{description:{component:"Fixed glass nav (68px, blur 18px) with Caveat brand mark, plus the floating glass dock that appears on scroll. In Storybook both render statically."}}}};
export const Header={render:()=>`<nav class="ds-nav"><div class="ds-nav-inner"><a class="ds-brand-name" href="#">jeurysantos</a><div class="ds-navlinks"><a href="#">Work</a><a href="#">About</a><a href="#">Approach</a><a href="#">Résumé</a><a class="ds-nav-cta" href="#">Get in touch</a><button class="ds-theme-toggle" aria-label="Toggle light/dark theme">${moon}</button></div></div></nav>`};
const ico=p=>`<svg viewBox="0 0 24 24">${p}</svg>`;
export const Dock={render:()=>`<nav class="ds-dock" aria-label="Quick navigation">
<a href="#" class="active" aria-label="Top">${ico('<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h14V10"/>')}</a>
<a href="#" aria-label="Work">${ico('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>')}</a>
<a href="#" aria-label="About">${ico('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6.5 8-6.5s8 2.5 8 6.5"/>')}</a>
<a href="#" aria-label="Contact">${ico('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/>')}</a>
<span class="ds-dock-sep"></span><button aria-label="Toggle theme">${ico('<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>')}</button></nav>`};
