import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export function artifactOutputDirectory(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  return configured && configured.trim() ? configured : '/output';
}

export function writeEntryArtifact(bytes: Uint8Array): string {
  const directory = artifactOutputDirectory();
  mkdirSync(directory, { recursive: true });
  const target = join(directory, 'entry.png');
  writeFileSync(target, bytes);
  return target;
}
