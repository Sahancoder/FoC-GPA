import { Profile } from '../domain/catalogue';
import { envelope, validateProfile } from './validation';

export const STORAGE_KEY = 'foc-overview-v1';

export function saveRecords(records: Profile[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(envelope(records).records));
  } catch {
    // Storage may be unavailable or full; the in-memory session remains usable.
  }
}

export function readRecords(): { records: Profile[]; raw: string | null; quarantined: boolean; error: string | null } {
  let raw: string | null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    return { records: [], raw: null, quarantined: false, error: error instanceof Error ? error.message : 'Storage unavailable' };
  }
  if (raw === null) return { records: [], raw: null, quarantined: false, error: null };
  try {
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) throw new Error('Unsupported legacy storage');
    if (data.length > 1) {
      const first = data[0];
      if (!first || typeof first !== 'object') throw new Error('Invalid legacy record');
      if (!Object.keys(first).some((key) => key === 'index')) throw new Error('Invalid legacy record');
      throw new Error('Multiple legacy records require a claimed profile');
    }
    const records = data.map(validateProfile);
    return { records, raw, quarantined: false, error: null };
  } catch (error) {
    let quarantined = false;
    try {
      const data = JSON.parse(raw);
      quarantined = Array.isArray(data) && data.length > 1;
    } catch (parseError) {
      void parseError;
    }
    return { records: [], raw, quarantined, error: error instanceof Error ? error.message : 'Invalid stored data' };
  }
}
