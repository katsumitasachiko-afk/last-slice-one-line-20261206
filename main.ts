import { chmodSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const sliceVoice = readFileSync(new URL("./line.txt", import.meta.url));
const requestedFolder = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
const artifactFile = resolve(requestedFolder, "entry.txt");

writeFileSync(artifactFile, sliceVoice, { mode: 0o644 });
chmodSync(artifactFile, 0o644);
process.stdout.write(sliceVoice);
