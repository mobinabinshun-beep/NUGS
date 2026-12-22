/* Node regression tests for the English-default UI localization contract. */
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
require("../src/runtime/nu-language-engine.js");

const Language = globalThis.NULanguageEngineClass;
const language = new Language({ persist: false });
language.start();
assert.equal(language.getStatus().language, "en", "language engine defaults to English");
assert.equal(language.t("sceneFirstPerson"), "First person", "English scene labels resolve through stable keys");
language.setLanguage("fa");
assert.equal(language.t("sceneFirstPerson"), "اول‌شخص", "Persian strings are available only after explicit selection");
assert.equal(language.t("sceneCameraControls"), "کنترل دوربین", "Persian camera label resolves through localization dictionary");

const source = fs.readFileSync("src/runtime/nu-scene-experience.js", "utf8");
assert.equal(/[\u0600-\u06FF]/.test(source), false, "scene controller contains no hard-coded Persian UI copy");
assert.ok(source.includes('data-i18n="sceneFirstPerson"'), "scene buttons use stable localization keys");
assert.ok(source.includes('data-i18n-aria-label="sceneApplicationLabel"'), "accessible labels use localization keys");

console.log("N.U localization contract tests: PASS");
