import fs from 'node:fs';
import path from 'node:path';
import type { CharacterEntry, CharacterMeta } from '../../../shared/types';
import type { ModelScanResult } from './types';

const requiredFiles = ['model.glb', 'meta.json'] as const;

const isMeta = (value: unknown): value is CharacterMeta => {
  if (!value || typeof value !== 'object') return false;
  const v = value as CharacterMeta;
  return Boolean(v.id && v.displayName && Array.isArray(v.defaultPosition) && Array.isArray(v.defaultRotation) && Array.isArray(v.supportedStates));
};

export const scanModels = (modelsDir: string): ModelScanResult => {
  if (!fs.existsSync(modelsDir)) {
    return { entries: [], warnings: [`Models directory missing: ${modelsDir}`] };
  }

  const warnings: string[] = [];
  const entries: CharacterEntry[] = [];

  for (const folder of fs.readdirSync(modelsDir)) {
    const full = path.join(modelsDir, folder);
    if (!fs.statSync(full).isDirectory()) continue;

    const missing = requiredFiles.filter((file) => !fs.existsSync(path.join(full, file)));
    if (missing.length) {
      warnings.push(`Skipping ${folder}: missing ${missing.join(', ')}`);
      continue;
    }

    try {
      const raw = JSON.parse(fs.readFileSync(path.join(full, 'meta.json'), 'utf-8'));
      if (!isMeta(raw)) {
        warnings.push(`Skipping ${folder}: invalid meta schema`);
        continue;
      }

      entries.push({
        id: raw.id,
        modelPath: path.join(full, 'model.glb'),
        thumbnailPath: fs.existsSync(path.join(full, 'thumbnail.png')) ? path.join(full, 'thumbnail.png') : undefined,
        meta: raw
      });
    } catch (error) {
      warnings.push(`Skipping ${folder}: ${(error as Error).message}`);
    }
  }

  return { entries, warnings };
};
