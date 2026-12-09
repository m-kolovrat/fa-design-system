#!/usr/bin/env node
/**
 * Token formats — styles/theme.css as plain CSS and as JSON.
 *
 * styles/theme.css is a Tailwind v4 `@theme` block, so only a Tailwind v4 app can read it.
 * This script writes the same tokens in two formats any stack can take:
 *
 *   - styles/tokens.css   custom properties, light values on `:root`, dark values under
 *                         `.dark-mode`. No Tailwind, no React.
 *   - styles/tokens.json  the same tokens grouped by color / radius / spacing / type /
 *                         shadow / motion, each with its light and dark value resolved to
 *                         a literal, for stacks that can't use custom properties (Sass
 *                         variables, a MUI theme, a Tailwind 3 config).
 *
 * Both files are committed, so a frontend that can't install the package can copy them from
 * a tag. theme.css stays the only file anyone edits.
 *
 * Run: node scripts/build-tokens.mjs           writes both files      (npm run tokens:build)
 *      node scripts/build-tokens.mjs --check   fails if they're stale (npm run tokens:formats, part of npm test)
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// ---------------------------------------------------------------------------
// What goes in, and where
// ---------------------------------------------------------------------------

/**
 * Tailwind's spacing base. theme.css never declares it (it is Tailwind's default) but
 * builds the type scale on it (`calc(var(--spacing) * 3.5)`), so the neutral formats
 * have to carry it.
 */
export const SPACING_BASE = "0.25rem";

/**
 * @typedef {object} Token
 * @property {string} name the custom property, e.g. `--color-bg-brand-solid`
 * @property {string} light literal value in light mode
 * @property {string} dark literal value under `.dark-mode`
 * @property {{ light: string | null, dark: string | null }} [alias] the custom property each mode points at
 * @property {number} [px] the value in pixels, when it is one length
 */

/** Group → the custom property prefixes it holds. A prefix in no group fails the build. */
export const GROUPS = {
    color: ["--color-"],
    radius: ["--radius-"],
    spacing: ["--spacing", "--max-width-", "--breakpoint-"],
    type: ["--font-", "--text-"],
    shadow: ["--shadow-", "--drop-shadow-"],
    motion: ["--default-transition-", "--transition-duration-", "--ease-"],
};

/** Declarations of theme.css that are Tailwind plumbing, not tokens. */
export const SKIPPED = [
    // `--color-*: initial` resets Tailwind's stock palette.
    { test: (name) => name.endsWith("-*"), why: "Tailwind namespace reset" },
    // Tailwind reads these namespaces to build `bg-*`, `text-*`, `border-*`, `ring-*` and
    // `outline-*` utilities. Every one is an alias of a `--color-*` token, which is the
    // name another stack uses.
    {
        test: (name) => /^--(background|text|border|ring|outline)-color-/.test(name),
        why: "Tailwind utility namespace (an alias of a --color-* token)",
    },
    // Named animations need their @keyframes, which are component CSS, not tokens.
    { test: (name) => name.startsWith("--animate-"), why: "animation shorthand; needs its @keyframes" },
];

const groupOf = (name) => Object.keys(GROUPS).find((group) => GROUPS[group].some((prefix) => name.startsWith(prefix)));

// ---------------------------------------------------------------------------
// Parse theme.css
// ---------------------------------------------------------------------------

const DARK_MARKER = ".dark-mode {";
const DECL_RE = /(--[a-zA-Z0-9_*-]+)\s*:\s*([^;{}]+);/g;

function parseDecls(block) {
    const map = new Map();
    for (const m of block.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(DECL_RE)) {
        // The last declaration of a name wins, as in the cascade.
        map.delete(m[1]);
        map.set(m[1], m[2].trim().replace(/\s+/g, " "));
    }
    return map;
}

/**
 * theme.css → `{ light, dark }`, two Maps of custom property → raw value in file order:
 * everything before `.dark-mode {` and everything after it.
 */
export function parseTheme(themeCss) {
    const darkStart = themeCss.indexOf(DARK_MARKER);
    if (darkStart === -1) throw new Error("Could not find `.dark-mode {` in theme.css");
    return { light: parseDecls(themeCss.slice(0, darkStart)), dark: parseDecls(themeCss.slice(darkStart)) };
}

// ---------------------------------------------------------------------------
// Resolve a value to a literal
// ---------------------------------------------------------------------------

const VAR_RE = /var\((--[a-zA-Z0-9_-]+)\)/g;
const SOLE_VAR_RE = /^var\((--[a-zA-Z0-9_-]+)\)$/;

const trimNumber = (n) => String(Math.round(n * 10000) / 10000);

/** `calc(0.25rem * 3.5)` → `0.875rem`. Anything else is returned as it came. */
function foldCalc(value) {
    return value.replace(/calc\(\s*([\d.]+)(rem|px)\s*\*\s*([\d.]+)\s*\)/g, (_, base, unit, factor) => `${trimNumber(base * factor)}${unit}`);
}

