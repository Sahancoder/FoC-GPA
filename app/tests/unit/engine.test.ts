import { describe, expect, it } from 'vitest';
import golden from '../fixtures/golden.json';
import { compute, snapshot, sample, changeFirst, updateAttempts, predict } from '../../src/domain/engine';
import { validateProfile } from '../../src/storage/validation';

describe('unchanged original regression measurements', () => {
  for (const fixture of golden) it(`${fixture.dept}: ${fixture.scenario}`, () => {
    expect(snapshot(compute(validateProfile(fixture.input)))).toEqual(fixture.expected);
  });
});
it('builds the exact original IS sample only on explicit request', () => {
  expect(snapshot(compute(sample(0)))).toEqual(golden[0].expected);
});
it('counts repeat credits once and keeps medical flags out of points', () => {
  let p = validateProfile({id:'test',dep:0,batch:'2021/22',index:'001',name:'Test',term:1,g:{}});
  p = changeFirst(p, 'IS1101', 'A'); p = changeFirst(p, 'IS1103', 'E');
  expect(snapshot(compute(p)).running).toBe('2.67');
  p = updateAttempts(p, 'IS1103', {a:['E','C'],on:true,med:'Pending'});
  expect(snapshot(compute(p)).running).toBe('3.33');
  expect(snapshot(compute(p)).gradedCredits).toBe(3);
  expect(() => updateAttempts(p,'IS1103',{a:['E','A'],on:true})).toThrow();
  expect(() => updateAttempts(p,'IS1103',{a:['C','E'],on:true})).toThrow();
});
it('clearing a first attempt clears its repeat chain', () => {
  const p=sample(0); expect(changeFirst(p,'IS1102','').g.IS1102.a).toEqual([]);
});
it('prediction does not mutate the record and respects repeat caps', () => {
  const p=sample(0); const before=JSON.stringify(p); const result=predict(p,3.7,4);
  expect(JSON.stringify(p)).toBe(before); expect(result.maximum).toBeLessThanOrEqual(4);
  expect(result.maximum).toBeGreaterThan(3); expect(result.projected).toBeLessThanOrEqual(result.maximum);
});
