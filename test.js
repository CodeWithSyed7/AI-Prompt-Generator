// Run: node test.js
const assert = require("assert");
const { buildPrompt } = require("./script.js");

const p = buildPrompt("website", "bakery landing page", "local families", "friendly", "online orders", "Roman Urdu", "checklist");
assert(p.includes("bakery landing page"), "goal included");
assert(p.includes("local families"), "audience included");
assert(p.includes("Answer language: Roman Urdu."), "language line");
assert(p.includes("step-by-step checklist"), "checklist format");
assert(p.includes("Extra details: online orders"), "details included");

const short = buildPrompt("study", "photosynthesis", "", "simple", "", "Urdu", "short");
assert(short.includes("under 200 words"), "short format");
assert(short.includes("Answer language: Urdu."), "urdu language");

const fallback = buildPrompt("unknown-cat", "", "", "", "");
assert(fallback.includes("my idea"), "empty goal fallback");
assert(fallback.includes("Answer language: English."), "default language");

console.log("All tests passed ✅");
