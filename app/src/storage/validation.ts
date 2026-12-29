import { DB, Grade, Medical, Profile, normalizeGrade, intakes, grades } from '../domain/catalogue';

function objectOnly(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Object required');
  return value as Record<string, unknown>;
}

export function identity(profile: Profile): string {
  return `${profile.dep}|${profile.batch}|${profile.index}`;
}

export function validateProfile(value: unknown): Profile {
  const v = objectOnly(value);
  if (Object.keys(v).some((key) => key === '__proto__' || key === 'constructor' || key === 'prototype')) {
    throw new Error('Invalid profile keys');
  }
  if (!Number.isInteger(v.dep) && v.dep !== undefined) throw new Error('Invalid department');
  const dep = v.dep === undefined ? 0 : v.dep as number;
  if (dep < 0 || dep > 2) throw new Error('Invalid department');
  const batch = typeof v.batch === 'string' ? v.batch : '2021/22';
  if (!intakes(dep).includes(batch)) throw new Error('Invalid intake');
  const term = v.term ?? 1;
  if (!Number.isInteger(term) || (term as number) < 1 || (term as number) > 8) throw new Error('Invalid term');
  if (typeof v.name !== 'string' || !v.name.trim() || v.name.trim().length > 65) throw new Error('Invalid name');
  if (typeof v.index !== 'string' || !v.index.trim() || v.index.trim().length > 28) throw new Error('Invalid index');
  const id = typeof v.id === 'string' && v.id ? v.id : 'profile';
  if (id.length > 128) throw new Error('Invalid id');

  const g = objectOnly(v.g ?? {});
  const valid = new Map(DB[dep].map(([semester, code, title, credits, kind]) => [code, { semester, title, credits, kind }]));
  const normalized: Record<string, { a: Grade[]; on?: boolean; med?: Medical; note?: string }> = {};
  for (const [code, raw] of Object.entries(g)) {
    if (!valid.has(code)) throw new Error('Invalid course code');
    const entry = objectOnly(raw);
    if (Object.keys(entry).some((key) => !['a', 'on', 'med', 'note'].includes(key))) throw new Error('Invalid course entry');
    if (entry.on !== undefined && typeof entry.on !== 'boolean') throw new Error('Invalid elective selection');
    const course = valid.get(code)!;
    const list = Array.isArray(entry.a) ? entry.a : [];
    if (list.length > (course.kind === 'N' ? 1 : 3)) throw new Error('Too many attempts');
    const a: Grade[] = [];
    for (const rawGrade of list) {
      const grade = normalizeGrade(rawGrade);
      if (!grade) throw new Error('Invalid grade');
      a.push(grade);
    }
    if (a.length > 1 && course.kind === 'N') throw new Error('Non-GPA course cannot have repeats');
    if (a.length > 1) {
      if (pointsNeedImprovement(a[0])) {
        for (const repeat of a.slice(1)) {
          if (!grades.includes(repeat) || points[repeat] > 2) throw new Error('Invalid repeat grade');
        }
      } else {
        throw new Error('Invalid repeat chain');
      }
    }
    const med = entry.med === undefined || entry.med === '' ? '' : entry.med;
    if (!['', 'Pending', 'Approved', 'Declined'].includes(med as string)) throw new Error('Invalid medical status');
    const note = entry.note === undefined ? '' : entry.note;
    if (typeof note !== 'string' || note.length > 110) throw new Error('Invalid note');
    normalized[code] = { a, ...(entry.on !== undefined ? { on: entry.on } : {}), ...(med ? { med: med as Medical } : {}), ...(note ? { note } : {}) };
  }
  return { id, dep, batch, index: v.index.trim().toUpperCase(), name: v.name.trim(), term: term as number, g: normalized };
}

import { points } from '../domain/catalogue';
function pointsNeedImprovement(grade: Grade): boolean {
  return points[grade] < 2;
}

export function envelope(records: Profile[]): { schema: 'foc-gpa'; version: 2; scope: 'personal'; records: Profile[] } {
  const checked = records.map(validateProfile);
  const identities = new Set<string>();
  for (const record of checked) {
    const key = identity(record);
    if (identities.has(key)) throw new Error('Duplicate student');
    identities.add(key);
  }
  return { schema: 'foc-gpa', version: 2, scope: 'personal', records: checked };
}

export function parseBackup(text: string): Profile[] {
  let data: unknown;
  try { data = JSON.parse(text); } catch { throw new Error('Invalid backup'); }
  if (Array.isArray(data)) {
    if (data.some((item) => item && typeof item === 'object' && ('__proto__' in item || 'constructor' in item || 'prototype' in item))) throw new Error('Invalid backup');
    return envelope(data.map(validateProfile)).records;
  }
  const env = objectOnly(data);
  if (env.schema !== 'foc-gpa' || env.version !== 2 || env.scope !== 'personal') throw new Error('Unsupported backup');
  if (!Array.isArray(env.records)) throw new Error('Invalid backup');
  return envelope(env.records).records;
}
