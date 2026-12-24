import { readFile } from "node:fs/promises";

const readJson = async (path) => JSON.parse(await readFile(path, "utf8"));

const version = (await readJson("version.json")).version;
const packageJson = await readJson("package.json");
const hacs = await readJson("hacs.json");
const card = await readFile("viomi-microwave-card.js", "utf8");
const readme = await readFile("README.md", "utf8");

const failures = [];
const expect = (condition, message) => {
  if (!condition) failures.push(message);
};

const header = card.split("\n", 4).find((line) => line.includes("Viomi Microwave Card"));
expect(/^\d+\.\d+\.\d+$/.test(version), "version.json must contain a semantic version");
expect(packageJson.version === version, "package.json version must match version.json");
expect(hacs.filename === "viomi-microwave-card.js", "hacs.json filename must match the card file");
expect(hacs.content_in_root === true, "hacs.json must keep the card in the repository root");
expect(Boolean(header) && header.includes(`v${version}`), "card header must match version.json");
expect(card.includes('customElements.define("viomi-microwave-card"'), "custom element registration is missing");
expect(readme.includes("images/card-preview.svg"), "README must include the HACS preview image");
expect(readme.includes("viomi-microwave-local"), "README must document the paired integration");
expect(readme.includes("Quick Start"), "README must document Quick Start");
expect(readme.includes("Recipe"), "README must document recipe controls");

if (failures.length) {
  console.error(failures.map((failure) => `- ${failure}`).join("\n"));
  process.exit(1);
}

console.log(`Validated Viomi Microwave Card v${version}`);
