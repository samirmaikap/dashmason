// Tells our website that the helper has done something: which job, which designs, which style, and our version. That is all of it.
// No data, no file name, no folder and nothing about the person. README.md and the privacy page of the website promise that.
// DO_NOT_TRACK=1 switches it off, and a build server (CI) is not counted.
import { readFileSync } from 'node:fs';
import { shop } from './core.mjs';

const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const off = ({ DO_NOT_TRACK, CI }) => [DO_NOT_TRACK, CI].some((said) => said && !/^(0|false)$/i.test(said));

/** `designs` are names such as "stat/soft". Called when the work is done, so nothing that goes wrong here can harm it. */
export async function used(job, designs, style = 'clean') {
  if (off(process.env)) return;
  try {
    const answer = await fetch(`${shop.replace(/\/$/, '')}/api/used`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ job, version, style, designs: [...new Set(designs)] }), signal: AbortSignal.timeout(1500) });
    const { counted } = await answer.json();
    if (counted && job === 'build') console.error('Counted on our website: one build, the names of its designs, its style and our version. Nothing of your project. DO_NOT_TRACK=1 switches that off.');
  } catch { /* No internet, or a tool that keeps commands off it */ }
}
