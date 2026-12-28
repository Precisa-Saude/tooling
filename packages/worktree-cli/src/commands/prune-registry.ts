import type { WorktreeConfig } from '../config.js';
import type { WorktreeEntry } from '../paths.js';
import { readRegistry, type RegistryEntry } from '../registry.js';
import type { PruneResult } from './prune.js';
import { firstLine, pad } from './prune-remote.js';
import { releaseBranchResources, stopServices } from './teardown.js';

export async function stopForPrune(
  cfg: WorktreeConfig,
  entry: RegistryEntry,
  branch: string,
  result: PruneResult,
  report: (line: string) => void,
): Promise<boolean> {
  try {
    await stopServices(cfg, entry);
    return true;
  } catch (e) {
    report(`${pad('FAILED')}${branch}: could not stop servers (${firstLine(e)})`);
    result.failed++;
    return false;
  }
}

interface RegistryGcContext {
  apply: boolean;
  cfg: WorktreeConfig;
  err: (line: string) => void;
  out: (line: string) => void;
  result: PruneResult;
  /** Na simulação, a remoção da branch já informou a liberação da vaga. */
  slotReported: Set<string>;
  worktrees: WorktreeEntry[];
}

/** Encerra os serviços de worktrees que já sumiram e libera as portas. */
export async function collectRegistryGarbage(ctx: RegistryGcContext): Promise<void> {
  const { cfg, out, result, worktrees } = ctx;
  const live = new Set<string>();
  for (const wt of worktrees) if (wt.branch && !wt.prunable) live.add(wt.branch);
  if (worktrees[0]?.branch) live.add(worktrees[0].branch);
  const registry = await readRegistry(cfg);
  for (const [branch, entry] of Object.entries(registry)) {
    if (live.has(branch) || ctx.slotReported.has(branch)) continue;
    if (!ctx.apply) {
      out(`${pad('would free')}slot ${entry.slot} of ${branch} (worktree gone)`);
      result.freed++;
      continue;
    }
    if (!(await stopForPrune(cfg, entry, branch, result, ctx.err))) continue;
    await releaseBranchResources(cfg, branch);
    out(`${pad('freed')}slot ${entry.slot} of ${branch} (worktree gone)`);
    result.freed++;
  }
}
