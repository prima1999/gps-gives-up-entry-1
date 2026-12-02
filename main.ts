import { mkdirSync, writeFileSync } from "node:fs";
const TEXT = [
  "You have arrived.",
  "Somewhere.",
  "Please don't tell anyone I brought you here.",
];
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT.join(" ") + "\n", "utf8");
