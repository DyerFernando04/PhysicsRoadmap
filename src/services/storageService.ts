const KEY = 'physics-roadmap:phase-01:v1';
export type Theme = 'light' | 'dark' | 'system';
export interface SavedData { completed: Record<string,string>; theme: Theme }
export const initialData: SavedData = { completed: {}, theme: 'system' };
export function load(): {data:SavedData; warning:string|null} {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return {data:initialData, warning:null};
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== 'object') throw new Error('Invalid data');
    const x = value as Partial<SavedData>;
    if (!x.completed || typeof x.completed !== 'object' || Array.isArray(x.completed) || !Object.values(x.completed).every(v=>typeof v==='string' && Number.isFinite(Date.parse(v))) || !['light','dark','system'].includes(x.theme??'')) throw new Error('Invalid data');
    return {data:{completed:x.completed,theme:x.theme!},warning:null};
  } catch {return {data:initialData,warning:'Saved data could not be read. Existing storage will not be overwritten during this session.'};}
}
export function save(data:SavedData): boolean {
  try {localStorage.setItem(KEY, JSON.stringify(data)); return true;} catch {return false;}
}
