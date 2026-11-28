import { createHabits, type Habits } from '../domain/activity/habits';
import { parseHabits } from '../domain/activity/habitValidation';
export const KEY = 'physics-roadmap:phase-01:v1';
export const RECOVERY_KEY = 'physics-roadmap:recovery:v1';
export const SCHEMA_VERSION = 1;
export type Theme = 'light' | 'dark' | 'system';
export interface SavedData {
  completed: Record<string,string>; theme: Theme;
  prior: Record<string,boolean>; activePath: string; customCourses: string[];
  lastStudied: Record<string,string>; resumeTopicId: string | null; habits: Habits; onboardingDone: boolean;
}
export function freshData(): SavedData {return {completed:{},theme:'system',prior:{},activePath:'physics-from-zero',customCourses:[],lastStudied:{},resumeTopicId:null,habits:createHabits(),onboardingDone:false};}
export const initialData = freshData();
const safeKey=(key:string)=>key.length>0&&!Object.hasOwn(Object.prototype,key)&&key!=='prototype';
function record(x:unknown): x is Record<string,unknown> {return !!x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).every(safeKey);}
function dateRecord(x:unknown): x is Record<string,string> {return record(x)&&Object.values(x).every(v=>typeof v==='string'&&Number.isFinite(Date.parse(v)));}
export function parseSavedData(value:unknown): SavedData {
  if(!record(value))throw new Error('Invalid data');
  if(value.schemaVersion!==undefined&&value.schemaVersion!==SCHEMA_VERSION)throw new Error('Unsupported storage version');
  const x=value as Partial<SavedData>;
  if(!dateRecord(x.completed)||!['light','dark','system'].includes(x.theme??''))throw new Error('Invalid data');
  const prior=x.prior??{};
  if(!record(prior)||!Object.values(prior).every(v=>typeof v==='boolean'))throw new Error('Invalid prior knowledge');
  const customCourses=x.customCourses??[];
  if(!Array.isArray(customCourses)||!customCourses.every(v=>typeof v==='string'&&safeKey(v)))throw new Error('Invalid custom path');
  const lastStudied=x.lastStudied??{};
  if(!dateRecord(lastStudied)||typeof (x.activePath??'')!=='string')throw new Error('Invalid activity');
  const resumeTopicId=x.resumeTopicId??null;
  if(resumeTopicId!==null&&(typeof resumeTopicId!=='string'||!safeKey(resumeTopicId)))throw new Error('Invalid study point');
  if(x.onboardingDone!==undefined&&typeof x.onboardingDone!=='boolean')throw new Error('Invalid onboarding status');
  const habits=parseHabits(x.habits);
  if(!record(habits.topicDays)||Object.keys(habits.topicDays).some(id=>!Object.hasOwn(x.completed!,id)||prior[id]===true))throw new Error('Topic activity must refer to a completed, non-prior topic');
  return {completed:x.completed,theme:x.theme!,prior,activePath:x.activePath??initialData.activePath,customCourses:[...new Set(customCourses)],lastStudied,resumeTopicId,habits,onboardingDone:x.onboardingDone??true};
}
export function serialize(data:SavedData):string {return JSON.stringify({...data,schemaVersion:SCHEMA_VERSION});}
export function load(): {data:SavedData;warning:string|null;raw:string|null;blocked:boolean} {
  let raw:string|null=null;
  try {raw=localStorage.getItem(KEY);return {data:raw!==null?parseSavedData(JSON.parse(raw)):freshData(),warning:null,raw,blocked:false};}
  catch {return {data:freshData(),warning:'Saved data could not be read. Automatic saving is blocked. Visit Settings to recover or restore your data.',raw,blocked:true};}
}
export type StorageResult={ok:true;raw:string}|{ok:false;message:string};
// Compare the last observed snapshot to avoid silently overwriting another tab's changes.
export function writeSnapshot(storage:Storage,data:SavedData,expectedRaw:string|null,recover=false):StorageResult {
 try {
  const current=storage.getItem(KEY);
  if(current!==expectedRaw)return {ok:false,message:'Storage changed in another tab. Reload before saving or restoring.'};
  const raw=serialize(data);
  if(recover&&current!==null)storage.setItem(RECOVERY_KEY,current);
  storage.setItem(KEY,raw);
  return {ok:true,raw};
 }catch{return {ok:false,message:'Storage write failed. Previous saved data was not replaced.'};}
}
