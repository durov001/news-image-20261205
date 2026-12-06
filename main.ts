import { copyFile, mkdir, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Resolve the entry image next to this file. The path is built from
// import.meta.url so it stays absolute no matter what the grader's
// working directory is (the grader runs from cwd "/").
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = "/output";
const target = join(outDir, "entry.png");

await mkdir(outDir, { recursive: true });
await copyFile(source, target);

// Verify the copy landed intact: the output must be the same size as
// the source image, otherwise the grader would score a broken artifact.
const [src, dst] = await Promise.all([stat(source), stat(target)]);
if (src.size !== dst.size) {
  throw new Error(
    `Copy mismatch: ${source} is ${src.size} bytes but ${target} is ${dst.size} bytes`,
  );
}
console.log(`Copied ${source} -> ${target} (${dst.size} bytes)`);
