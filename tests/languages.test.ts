import test from "node:test";
import assert from "node:assert/strict";
import {
  greetings,
  isLocale,
  languages,
  welcomeDuration,
} from "../data/languages.ts";

test("the welcome screen covers the same 20 languages as the picker, one at a time", () => {
  assert.equal(languages.length, 20);
  assert.equal(greetings.length, 20);
  assert.equal(new Set(greetings.map((g) => g.welcome)).size, 20);
  assert.deepEqual(
    greetings.map((g) => g.code).sort(),
    languages.map((l) => l.code).sort(),
  );
  let elapsed = 0;
  for (const greeting of greetings) {
    assert.equal(greeting.start, elapsed);
    assert.ok(greeting.duration > 0);
    elapsed += greeting.duration;
  }
  assert.equal(elapsed, welcomeDuration);
});

test("every selectable language has a complete local dictionary", async () => {
  const { default: english } = await import("../data/locales/en.ts");
  function check(value: unknown, reference: unknown, path: string) {
    if (typeof reference === "string") {
      assert.ok(typeof value === "string" && value.trim(), path);
      return;
    }
    assert.ok(
      value &&
        typeof value === "object" &&
        reference &&
        typeof reference === "object",
      path,
    );
    assert.deepEqual(
      Object.keys(value).sort(),
      Object.keys(reference).sort(),
      path,
    );
    for (const [key, field] of Object.entries(reference)) {
      check(Reflect.get(value, key), field, `${path}.${key}`);
    }
  }
  for (const { code } of languages) {
    assert.ok(isLocale(code));
    const { default: messages } = await import(`../data/locales/${code}.ts`);
    check(messages, english, code);
    if (code !== "en") assert.notEqual(messages.intro, english.intro, code);
  }
  for (const value of [null, "", "constructor", "../en", "unknown"])
    assert.equal(isLocale(value), false);
});
