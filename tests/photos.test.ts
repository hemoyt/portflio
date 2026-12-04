import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PHOTOS } from "../src/config/photos";
import { dimensions } from "./helpers/image";

const publicDir = path.resolve(__dirname, "../public");

describe("published photos", () => {
  it("has at least one photo", () => {
    expect(PHOTOS.length).toBeGreaterThan(0);
  });

  it("has no duplicate files", () => {
    const sources = PHOTOS.map((photo) => photo.src);
    expect(new Set(sources).size).toBe(sources.length);
  });

  for (const photo of PHOTOS) {
    describe(photo.src, () => {
      const file = path.join(publicDir, photo.src);

      it("is a site-root path to a file that exists in public/", () => {
        expect(photo.src.startsWith("/")).toBe(true);
        expect(existsSync(file)).toBe(true);
      });

      it("declares the file's real pixel size", () => {
        expect(dimensions(file)).toEqual({ width: photo.width, height: photo.height });
      });

      it("has alt text and a caption in both languages", () => {
        for (const copy of [photo.en, photo.ar]) {
          expect(copy.alt.trim().length).toBeGreaterThan(10);
          expect(copy.caption.trim().length).toBeGreaterThan(5);
        }
        expect(photo.en.alt).not.toBe(photo.ar.alt);
      });
    });
  }
});
