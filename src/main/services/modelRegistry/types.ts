import type { CharacterEntry } from '../../../shared/types';

export interface ModelScanResult {
  entries: CharacterEntry[];
  warnings: string[];
}
