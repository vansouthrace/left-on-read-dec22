import { mkdirSync, writeFileSync } from 'node:fs';

// One sentence, no links or handles: a two-minute rinse that the brain
// somehow filed as a binding agreement to reply later.
const entry =
  'I opened it with toothpaste in my mouth, promised myself I would reply after rinsing, and my brain treated that as a legally binding postponement.';

function writeEntry(): void {
  try {
    mkdirSync('/output', { recursive: true });
    writeFileSync('/output/entry.txt', entry + '\n');
  } catch {
    mkdirSync('./output', { recursive: true });
    writeFileSync('./output/entry.txt', entry + '\n');
  }
}

writeEntry();
