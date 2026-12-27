import "../src/tokens.css";
import "../src/components.css";

/** Theme toolbar mirrors the portfolio's data-theme dark/light switch. */
export const globalTypes = {
  theme: {
    description: "Portfolio theme",
    toolbar: {
      title: "Theme",
      icon: "circlehollow",
      items: [
        { value: "dark", title: "Dark (default)" },
        { value: "light", title: "Light" },
      ],
      dynamicTitle: true,
    },
  },
};
export const initialGlobals = { theme: "dark" };
export const decorators = [
  (story, context) => {
    document.documentElement.setAttribute("data-theme", context.globals.theme || "dark");
    const el = document.createElement("div");
    el.className = "ds-canvas";
    const inner = story();
    if (typeof inner === "string") el.innerHTML = inner; else el.appendChild(inner);
    return el;
  },
];
export const parameters = {
  layout: "padded",
  backgrounds: { disable: true },
  controls: { matchers: { color: /(background|color)$/i } },
};
