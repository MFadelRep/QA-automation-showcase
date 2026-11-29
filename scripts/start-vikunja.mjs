import { spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { once } from 'node:events';

const binary = resolve('.vikunja/v2.8.0/vikunja-v2.8.0-linux-amd64');
const port = process.argv[2] ?? '3456';
if (!/^\d{1,5}$/.test(port) || Number(port) < 1024 || Number(port) > 65535) {
  throw new Error('Choose a port from 1024 to 65535.');
}

const directory = await mkdtemp(resolve(tmpdir(), 'showcase-vikunja-'));
try {
  const server = spawn(binary, [], {
    cwd: directory,
    stdio: 'inherit',
    env: {
      ...process.env,
      VIKUNJA_SERVICE_INTERFACE: `127.0.0.1:${port}`,
      VIKUNJA_SERVICE_PUBLICURL: `http://127.0.0.1:${port}/`,
      VIKUNJA_SERVICE_ENABLEREGISTRATION: 'true',
      VIKUNJA_DATABASE_TYPE: 'sqlite',
      VIKUNJA_DATABASE_PATH: resolve(directory, 'db.sqlite'),
    },
  });
  const stop = () => server.kill('SIGTERM');
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);
  const [code, signal] = await once(server, 'exit');
  if (!signal) process.exitCode = code ?? 1;
} finally {
  await rm(directory, { recursive: true, force: true });
}