function toHex(r, g, b, a = 1) {
    const h2 = (n) => Math.round(n).toString(16).padStart(2, "0");
    return `#${h2(r)}${h2(g)}${h2(b)}${a >= 1 ? "" : h2(a * 255)}`;
}

/** A color literal → lowercase hex (`#rrggbb`, or `#rrggbbaa` with alpha). Not a color → null. */
export function colorToHex(value) {
    const v = value.trim();
    let m = v.match(/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*(?:[/,]\s*([\d.]+))?\s*\)$/i);
    if (m) return toHex(+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]);
    m = v.match(/^#([0-9a-f]{6})([0-9a-f]{2})?$/i);
    if (m) return `#${m[1]}${m[2] ?? ""}`.toLowerCase();
    return null;
}

/** A single length → pixels (1rem = 16px). Not a single length → null. */
export function lengthToPx(value) {
    const m = value.trim().match(/^(-?[\d.]+)(rem|px)$/);
    if (!m) return null;
    return Math.round(parseFloat(m[1]) * (m[2] === "rem" ? 16 : 1) * 10000) / 10000;
}

/**
 * The value a custom property ends up with in one mode, with every `var()` it can follow
 * replaced: the dark scope falls back to the light one, as under `.dark-mode`. A `var()`
 * with a fallback (`var(--font-inter, "Inter")`) or with no declaration is left in place.
 */
export function resolveValue(name, mode, scopes, seen = new Set()) {
    if (seen.has(name)) throw new Error(`Circular reference at ${name}`);
    const raw = (mode === "dark" ? scopes.dark.get(name) : undefined) ?? scopes.light.get(name);
    if (raw === undefined) return undefined;
    const next = new Set(seen).add(name);
    return foldCalc(raw.replace(VAR_RE, (whole, ref) => resolveValue(ref, mode, scopes, next) ?? whole));
}

// ---------------------------------------------------------------------------
// Build the token list
// ---------------------------------------------------------------------------

/**
 * theme.css → the tokens, grouped.
 *
 * Returns `{ groups, skipped }`. `groups` maps each key of GROUPS to an array (file order) of
 *
 *   { name, light, dark, alias?, px? }
 *
 *   name   the custom property (`--color-bg-brand-solid`)
 *   light  its literal value in light mode; colors as hex (`#rrggbb` / `#rrggbbaa`)
 *   dark   the same under `.dark-mode`; equal to `light` when the token doesn't switch
 *   alias  `{ light, dark }`: the custom property the value points at, when it is a plain
 *          `var(--x)`. Either side is null when that mode holds a literal.
 *   px     the value in pixels, when it is one rem or px length (the same in both modes)
 *
 * and `raw` (not part of the JSON): the declarations as written, for the CSS output.
 * `skipped` lists the names left out, with the reason.
 */
export function buildTokens(themeCss) {
    const parsed = parseTheme(themeCss);
    const scopes = {
        light: new Map([["--spacing", SPACING_BASE], ...parsed.light]),
        dark: parsed.dark,
    };

    /** @type {Record<keyof typeof GROUPS, Token[]>} */
    const groups = { color: [], radius: [], spacing: [], type: [], shadow: [], motion: [] };
    const skipped = [];
    const unknown = [];
    const kept = new Set();

    for (const name of scopes.light.keys()) {
        const skip = SKIPPED.find((rule) => rule.test(name));
        if (skip) {
            skipped.push({ name, why: skip.why });
            continue;
        }
        const group = groupOf(name);
        if (!group) {
            unknown.push(name);
            continue;
        }
        kept.add(name);

        const literal = (mode) => {
            const value = resolveValue(name, mode, scopes);
            return group === "color" ? (colorToHex(value) ?? value) : value;
        };
        const token = { name, light: literal("light"), dark: literal("dark") };

        const aliasOf = (raw) => raw?.match(SOLE_VAR_RE)?.[1] ?? null;
        const alias = { light: aliasOf(scopes.light.get(name)), dark: aliasOf(scopes.dark.get(name) ?? scopes.light.get(name)) };
        if (alias.light || alias.dark) token.alias = alias;

        const px = lengthToPx(token.light);
        if (px !== null && px === lengthToPx(token.dark)) token.px = px;

        groups[group].push(token);
    }

    for (const name of scopes.dark.keys()) {
        if (SKIPPED.some((rule) => rule.test(name))) continue;
        if (!scopes.light.has(name)) unknown.push(`${name} (declared under .dark-mode only)`);
    }
    if (unknown.length > 0) {
        throw new Error(
            `theme.css declares custom properties that scripts/build-tokens.mjs has no group for:\n  ${unknown.join("\n  ")}\n` +
                `Add the prefix to GROUPS (a token) or to SKIPPED (Tailwind plumbing).`,
        );
    }

    // A token that isn't declared again under `.dark-mode` but points at one that is
    // (`--color-text-disabled: var(--color-gray-500)`) only switches when `.dark-mode` sits on
    // the root element itself: a custom property is inherited with its `var()` already
    // replaced. The CSS output declares these again in the dark block, so `.dark-mode` works
    // on any element.
    const refsOf = (value) => [...value.matchAll(VAR_RE)].map((m) => m[1]);
    const switches = (name, seen = new Set()) => {
        if (seen.has(name)) return false;
        seen.add(name);
        if (scopes.dark.has(name)) return true;
        return refsOf(scopes.light.get(name) ?? "").some((ref) => switches(ref, seen));
    };
    const redeclared = [...scopes.light].filter(([name, value]) => kept.has(name) && !scopes.dark.has(name) && refsOf(value).some((ref) => switches(ref)));

    const raw = {
        light: [...scopes.light].filter(([name]) => kept.has(name)),
        dark: [...[...scopes.dark].filter(([name]) => kept.has(name)), ...redeclared],
    };
    return { groups, skipped, raw };
}

