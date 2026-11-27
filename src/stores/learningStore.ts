import { create } from 'zustand';
import { load, save, type SavedData, type Theme } from '../services/storageService';
import { topicIds } from '../services/curriculumService';
interface LearningState extends SavedData { warning:string|null; toggleTopic:(id:string)=>void; setTheme:(theme:Theme)=>void }
const loaded = load();
export const useLearningStore = create<LearningState>((set,get)=>{
  function update(data:SavedData) {
    const warning = loaded.warning ?? (save(data) ? null : 'Changes could not be saved. They will be lost when this page closes.');
    set({...data,warning});
  }
  return {...loaded.data,warning:loaded.warning,
    toggleTopic(id) {if (!topicIds.has(id)) return; const completed={...get().completed}; if(Object.hasOwn(completed,id)) delete completed[id]; else completed[id]=new Date().toISOString(); update({completed,theme:get().theme});},
    setTheme(theme) {update({completed:get().completed,theme});}
  };
});
