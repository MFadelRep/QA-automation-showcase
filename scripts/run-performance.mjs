import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir } from 'node:fs/promises';
import { setTimeout } from 'node:timers/promises';

const url = 'http://127.0.0.1:3457/api/v1/info';
await mkdir('test-results/performance', { recursive: true });
const server = spawn(process.execPath, ['scripts/start-vikunja.mjs', '3457'], { stdio: 'inherit' });
const stopped = once(server, 'exit');

async function waitForApp() {
  for (let attempt = 0; attempt < 60; attempt++) {
    if (server.exitCode !== null || server.signalCode !== null) {
      throw new Error('Vikunja exited before it was ready.');
    }
    const response = await fetch(url, { signal: AbortSignal.timeout(500) }).catch(() => undefined);
    if (response?.ok && (await response.json()).version === 'v2.8.0') return;
    await setTimeout(250);
  }
  throw new Error('Vikunja did not become ready on port 3457.');
}

let k6;
const stop = () => {
  k6?.kill('SIGTERM');
  server.kill('SIGTERM');
  process.exitCode = 1;
};
process.once('SIGINT', stop);
process.once('SIGTERM', stop);

try {
  await waitForApp();
  k6 = spawn('k6', [
    'run', '--summary-export=test-results/performance/k6-summary.json', 'performance/project-tasks.js',
  ], { stdio: 'inherit' });
  const [code] = await once(k6, 'exit');
  process.exitCode = code ?? 1;
} finally {
  server.kill('SIGTERM');
  await stopped;
}
