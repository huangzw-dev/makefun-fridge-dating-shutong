// Author: 书童. Node.js 22+ entry: writes the profile to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "Looking for someone who won't judge the three open hot sauces, the lone heroic pickle or the March birthday cake — he shares the good cheese, eventually.\n");
