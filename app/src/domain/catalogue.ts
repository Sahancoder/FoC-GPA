import data from './curriculum.json';
export type Grade = keyof typeof data.point;
export type Medical = '' | 'Pending' | 'Approved' | 'Declined';
export type Course = [semester:number, code:string, title:string, credits:number, kind:'C'|'E'|'N'];
export type Entry = { a: Grade[]; on?: boolean; med?: Medical; note?: string };
export type Profile = { id:string; dep:number; batch:string; index:string; name:string; term:number; g:Record<string, Entry> };
export const DB = data.DB as Course[][];
export const points = data.point;
export const grades = Object.keys(points) as Grade[];
export const requirements = data.requirements;
export const weights = data.wt;
export const programs = data.programs;
export const departments = ['Computing & Information Systems', 'Software Engineering', 'Data Science'];
export const semesters = [1,2,3,4,5,6,7,8];
export const intakes = (dep:number) => ['2020/21','2021/22','2022/23','2023/24','2024/25'].slice(dep===2?2:0);
export const milestones = [['IS4110','IS5109','IS6101','IS8101'],['SE4107','SE5104','SE6101','SE7101','SE8101'],['DS2105','DS4105','DS6104','DS8101']];
export const fmt = (n:number|null) => n==null?'—':(Math.round((n+1e-9)*100)/100).toFixed(2);
export function normalizeGrade(value:unknown): Grade | '' {
  const s=String(value??'').trim().toUpperCase().replace(/[−–]/g,'-');
  if(!s) return '';
  if(!Object.hasOwn(points,s)) throw new Error(`Unrecognized grade: ${s.slice(0,30)}`);
  return s as Grade;
}
