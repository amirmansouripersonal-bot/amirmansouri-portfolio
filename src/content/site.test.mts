import assert from "node:assert/strict";
import test from "node:test";
import { filterProjects, getContent } from "./site.ts";

test("fa is rtl and en is ltr", () => {
  assert.equal(getContent("fa").dir, "rtl");
  assert.equal(getContent("en").dir, "ltr");
});

test("contact keeps the résumé phone and hides an empty github", () => {
  const fa = getContent("fa");
  assert.equal(fa.person.phone, "09176234839");
  assert.equal("github" in fa.person, false);
  assert.equal(getContent("en").person.phone, "09176234839");
});

test("optional project links stay null instead of a placeholder", () => {
  const projects = getContent("en").projects;
  assert.equal(projects.find((item) => item.id === "talentaz")?.url, "https://my.talentaz.app");
  assert.equal(projects.find((item) => item.id === "amirebazar")?.url, null);
  assert.equal(projects.some((item) => item.id === "tomancash" || item.id === "hamrah-academy"), false);
});

test("product filter keeps product work and drops the agency", () => {
  const visible = filterProjects(getContent("en").projects, "product").map((item) => item.id);
  assert.deepEqual(visible, ["talentaz", "pm-bootcamp"]);
});

test("the homepage does not publish the optimized sales figures", () => {
  for (const locale of ["fa", "en"] as const) {
    const content = getContent(locale);
    const story = JSON.stringify({ about: content.about, experience: content.experience, projects: content.projects });
    assert.equal("stats" in content, false);
    assert.equal(story.includes("30%"), false);
    assert.equal(story.includes("٪"), false);
  }
});
