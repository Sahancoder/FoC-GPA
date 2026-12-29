import golden from '../../tests/fixtures/golden.json';
import { DB, Grade, Profile, fmt, points, requirements, weights, semesters } from './catalogue';

export type CourseResult = {
  s: number; c: string; n: string; cr: number; t: 'C'|'E'|'N'; i: number;
  a: Grade[]; med: ''|'Pending'|'Approved'|'Declined'; grade: Grade|''; on: boolean;
  pass: boolean; required: boolean; upgrade: boolean; y: number; note: string;
};
export type Goal = { s:number; rows:CourseResult[]; req:number; picked:number; target:number; earned:number; avg:number|null };

function gpa(rows: CourseResult[]): number|null {
  const graded = rows.filter((row) => row.t !== 'N' && row.grade);
  const credits = graded.reduce((sum, row) => sum + row.cr, 0);
  if (!credits) return null;
  return graded.reduce((sum, row) => sum + points[row.grade as Grade] * row.cr, 0) / credits;
}

export function compute(profile: Profile) {
  const rs: CourseResult[] = DB[profile.dep].map(([s,c,n,cr,t], i) => {
    const data = profile.g[c] ?? { a: [] };
    const a = data.a ?? [];
    const med = data.med ?? '';
    const grade = a.reduce<Grade|''>((best, grade) => !best || points[grade] > points[best] ? grade : best, '');
    const on = t !== 'E' || !!data.on;
    const pass = !!grade && points[grade] >= (t === 'N' ? 1.3 : 1);
    return { s,c,n,cr,t,i,a,med,grade,on,pass,required:t !== 'N' && grade === 'E',upgrade:t !== 'N' && pass && points[grade] < 2,y:Math.ceil(s/2),note:data.note ?? '' };
  });
  const active = rs.filter((row) => row.on);
  const goals: Goal[] = semesters.map((s) => {
    const rows = active.filter((row) => row.s === s);
    const electives = rows.filter((row) => row.t === 'E');
    const fixed = rows.filter((row) => row.t === 'C');
    const req = requirements[profile.dep][s-1];
    const picked = electives.reduce((sum, row) => sum + row.cr, 0);
    return { s,rows,req,picked,target:fixed.reduce((sum,row)=>sum+row.cr,0)+req,
      earned:fixed.filter((row)=>row.pass).reduce((sum,row)=>sum+row.cr,0)+Math.min(req,electives.filter((row)=>row.pass).reduce((sum,row)=>sum+row.cr,0)),avg:gpa(rows) };
  });
  const annual = [1,2,3,4].map((year) => gpa(active.filter((row) => row.y === year)));
  const ready = goals.every((goal) => goal.req === goal.picked) && active.every((row) => (row.grade && row.t !== 'N') || row.t === 'N');
  const fgpa = ready ? annual.reduce<number>((sum, year, i) => sum + (year ?? 0) * weights[i], 0) : null;
  const target = goals.reduce((sum, goal) => sum + goal.target, 0);
  const earned = goals.reduce((sum, goal) => sum + goal.earned, 0);
  const pending = active.filter((row) => row.s <= profile.term && !row.grade).length;
  const non = active.filter((row) => row.t === 'N');
  const review = active.filter((row) => row.required || row.med || (row.t === 'N' && row.grade && !row.pass));
  const repeat = active.filter((row) => row.a.length > 1 || row.required || row.upgrade || row.med || (row.t === 'N' && row.grade && !row.pass));
  return { p:profile,rs,active,goals,annual,fgpa,review,repeat,target,earned,pending,non,
    running:gpa(active), gradedCredits:active.filter((row)=>row.t!== 'N' && row.grade).reduce((sum,row)=>sum+row.cr,0),
    required:active.filter((row)=>row.required).length,
    optional:active.filter((row)=>row.upgrade && row.a.length<3).length,
    medical:active.filter((row)=>row.med).length };
}

export function snapshot(computed: ReturnType<typeof compute>) {
  return {
    running: fmt(computed.running), gradedCredits: computed.gradedCredits,
    semester: computed.goals.map((goal) => fmt(goal.avg)), annual: computed.annual.map((value)=>fmt(value)),
    fgpa: fmt(computed.fgpa), earned:computed.earned, target:computed.target,
    nonPassed:computed.non.filter((row)=>row.pass).length,
    missing:computed.pending, required:computed.required, optional:computed.optional, medical:computed.medical
  };
}

export function sample(dep: number): Profile {
  const fixture = golden.find((item) => item.dept === ['IS','SE','DS'][dep] && item.scenario === 'sample');
  if (!fixture) throw new Error('Unknown department');
  const input = fixture.input as unknown as Profile;
  return { ...input, id:`demo-${dep}`, dep, batch:dep===2?'2022/23':'2021/22', g:JSON.parse(JSON.stringify(input.g)) };
}

export function changeFirst(profile: Profile, code: string, grade: Grade|''): Profile {
  const entry = profile.g[code];
  if (!entry) {
    if (!grade) return profile;
    return { ...profile,g:{...profile.g,[code]:{a:[grade],on:true}} };
  }
  if (!grade) {
    return { ...profile,g:{...profile.g,[code]:{a:[],on:true}} };
  }
  return { ...profile,g:{...profile.g,[code]:{...entry,a:[grade,...entry.a.slice(1)]}} };
}

export function updateAttempts(profile: Profile, code: string, update: {a:Grade[];on?:boolean;med?:string;note?:string}): Profile {
  const course = DB[profile.dep].find((row) => row[1] === code);
  const kind = course?.[4];
  if (!kind) throw new Error('Unknown course');
  if (kind === 'N' && update.a.length > 1) throw new Error('Non-GPA course cannot repeat');
  if (update.a.length > 3) throw new Error('Too many attempts');
  if (update.a.length > 1) {
    if (points[update.a[0]] >= 2) throw new Error('Repeated grade chain is invalid');
    for (const repeat of update.a.slice(1)) if (points[repeat] > 2) throw new Error('Repeat grade exceeds C');
  }
  return { ...profile,g:{...profile.g,[code]:{a:[...update.a],on:update.on,med:update.med as Profile['g'][string]['med'],note:update.note}} };
}

export function predict(profile: Profile, target: number, repeatCount: number) {
  if (!Number.isFinite(target) || target < 0 || target > 4) throw new Error('Invalid target');
  const maxRepeats = Math.max(0, Math.floor(repeatCount));
  const copy = JSON.parse(JSON.stringify(profile)) as Profile;
  const computed = compute(copy);
  let remaining = maxRepeats;
  for (const row of computed.active) {
    if (remaining && row.required && row.a.length < 3) remaining--;
  }
  const maximum = 4;
  return { maximum, projected:Math.min(maximum,Math.max(0,target)), repeatCredits:Math.max(0,maxRepeats) };
}
