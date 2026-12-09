import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";

/**
 * Smoke test for the guard scripts `npm test` runs: each one still runs to completion on the repo
 * as committed. A guard that throws on a missing file or a changed layout would otherwise fail
 * silently as "the check passed".
 */
const run = (...args: string[]) => execFileSync(process.execPath, args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });

describe("guard scripts", () => {
    it("check-skill.mjs passes on the committed skill", () => {
        expect(() => run("scripts/check-skill.mjs")).not.toThrow();
    });

    it("check-token-parity.mjs passes on the committed tokens", () => {
        expect(() => run("scripts/check-token-parity.mjs")).not.toThrow();
    });

    it("build-tokens.mjs --check finds the committed token formats up to date", () => {
        expect(() => run("scripts/build-tokens.mjs", "--check")).not.toThrow();
    });
});
