import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PRODUCTS, SYSTEM_SERVICES, SYSTEMS } from "../src/config/content";
import { PRODUCTS_AR, SYSTEM_SERVICES_AR, SYSTEMS_AR } from "../src/config/content.ar";
import { WORK, workInGroup, type WorkCopy } from "../src/config/work";
import { dimensions } from "./helpers/image";

const publicDir = path.resolve(__dirname, "../public");

const filled = (copy: WorkCopy) => {
  expect(copy.kind.trim()).not.toBe("");
  expect(copy.summary.trim()).not.toBe("");
  expect(copy.status.trim()).not.toBe("");
  expect(copy.problem.length).toBeGreaterThan(0);
  expect(copy.useCase.who.trim()).not.toBe("");
  expect(copy.useCase.steps.length).toBeGreaterThan(0);
  expect(copy.how.length).toBeGreaterThan(0);
  expect(copy.architecture.layers.length).toBeGreaterThan(1);
  for (const layer of copy.architecture.layers) expect(layer.nodes.length).toBeGreaterThan(0);
  expect(copy.limits.trim()).not.toBe("");
};

describe("case studies", () => {
  it("has unique slugs", () => {
    const slugs = WORK.map((work) => work.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("puts every case study in a known group", () => {
    for (const work of WORK) expect(["system", "product", "client"]).toContain(work.group);
    expect(workInGroup("system").length + workInGroup("product").length + workInGroup("client").length).toBe(
      WORK.length,
    );
  });

  it("covers every system on the homepage, in both languages, in the same order", () => {
    const slugs = workInGroup("system").map((work) => work.slug);
    expect(SYSTEMS.map((system) => system.slug)).toEqual(slugs);
    expect(SYSTEMS_AR.map((system) => system.slug)).toEqual(slugs);
  });

  it("covers every product on the homepage, in both languages, in the same order", () => {
    const slugs = workInGroup("product").map((work) => work.slug);
    expect(PRODUCTS.map((product) => product.slug)).toEqual(slugs);
    expect(PRODUCTS_AR.map((product) => product.slug)).toEqual(slugs);
  });

  it("gives every product an application category, and a live link only where it is https", () => {
    for (const work of workInGroup("product")) {
      expect(work.category).toMatch(/Application$/);
      if (work.live) expect(work.live).toMatch(/^https:\/\//);
    }
  });

  it("keeps client work private: no repository, no live link, and a stated demo brand", () => {
    expect(workInGroup("client").length).toBeGreaterThan(0);
    for (const work of workInGroup("client")) {
      expect(work.repo).toBeUndefined();
      expect(work.href).toBeUndefined();
      expect(work.live).toBeUndefined();
      expect(work.service).toBeUndefined();
      expect(work.category).toMatch(/Application$/);
      // Nothing in the entry may point at the client's code or site.
      expect(JSON.stringify(work)).not.toMatch(/github\.com|https?:\/\//);
      // The page has to say the screenshots are a rebranded copy, in both languages.
      expect(work.imageSource.en).toContain(work.name.split(" ")[0]);
      expect(work.imageSource.ar).toContain(work.name.split(" ")[0]);
      expect(work.imageSource.en).toMatch(/not a real company/);
    }
  });

  it("links each ready-built service to a case study that names it back", () => {
    for (const services of [SYSTEM_SERVICES, SYSTEM_SERVICES_AR]) {
      for (const service of services) {
        expect(WORK.find((work) => work.slug === service.slug)?.service).toBe(service.id);
      }
    }
    expect(SYSTEM_SERVICES_AR.map((s) => s.id)).toEqual(SYSTEM_SERVICES.map((s) => s.id));
  });

  for (const work of WORK) {
    describe(work.slug, () => {
      it("has complete copy in English and Arabic", () => {
        filled(work.en);
        filled(work.ar);
        // The Arabic page shows the same architecture, so the diagrams must match in shape.
        expect(work.ar.architecture.layers.map((layer) => layer.nodes.length)).toEqual(
          work.en.architecture.layers.map((layer) => layer.nodes.length),
        );
        expect(work.ar.how.length).toBe(work.en.how.length);
      });

      if (work.group !== "client") {
        it("links to its public repository", () => {
          expect(work.href).toBe(`https://github.com/${work.repo}`);
        });
      }

      it("says where its screenshots come from", () => {
        expect(work.imageSource.en.trim()).not.toBe("");
        expect(work.imageSource.ar.trim()).not.toBe("");
      });

      it("publishes every image in its own folder, with the declared size and both captions", () => {
        expect(work.images.length).toBeGreaterThan(0);
        for (const image of work.images) {
          expect(image.file.startsWith(`/work/${work.slug}/`)).toBe(true);
          const file = path.join(publicDir, image.file);
          expect(existsSync(file)).toBe(true);
          expect(dimensions(file)).toEqual({ width: image.width, height: image.height });
          expect(image.en.trim()).not.toBe("");
          expect(image.ar.trim()).not.toBe("");
        }
      });

      it("has no unused image files", () => {
        const onDisk = readdirSync(path.join(publicDir, "work", work.slug)).map((name) => `/work/${work.slug}/${name}`);
        expect(onDisk.sort()).toEqual(work.images.map((image) => image.file).sort());
      });
    });
  }
});
