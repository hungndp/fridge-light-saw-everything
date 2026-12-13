import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "9 years lighting nights, no overtime: 4th slice 'evening out' Rosa's meatloaf at 3:07; Miso gets blamed at breakfast; her diet starts today.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
