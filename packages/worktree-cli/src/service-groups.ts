import { execFileSync, spawnSync } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';

import type { ServiceGroup } from './registry.js';

// O grupo pode sobreviver ao pnpm. Confira o identificador herdado por um
// membro ativo antes de sinalizar um grupo cujo número pode ter sido reutilizado.
function running({ pgid, token }: ServiceGroup): boolean {
  if (!Number.isSafeInteger(pgid) || pgid <= 1 || !/^[a-f0-9-]{36}$/.test(token)) {
    throw new Error('Invalid detached service identity');
  }
  const rows = execFileSync('ps', ['-axo', 'pid=,pgid=,stat='], { encoding: 'utf8' });
  for (const row of rows.split('\n')) {
    const [pid, group, state] = row.trim().split(/\s+/);
    if (!pid || Number(group) !== pgid || state?.startsWith('Z')) continue;
    // O ambiente dos processos não deve aparecer nos diagnósticos.
    const result = spawnSync('ps', ['eww', '-p', pid, '-o', 'command='], { encoding: 'utf8' });
    if (result.status === 1 && !result.stderr) continue;
    if (result.status !== 0) throw new Error(`Cannot verify process group ${pgid}`);
    if (result.stdout.split(/\s+/).includes(`PRECISA_WORKTREE_RUN=${token}`)) return true;
  }
  return false;
}

export function hasRunningGroup(groups: ServiceGroup[]): boolean {
  return groups.some(running);
}

export async function stopGroups(groups: ServiceGroup[]): Promise<boolean> {
  let pending = groups.filter(running);
  if (!pending.length) return false;
  for (const signal of ['SIGTERM', 'SIGKILL'] as const) {
    for (const { pgid } of pending) {
      try {
        process.kill(-pgid, signal);
      } catch (err) {
        if ((err as NodeJS.ErrnoException).code !== 'ESRCH') throw err;
      }
    }
    const deadline = Date.now() + 1000;
    do {
      await sleep(50);
      pending = pending.filter(running);
      if (!pending.length) return true;
    } while (Date.now() < deadline);
  }
  throw new Error(`Failed to stop service groups: ${pending.map((g) => g.pgid).join(', ')}`);
}
