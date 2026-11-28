import { createHabits, type Habits } from '../domain/activity/habits';
import { parseHabits } from '../domain/activity/habitValidation';
const KEY = 'physics-roadmap:phase-01:v1';
export type Theme = 'light' | 'dark' | 'system';
export interface SavedData {
  completed: Record<string,string>; theme: Theme;
  prior: Record<string,boolean>; activePath: string; customCourses: string[];
  lastStudied: Record<string,string>;
  resumeTopicId: string | null;
  habits: Habits;
}
export const initialData: SavedData = {completed:{},theme:'system',prior:{},activePath:'physics-from-zero',customCourses:[],lastStudied:{},resumeTopicId:null,habits:createHabits()};
function dateRecord(x:unknown): x is Record<string,string> {
  return !!x && typeof x==='object' && !Array.isArray(x) && Object.values(x).every(v=>typeof v==='string' && Number.isFinite(Date.parse(v)));
}
export function parseSavedData(value:unknown): SavedData {
  if (!value || typeof value!=='object') throw new Error('Invalid data');
  const x=value as Partial<SavedData>;
  if(!dateRecord(x.completed)||!['light','dark','system'].includes(x.theme??'')) throw new Error('Invalid data');
  const prior=x.prior??{};
  if(typeof prior!=='object'||Array.isArray(prior)||!Object.values(prior).every(v=>typeof v==='boolean')) throw new Error('Invalid prior knowledge');
  const customCourses=x.customCourses??[];
  if(!Array.isArray(customCourses)||!customCourses.every(v=>typeof v==='string')) throw new Error('Invalid custom path');
  const lastStudied=x.lastStudied??{};
  if(!dateRecord(lastStudied)||typeof (x.activePath??'')!=='string') throw new Error('Invalid activity');
  const resumeTopicId=x.resumeTopicId??null;
  if(resumeTopicId!==null&&typeof resumeTopicId!=='string') throw new Error('Invalid study point');
  return {completed:x.completed,theme:x.theme!,prior,activePath:x.activePath??initialData.activePath,customCourses:[...new Set(customCourses)],lastStudied,resumeTopicId,habits:parseHabits(x.habits)};
}
export function load(): {data:SavedData;warning:string|null} {
  try {const raw=localStorage.getItem(KEY);return {data:raw?parseSavedData(JSON.parse(raw)):initialData,warning:null};}
  catch {return {data:initialData,warning:'Saved data could not be read. Existing storage will not be overwritten during this session.'};}
}
export function save(data:SavedData): boolean {
  try {localStorage.setItem(KEY,JSON.stringify(data));return true;} catch {return false;}
}
