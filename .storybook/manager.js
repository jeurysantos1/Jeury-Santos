import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";
addons.setConfig({ theme: create({ base: "dark", brandTitle: "Jeury Santos — Design System", colorSecondary: "#ffb02e" }) });
