/* eslint-disable no-console -- CLI de stop: imprime progresso no console de propósito */
import { hasServices, noServicesMessage, type WorktreeConfig } from '../config.js';
import { getBranchEntry, withLock } from '../registry.js';
import { stopServices } from './teardown.js';

export interface StopOptions {
  branch: string;
  cfg: WorktreeConfig;
}

export async function stop({ branch, cfg }: StopOptions): Promise<void> {
  if (!hasServices(cfg)) {
    console.log(noServicesMessage(cfg, 'stop'));
    return;
  }

  await withLock(cfg, async () => {
    const entry = await getBranchEntry(cfg, branch);
    if (!entry) {
      console.error(`No ports registered for '${branch}'.`);
      process.exit(1);
    }

    if (!(await stopServices(cfg, entry))) {
      console.log(`No dev servers running for '${branch}'.`);
    }
  });
}
