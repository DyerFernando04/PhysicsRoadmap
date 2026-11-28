import {describe,it,expect} from 'vitest';
import {createHabits} from '../src/domain/activity/habits';
import {createBackup,parseBackup} from '../src/services/backupService';
import {KEY,RECOVERY_KEY,parseSavedData,serialize,writeSnapshot,freshData} from '../src/services/storageService';
const now=new Date('2026-11-27T20:00:00Z');
function fixture(){const h=createHabits(now,'America/Lima');h.topicDays.a='2026-11-27';h.sessions.push({id:'session',day:'2026-11-27',minutes:45,type:'review',courseId:'A',createdAt:now.toISOString()});return {...freshData(),completed:{a:now.toISOString(),b:now.toISOString()},prior:{b:true},resumeTopicId:'c',activePath:'custom',customCourses:['A'],theme:'dark' as const,habits:h};}
function memory(){const map=new Map<string,string>();return {getItem:(key:string)=>map.get(key)??null,setItem:(key:string,value:string)=>{map.set(key,value);},removeItem:(key:string)=>{map.delete(key);},clear:()=>map.clear(),key:(index:number)=>[...map.keys()][index]??null,get length(){return map.size;}} satisfies Storage;}
describe('backup and safe storage',()=>{
 it('round-trips learning data, settings, paths and habit history',()=>{const d=fixture();expect(parseBackup(createBackup(d,now),now)).toEqual(d);});
 it('accepts a raw versioned local snapshot',()=>{const d=fixture();expect(parseBackup(serialize(d),now)).toEqual(d);});
 it('migrates a raw legacy snapshot',()=>{const d=parseSavedData({completed:{a:now.toISOString()},theme:'dark'});expect(d.completed.a).toBe(now.toISOString());expect(d.habits.sessions).toEqual([]);});
 it('rejects malformed JSON and unknown backup versions',()=>{expect(()=>parseBackup('{',now)).toThrow();const b=JSON.parse(createBackup(fixture(),now));b.backupVersion=2;expect(()=>parseBackup(JSON.stringify(b),now)).toThrow();});
 it('rejects unsupported storage versions',()=>expect(()=>parseSavedData({...fixture(),schemaVersion:99})).toThrow());
 it('rejects inconsistent topic activity',()=>{const d=fixture();d.habits.topicDays.b='2026-11-27';expect(()=>parseBackup(createBackup(d,now),now)).toThrow();});
 it('rejects future sessions',()=>{const d=fixture();d.habits.sessions[0].day='2026-11-28';expect(()=>parseBackup(createBackup(d,now),now)).toThrow();});
 it('rejects unsafe record keys',()=>expect(()=>parseSavedData(JSON.parse('{"completed":{"__proto__":"2026-11-27"},"theme":"dark"}'))).toThrow());
 it('saves the previous snapshot before replacing data',()=>{const s=memory();s.setItem(KEY,'old');const r=writeSnapshot(s,fixture(),'old',true);expect(r.ok).toBe(true);expect(s.getItem(RECOVERY_KEY)).toBe('old');expect(parseSavedData(JSON.parse(s.getItem(KEY)!))).toEqual(fixture());});
 it('refuses to overwrite another tab’s changes',()=>{const s=memory();s.setItem(KEY,'new');expect(writeSnapshot(s,fixture(),'old').ok).toBe(false);expect(s.getItem(KEY)).toBe('new');});
 it('preserves current data when a recovery copy cannot be stored',()=>{const s=memory();s.setItem(KEY,'old');const fail={...s,setItem:()=>{throw new Error('quota');}};expect(writeSnapshot(fail,fixture(),'old',true).ok).toBe(false);expect(s.getItem(KEY)).toBe('old');});
 it('preserves the primary snapshot if replacement fails',()=>{const s=memory();s.setItem(KEY,'old');const fail={...s,setItem:(k:string,v:string)=>{if(k===KEY)throw new Error('quota');s.setItem(k,v);}};expect(writeSnapshot(fail,fixture(),'old',true).ok).toBe(false);expect(s.getItem(KEY)).toBe('old');expect(s.getItem(RECOVERY_KEY)).toBe('old');});
});
