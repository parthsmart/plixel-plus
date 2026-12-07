import test from "node:test";
import assert from "node:assert/strict";
import {
  validateSearchQuery,
  buildWikimediaSearchUrl,
  normalizeImagePages,
} from "../src/api/wikimedia.js";

test("validateSearchQuery rejects short or empty queries", () => {
  assert.equal(validateSearchQuery("").valid, false);
  assert.equal(validateSearchQuery("a").valid, false);
  assert.equal(validateSearchQuery("  aurora  ").valid, true);
  assert.equal(validateSearchQuery("  aurora  ").query, "aurora");
});

test("buildWikimediaSearchUrl builds proper Wikimedia Commons API query", () => {
  const url = buildWikimediaSearchUrl("nebula", 10);
  assert.equal(url.hostname, "commons.wikimedia.org");
  assert.equal(url.searchParams.get("gsrsearch"), "nebula");
  assert.equal(url.searchParams.get("gsrlimit"), "10");
  assert.equal(url.searchParams.get("origin"), "*");
});

test("normalizeImagePages strips File: prefix and filters missing thumbnails", () => {
  const items = normalizeImagePages({
    1: {
      pageid: 101,
      title: "File:Aurora_Borealis.jpg",
      imageinfo: [{ thumburl: "https://example.com/thumb.jpg", url: "https://example.com/full.jpg" }],
    },
    2: {
      pageid: 102,
      title: "File:Broken.jpg",
      imageinfo: [],
    },
  });
  assert.equal(items.length, 1);
  assert.equal(items[0].title, "Aurora_Borealis.jpg");
  assert.equal(items[0].id, "101");
});
