import { dayKey } from '../domain/activity/habits';
import { parseSavedData, SCHEMA_VERSION, type SavedData } from './storageService';
export const MAX_BACKUP_BYTES=5*1024*1024;
const FORMAT='physics-roadmap-backup';
export function createBackup(data:SavedData,now=new Date()):string {
 return JSON.stringify({format:FORMAT,backupVersion:1,storageVersion:SCHEMA_VERSION,exportedAt:now.toISOString(),data});
}
export function parseBackup(raw:string,now=new Date()):SavedData {
 if(new TextEncoder().encode(raw).length>MAX_BACKUP_BYTES)throw new Error('Backup exceeds the 5 MiB limit');
 const value:unknown=JSON.parse(raw);
 if(!value||typeof value!=='object'||Array.isArray(value))throw new Error('Invalid backup');
 const x=value as Record<string,unknown>;
 if(x.format!==undefined&&(x.format!==FORMAT||x.backupVersion!==1||x.storageVersion!==SCHEMA_VERSION||typeof x.exportedAt!=='string'||!Number.isFinite(Date.parse(x.exportedAt))))throw new Error('Unknown or unsupported Physics Roadmap backup format');
 // Unwrapped snapshots are supported for recovery from older releases.
 const data=parseSavedData(x.format===FORMAT?x.data:x);
 const today=dayKey(now,data.habits.timeZone);
 if(data.habits.goals[0].effectiveFrom>today||data.habits.sessions.some(s=>s.day>today)||Object.values(data.habits.topicDays).some(d=>d>today))throw new Error('Backup contains future study activity or a future tracking start date');
 return data;
}
export function downloadText(text:string,name:string){
 const url=URL.createObjectURL(new Blob([text],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
