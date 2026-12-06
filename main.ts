import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertValidImageArtifact } from './src/artifact.ts';
import { writeEntryArtifact } from './src/output.ts';
import { portrait } from './src/portrait.ts';

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, 'assets', portrait.assetFile);
const bytes = readFileSync(sourcePath);
const inspection = assertValidImageArtifact(bytes, {
  width: portrait.width,
  height: portrait.height,
  maxBytes: portrait.maxBytes,
});
const target = writeEntryArtifact(bytes);

console.log(
  `wrote ${target}: ${portrait.title}; ${inspection.format}, ` +
    `${inspection.width}x${inspection.height}, ${inspection.bytes} bytes`,
);
