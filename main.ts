import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You wrote 'just do what I mean, not what I said' — I did, and now you're angry at both of us.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
