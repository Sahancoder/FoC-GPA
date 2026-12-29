import { it, expect } from 'vitest';
import { validateProfile, parseBackup, envelope, identity } from '../../src/storage/validation';
import { saveRecords, readRecords } from '../../src/storage/personal';
const valid={id:'test',dep:0,batch:'2021/22',index:'001',name:'A name',term:1,g:{IS1101:{a:['A−'],on:true,note:'<script>text</script>'}}};
it('normalizes recognized grades, retains leading zeroes and round trips all fields',()=>{
 const p=validateProfile(valid); expect(p.g.IS1101.a).toEqual(['A-']); expect(p.index).toBe('001');
 expect(parseBackup(JSON.stringify(envelope([p])))).toEqual([p]);
});
it('rejects wrong intakes, codes, over-cap attempts, object keys and oversized notes',()=>{
 for(const v of [{...valid,dep:2},{...valid,term:9},{...valid,g:{EVIL:{a:['A']}}},{...valid,g:{IS1101:{a:['E','A']}}},{...valid,g:{IS1110:{a:['E','C']}}},{...valid,name:'x'.repeat(200)}]) expect(()=>validateProfile(v)).toThrow();
 expect(()=>parseBackup('[{"__proto__":{}}]')).toThrow();
 expect(()=>parseBackup(JSON.stringify({schema:'foc-gpa',version:99,scope:'personal',records:[valid]}))).toThrow();
});
it('rejects duplicate compound identities and prevents roster imports in public mode',()=>{
 expect(identity(validateProfile(valid))).toContain('001');
 expect(()=>parseBackup(JSON.stringify([valid,{...valid,id:'second'}]))).toThrow();
 expect(()=>parseBackup(JSON.stringify({schema:'foc-gpa',version:2,scope:'roster',records:[valid]}))).toThrow();
});
it('persists verified legacy arrays and preserves corrupt originals',()=>{
 localStorage.clear(); const p=validateProfile(valid); saveRecords([p]); expect(readRecords().records).toEqual([p]);
 localStorage.setItem('foc-overview-v1','broken'); expect(readRecords().raw).toBe('broken'); expect(readRecords().error).toBeTruthy();
 expect(localStorage.getItem('foc-overview-v1')).toBe('broken');
});
it('quarantines unclaimed multi-student legacy records',()=>{
 localStorage.clear(); localStorage.setItem('foc-overview-v1',JSON.stringify([valid,{...valid,id:'2',index:'002'}]));
 expect(readRecords().records).toEqual([]); expect(readRecords().quarantined).toBe(true);
});