// ---------------------------------------------------------------------------
// Write the two formats
// ---------------------------------------------------------------------------

const TITLES = { color: "Color", radius: "Radius", spacing: "Spacing and layout", type: "Type", shadow: "Shadow", motion: "Motion" };

function cssBlock(selector, decls) {
    const lines = [`${selector} {`];
    for (const group of Object.keys(GROUPS)) {
        const inGroup = decls.filter(([name]) => groupOf(name) === group);
        if (inGroup.length === 0) continue;
        if (lines.length > 1) lines.push("");
        lines.push(`    /* ${TITLES[group]} */`);
        for (const [name, value] of inGroup) {
            // Lengths are written out (no Tailwind `--spacing` arithmetic to follow) with their pixels.
            const folded = foldCalc(value.replace(/var\(--spacing\)/g, SPACING_BASE));
            const px = /rem$/.test(folded) ? lengthToPx(folded) : null;
            lines.push(`    ${name}: ${folded};${px === null ? "" : ` /* ${px}px */`}`);
        }
    }
    lines.push("}");
    return lines.join("\n");
}

/**
 * The tokens as plain CSS. Values keep their `var()` chains (a semantic token still points
 * at its ramp step), so overriding one primitive still moves everything bound to it.
 */
export function toCss({ raw }) {
    return [
        "/*",
        " * Fa Design System tokens as plain CSS custom properties: light values on :root, dark",
        " * values under .dark-mode. Needs no Tailwind and no React.",
        " *",
        " * GENERATED from styles/theme.css by scripts/build-tokens.mjs. Don't edit this file:",
        " * change theme.css and run `npm run tokens:build`.",
        " */",
        "",
        cssBlock(":root", raw.light),
        "",
        cssBlock(".dark-mode", raw.dark),
        "",
    ].join("\n");
}

/** The tokens as JSON: one array per group, every value resolved to a literal for both modes. */
export function toJson({ groups }) {
    const out = {
        $source: "styles/theme.css",
        $generatedBy: "scripts/build-tokens.mjs (npm run tokens:build). Don't edit this file.",
        $format:
            "Each group is an array of { name, light, dark, alias?, px? }. name is the CSS custom property. light and dark are literal values " +
            "(colors as #rrggbb or #rrggbbaa); they are equal when the token doesn't switch in dark mode. alias names the custom property the " +
            "value points at in each mode, when it is a reference. px is the value in pixels when it is a single length (1rem = 16px).",
        ...groups,
    };
    return `${JSON.stringify(out, null, 4)}\n`;
}

// ---------------------------------------------------------------------------
// CLI
// ---------------------------------------------------------------------------

async function main() {
    const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
    const check = process.argv.includes("--check");
    const prettier = await import("prettier");

    const tokens = buildTokens(readFileSync(path.join(ROOT, "styles/theme.css"), "utf8"));
    const outputs = [
        ["styles/tokens.css", toCss(tokens)],
        ["styles/tokens.json", toJson(tokens)],
    ];

    const stale = [];
    for (const [file, text] of outputs) {
        const full = path.join(ROOT, file);
        // Formatted the way `npm run prettier` would, so the committed file never changes under it.
        const formatted = await prettier.format(text, { ...(await prettier.resolveConfig(full)), filepath: full });
        let current = null;
        try {
            current = readFileSync(full, "utf8");
        } catch {
            // not written yet
        }
        if (current === formatted) continue;
        if (check) stale.push(file);
        else writeFileSync(full, formatted);
    }

    if (stale.length > 0) {
        console.error(
            `\n✗ ${stale.join(" and ")} ${stale.length > 1 ? "are" : "is"} out of date with styles/theme.css.\n  Run \`npm run tokens:build\` and commit the result.\n`,
        );
        process.exit(1);
    }
    const count = Object.values(tokens.groups).reduce((n, list) => n + list.length, 0);
    console.log(`✓ styles/tokens.css and styles/tokens.json ${check ? "match" : "written from"} styles/theme.css (${count} tokens)`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    main().catch((error) => {
        console.error(`\n✗ ${error.message}\n`);
        process.exit(1);
    });
}
