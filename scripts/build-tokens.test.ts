import { describe, expect, it } from "vitest";
import { buildTokens, colorToHex, lengthToPx, parseTheme, toCss, toJson } from "./build-tokens.mjs";

/** A small theme.css with one of everything the real file does. */
const THEME = `
@theme {
    --color-*: initial;
    --color-white: #ffffff;

    /* FONT SIZE */
    --text-sm: calc(var(--spacing) * 3.5);
    --text-sm--line-height: calc(var(--spacing) * 5);
    --font-body: var(--font-inter, "Inter"), sans-serif;

    --radius-md: 0.5rem; /* 8px */
    --max-width-container: 1280px;

    --shadow-xs: 0px 1px 2px rgba(10, 13, 18, 0.05);
    --shadow-two:
        var(--shadow-xs),
        0px 2px 4px rgba(10, 13, 18, 0.1);
    --transition-duration-fast: 100ms;
    --animate-marquee: marquee 60s linear infinite;

    @keyframes marquee {
        0% {
            transform: translateX(0);
        }
    }

    --color-gray-500: rgb(113 118 128); /* #717680 */
    --color-gray-900: rgb(24 29 39);
    --color-brand-500: rgb(3 115 227);
    --color-brand-600: rgb(3 92 181);

    --color-text-primary: var(--color-gray-900);
    --color-text-disabled: var(--color-gray-500);
    --color-bg-brand-solid: var(--color-brand-500);
    --color-bg-overlay: rgb(10 13 18 / 0.5);

    --background-color-brand-solid: var(--color-bg-brand-solid);
    --text-color-primary: var(--color-text-primary);
}

@layer base {
    .dark-mode {
        --shadow-xs: 0px 1px 2px transparent;
        --color-gray-500: rgb(133 136 142);
        --color-gray-900: rgb(19 22 27);
        --color-text-primary: var(--color-gray-500);
        --color-bg-brand-solid: var(--color-brand-600);
        --background-color-brand-solid: var(--color-bg-brand-solid);
    }
}
`;

const find = <T extends { name: string }>(list: T[], name: string) => list.find((token) => token.name === name);

describe("parseTheme", () => {
    it("splits the declarations at `.dark-mode {` and ignores comments", () => {
        const { light, dark } = parseTheme(THEME);
        expect(light.get("--radius-md")).toBe("0.5rem");
        expect(light.get("--color-gray-900")).toBe("rgb(24 29 39)");
        expect(dark.get("--color-gray-900")).toBe("rgb(19 22 27)");
        expect(dark.has("--radius-md")).toBe(false);
    });

    it("joins a value written over several lines", () => {
        expect(parseTheme(THEME).light.get("--shadow-two")).toBe("var(--shadow-xs), 0px 2px 4px rgba(10, 13, 18, 0.1)");
    });

    it("throws when the dark block is missing", () => {
        expect(() => parseTheme("@theme { --color-white: #fff; }")).toThrow(/dark-mode/);
    });
});

describe("colorToHex and lengthToPx", () => {
    it("turns every color form theme.css uses into hex", () => {
        expect(colorToHex("rgb(3 115 227)")).toBe("#0373e3");
        expect(colorToHex("rgb(10 13 18 / 0.5)")).toBe("#0a0d1280");
        expect(colorToHex("rgba(10, 13, 18, 0.05)")).toBe("#0a0d120d");
        expect(colorToHex("#FFFFFF00")).toBe("#ffffff00");
        expect(colorToHex("166 166 166 1")).toBeNull();
    });

    it("reads one length as pixels", () => {
        expect(lengthToPx("0.875rem")).toBe(14);
        expect(lengthToPx("30px")).toBe(30);
        expect(lengthToPx("0px 1px 2px transparent")).toBeNull();
    });
});

