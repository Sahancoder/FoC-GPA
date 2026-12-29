import { useMemo, useState } from 'react';
import { DB, departments, intakes, programs, grades } from '../domain/catalogue';
import { compute, snapshot, sample, updateAttempts } from '../domain/engine';
import { Profile } from '../domain/catalogue';
import { readRecords, saveRecords } from '../storage/personal';

const PAGES = ['Overview', 'Semester results', 'Repeats & medical', 'Academic report', 'Rep access'];

export default function App() {
  const storage = useMemo(() => readRecords(), []);
  const initialProfile = storage.records[0] ?? sample(0);
  const [dep, setDep] = useState(initialProfile.dep);
  const [batch, setBatch] = useState(initialProfile.batch);
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [page, setPage] = useState(0);
  const [semester, setSemester] = useState(1);
  const [editing, setEditing] = useState<string | null>(null);
  const [records, setRecords] = useState<Profile[]>(storage.records);

  const switchDepartment = (next: number) => {
    setDep(next);
    const intake = intakes(next)[0];
    setBatch(intake);
    setProfile(sample(next));
  };

  const computed = compute(profile);
  const stats = snapshot(computed);

  const saveProfile = (next: Profile) => {
    setProfile(next);
    const merged = records.some((item) => item.id === next.id)
      ? records.map((item) => item.id === next.id ? next : item)
      : [...records, next];
    setRecords(merged);
    saveRecords(merged);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand"><img src="/logo.webp" alt="" /><span>FoC GPA</span></div>
        <div className="top-actions">
          <select aria-label="Department" value={dep} onChange={(event) => switchDepartment(Number(event.target.value))}>
            {departments.map((name, index) => <option key={name} value={index}>{name}</option>)}
          </select>
          <select aria-label="Intake" value={batch} onChange={(event) => {
            const nextBatch = event.target.value;
            setBatch(nextBatch);
            saveProfile({ ...profile, batch: nextBatch });
          }}>
            {intakes(dep).map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
      </header>
      <div className="layout">
        <aside>
          <nav aria-label="Primary">
            {PAGES.map((name, index) => <button key={name} className={page === index ? 'active' : ''} onClick={() => setPage(index)}>{name}</button>)}
          </nav>
        </aside>
        <main>
          <div className="head">
            <div>
              <small>{programs[dep]} · {batch}</small>
              <h1>{profile.name}</h1>
              <p>{profile.index} · Semester {profile.term}</p>
            </div>
            <button onClick={() => setPage(4)}>Rep access</button>
          </div>

          {page === 0 && (
            <>
              <div className="stats">
                <article><small>Running GPA</small><strong>{stats.running}</strong><small>{stats.gradedCredits} graded credits</small></article>
                <article><small>GPA credits passed</small><strong>{stats.earned} / {stats.target}</strong><small>Degree target</small></article>
                <article><small>Required repeats</small><strong>{stats.required}</strong><small>{stats.optional} optional</small></article>
                <article><small>Missing results</small><strong>{stats.missing}</strong><small>Through semester {profile.term}</small></article>
              </div>
              <div className="grid">
                <section>
                  <h2>Semester GPA</h2>
                  <div className="semester-chart">
                    {stats.semester.map((value, index) => <button key={index} onClick={() => { setSemester(index + 1); setPage(1); }}>
                      <span>{value}</span><i><b style={{ height: `${value === '—' ? 0 : Number(value) * 25}%` }} /></i><small>S{index + 1}</small>
                    </button>)}
                  </div>
                </section>
                <section>
                  <h2>Annual estimate</h2>
                  {stats.annual.map((value, index) => <div className="row" key={index}><span>Year {index + 1}</span><strong>{value}</strong></div>)}
                  <div className="row"><span>Estimated FGPA</span><strong>{stats.fgpa}</strong></div>
                </section>
              </div>
            </>
          )}

          {page === 1 && (
            <section>
              <div className="section-head">
                <h2>Semester results</h2>
                <select value={semester} onChange={(event) => setSemester(Number(event.target.value))}>
                  {[0,...Array.from({length:8},(_,i)=>i+1)].map((term) => <option key={term} value={term}>{term ? `Semester ${term}` : 'All semesters'}</option>)}
                </select>
              </div>
              <div className="table-wrap">
                <table><thead><tr><th>Course</th><th>Credits</th><th>Attempts</th><th>Grade</th></tr></thead>
                  <tbody>{computed.rs.filter((row) => !semester || row.s === semester).map((row) => (
                    <tr key={row.c}>
                      <td><strong>{row.c}</strong><small>{row.n}</small></td><td>{row.cr || '—'}</td><td>{row.a.join(' → ') || '—'}</td>
                      <td><button className={row.grade ? 'grade' : 'grade muted'} onClick={() => setEditing(row.c)}>{row.grade || 'Enter'}</button></td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </section>
          )}

          {page === 2 && (
            <section>
              <h2>Repeats & medical</h2>
              {computed.repeat.length ? computed.repeat.map((row) => (
                <div className="row" key={row.c}><div><strong>{row.c} · {row.n}</strong><small>{row.required ? 'Repeat required' : row.med ? `Medical · ${row.med}` : row.upgrade ? 'Optional improvement' : 'Repeat history'}</small></div><button onClick={() => setEditing(row.c)}>{row.grade || 'Enter'}</button></div>
              )) : <p>No repeat or medical issues recorded.</p>}
            </section>
          )}

          {page === 3 && (
            <section>
              <h2>Academic report</h2>
              <p>Running GPA {stats.running} · {stats.earned} of {stats.target} GPA credits passed · Estimated FGPA {stats.fgpa}.</p>
              <button className="primary" onClick={() => window.print()}>Print / PDF</button>
            </section>
          )}

          {page === 4 && <RepAccess />}
        </main>
      </div>

      {editing && <AttemptEditor code={editing} profile={profile} onClose={() => setEditing(null)} onSave={(code, update) => {
        saveProfile(updateAttempts(profile, code, update));
        setEditing(null);
      }} />}
    </div>
  );
}

function AttemptEditor({code, profile, onClose, onSave}: {code:string; profile:Profile; onClose:()=>void; onSave:(code:string, update:{a:('A+'|'A'|'A-'|'B+'|'B'|'B-'|'C+'|'C'|'C-'|'D+'|'D'|'E')[];on?:boolean;med?:string;note?:string})=>void}) {
  const course = DB[profile.dep].find((row) => row[1] === code)!;
  const existing = profile.g[code] ?? {a:[],on:course[4] !== 'E'};
  const [a, setA] = useState<string[]>(existing.a.map(String));
  const [med, setMed] = useState(existing.med ?? '');
  const [note, setNote] = useState(existing.note ?? '');
  const [selected, setSelected] = useState(existing.on !== false);
  const updateAttempt = (index:number, value:string) => setA((current) => {
    const next=[...current]; next[index]=value;
    return next.slice(0, course[4] === 'N' ? 1 : 3).filter(Boolean);
  });
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <section className="modal" role="dialog" aria-modal="true" aria-labelledby="attempt-title">
      <h2 id="attempt-title">{code} · {course[2]}</h2>
      {course[4] === 'E' && <label><input type="checkbox" checked={selected} onChange={(event)=>setSelected(event.target.checked)} /> Include elective</label>}
      {[0,1,2].slice(0, course[4] === 'N' ? 1 : 3).map((index) => <label key={index}>{index === 0 ? 'First grade' : index === 1 ? 'Repeat grade' : 'Re-repeat grade'}
        <select value={a[index] ?? ''} onChange={(event)=>updateAttempt(index,event.target.value)}><option value="">No result</option>{grades.map((grade)=><option key={grade}>{grade}</option>)}</select>
      </label>)}
      <label>Medical status<select value={med} onChange={(event)=>setMed(event.target.value as ''|'Pending'|'Approved'|'Declined')}>{['','Pending','Approved','Declined'].map((value)=><option key={value} value={value}>{value || 'None'}</option>)}</select></label>
      <label>Attempt note<input maxLength={110} value={note} onChange={(event)=>setNote(event.target.value)} /></label>
      <div className="modal-actions"><button onClick={onClose}>Cancel</button><button className="primary" onClick={() => onSave(code,{a:a as never,on:selected,med,note})}>Save</button></div>
    </section>
  </div>;
}

function RepAccess() {
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const authenticate = async () => {
    try {
      const response = await fetch('/api/rep', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'unlock',password})});
      if (response.ok) {
        setAuthenticated(true);
        setStatus('Rep workspace unlocked.');
      } else {
        setAuthenticated(false);
        setStatus('Unlock failed.');
      }
    } catch { setStatus('Server unavailable.'); }
  };
  const lock = async () => {
    try { await fetch('/api/rep', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'lock'})}); } catch (error) { void error; }
    setAuthenticated(false);
    setPassword('');
    setStatus('Rep workspace locked.');
  };
  return <section className="rep">
    <h2>Rep access</h2>
    {authenticated ? <>
      <p>Rep workspace unlocked. Academic records remain local.</p>
      <button onClick={lock}>Lock workspace</button>
    </> : <>
      <p>Authorized departmental representatives only. Academic records remain local.</p>
      <label>Representative password<input type="password" value={password} onChange={(event)=>setPassword(event.target.value)} /></label>
      <button className="primary" onClick={authenticate}>Unlock</button>
    </>}
    {status && <p role="status">{status}</p>}
  </section>;
}
