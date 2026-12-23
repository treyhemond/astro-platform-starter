// Saves /resume as public/Trey-Hemond-Resume.pdf, using the installed Edge or Chrome (no extra packages).
// Run `npm run pdf` after changing src/data/resume.ts, with `npm run build && npm run preview` running in another terminal.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const url = process.argv[2] ?? 'http://localhost:4321/resume/';
const out = resolve('public/Trey-Hemond-Resume.pdf');
const browser = [
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome'
].find(existsSync);
if (!browser) throw new Error('No Edge or Chrome found.');
if (!(await fetch(url)).ok) throw new Error(`${url} is not answering.`);

const profile = mkdtempSync(join(tmpdir(), 'resume-pdf-'));
try {
    execFileSync(browser, ['--headless', '--disable-gpu', '--no-pdf-header-footer', `--user-data-dir=${profile}`, `--print-to-pdf=${out}`, url], { stdio: 'ignore', timeout: 45000 });
} finally {
    rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
console.log(`Saved ${out} (${Math.round(statSync(out).size / 1024)} kB)`);