describe("buildTokens", () => {
    const tokens = buildTokens(THEME);

    it("groups tokens by kind, in file order", () => {
        expect(tokens.groups.color.map((t) => t.name)).toEqual([
            "--color-white",
            "--color-gray-500",
            "--color-gray-900",
            "--color-brand-500",
            "--color-brand-600",
            "--color-text-primary",
            "--color-text-disabled",
            "--color-bg-brand-solid",
            "--color-bg-overlay",
        ]);
        expect(tokens.groups.radius.map((t) => t.name)).toEqual(["--radius-md"]);
        expect(tokens.groups.spacing.map((t) => t.name)).toEqual(["--spacing", "--max-width-container"]);
        expect(tokens.groups.type.map((t) => t.name)).toEqual(["--text-sm", "--text-sm--line-height", "--font-body"]);
        expect(tokens.groups.shadow.map((t) => t.name)).toEqual(["--shadow-xs", "--shadow-two"]);
        expect(tokens.groups.motion.map((t) => t.name)).toEqual(["--transition-duration-fast"]);
    });

    it("leaves out Tailwind plumbing and says why", () => {
        expect(tokens.skipped.map((s) => s.name)).toEqual(["--color-*", "--animate-marquee", "--background-color-brand-solid", "--text-color-primary"]);
    });

    it("resolves a semantic color to hex in both modes and keeps what it points at", () => {
        expect(find(tokens.groups.color, "--color-bg-brand-solid")).toEqual({
            name: "--color-bg-brand-solid",
            light: "#0373e3",
            dark: "#035cb5",
            alias: { light: "--color-brand-500", dark: "--color-brand-600" },
        });
    });

    it("follows a ramp that changes under .dark-mode, also for a token the dark block doesn't repeat", () => {
        expect(find(tokens.groups.color, "--color-text-primary")).toMatchObject({ light: "#181d27", dark: "#85888e" });
        expect(find(tokens.groups.color, "--color-text-disabled")).toMatchObject({ light: "#717680", dark: "#85888e" });
    });

    it("gives a token that doesn't switch the same value twice", () => {
        expect(find(tokens.groups.color, "--color-brand-500")).toEqual({ name: "--color-brand-500", light: "#0373e3", dark: "#0373e3" });
    });

    it("works the type scale out from Tailwind's spacing base, with pixels", () => {
        expect(find(tokens.groups.type, "--text-sm")).toEqual({ name: "--text-sm", light: "0.875rem", dark: "0.875rem", px: 14 });
        expect(find(tokens.groups.type, "--text-sm--line-height")).toMatchObject({ light: "1.25rem", px: 20 });
        expect(find(tokens.groups.spacing, "--spacing")).toMatchObject({ light: "0.25rem", px: 4 });
    });

    it("leaves a var() with a fallback in place", () => {
        expect(find(tokens.groups.type, "--font-body")?.light).toBe('var(--font-inter, "Inter"), sans-serif');
    });

    it("resolves a shadow that is built from another, per mode", () => {
        expect(find(tokens.groups.shadow, "--shadow-two")).toMatchObject({
            light: "0px 1px 2px rgba(10, 13, 18, 0.05), 0px 2px 4px rgba(10, 13, 18, 0.1)",
            dark: "0px 1px 2px transparent, 0px 2px 4px rgba(10, 13, 18, 0.1)",
        });
    });

    it("fails on a custom property it has no group for", () => {
        expect(() => buildTokens(THEME.replace("--radius-md", "--leading-md"))).toThrow(/--leading-md/);
    });

    it("fails on a token declared only under .dark-mode", () => {
        expect(() => buildTokens(THEME.replace("--shadow-xs: 0px 1px 2px transparent;", "--color-new: #000000;"))).toThrow(/--color-new/);
    });
});

describe("toCss", () => {
    const css = toCss(buildTokens(THEME));
    const [root, dark] = css.split(".dark-mode {");

    it("puts the light values on :root and the dark ones under .dark-mode, with no Tailwind syntax", () => {
        expect(root).toContain(":root {");
        expect(root).toContain("    --color-bg-brand-solid: var(--color-brand-500);");
        expect(dark).toContain("    --color-bg-brand-solid: var(--color-brand-600);");
        expect(css).not.toMatch(/@theme|@layer|--color-\*|--background-color-|--text-color-|--animate-/);
    });

    it("writes lengths out with their pixels instead of spacing arithmetic", () => {
        expect(root).toContain("    --spacing: 0.25rem; /* 4px */");
        expect(root).toContain("    --text-sm: 0.875rem; /* 14px */");
        expect(css).not.toContain("calc(");
    });

    it("declares again, in the dark block, a token that only switches through what it points at", () => {
        expect(dark).toContain("    --color-text-disabled: var(--color-gray-500);");
        expect(dark).toContain("    --shadow-two: var(--shadow-xs), 0px 2px 4px rgba(10, 13, 18, 0.1);");
        expect(dark).not.toContain("--color-brand-500");
    });
});

describe("toJson", () => {
    it("is the groups plus a note on the format, and parses back", () => {
        const tokens = buildTokens(THEME);
        const json = JSON.parse(toJson(tokens));
        expect(Object.keys(json)).toEqual(["$source", "$generatedBy", "$format", "color", "radius", "spacing", "type", "shadow", "motion"]);
        expect(json.color).toEqual(tokens.groups.color);
        expect(json.radius).toEqual([{ name: "--radius-md", light: "0.5rem", dark: "0.5rem", px: 8 }]);
    });
});
