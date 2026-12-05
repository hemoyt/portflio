import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

type Redirect = {
  source: string;
  destination: string;
  has?: { type: string; value: string }[];
};

const config = JSON.parse(readFileSync(path.join(__dirname, "..", "vercel.json"), "utf8")) as {
  redirects: Redirect[];
};

const hostOf = (redirect: Redirect) => redirect.has?.find((condition) => condition.type === "host")?.value;

describe("vercel.json redirects", () => {
  // Vercel compiles "/:path*" to a pattern that needs at least one segment, so
  // it never matches the bare root "/". A host that should send every request
  // elsewhere needs its own "/" rule, or its home page is served unredirected
  // (with every asset request redirected away, so it renders unstyled).
  it("redirects the root of every host it sends elsewhere, not only its sub-paths", () => {
    const catchAllHosts = config.redirects
      .filter((redirect) => redirect.source === "/:path*" && hostOf(redirect))
      .map((redirect) => hostOf(redirect));
    expect(catchAllHosts.length).toBeGreaterThan(0);

    for (const host of catchAllHosts) {
      const catchAll = config.redirects.find((r) => r.source === "/:path*" && hostOf(r) === host)!;
      const root = config.redirects.find((r) => r.source === "/" && hostOf(r) === host);
      expect(root, `missing a "/" redirect for ${host}`).toBeDefined();
      expect(root!.destination).toBe(catchAll.destination);
    }
  });

  it("sends the old audit subdomain to the Teardown on the main domain", () => {
    const root = config.redirects.find((r) => r.source === "/" && hostOf(r) === "audit.ibrahemahmed.com");
    expect(root?.destination).toBe("https://ibrahemahmed.com/audit/");
  });
});
