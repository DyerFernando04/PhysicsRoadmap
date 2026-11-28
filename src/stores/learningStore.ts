import { create } from 'zustand';
import { load, save, type SavedData, type Theme } from '../services/storageService';
import { allTopics, courses, topicIds } from '../services/curriculumService';
interface LearningState extends SavedData {
  warning:string|null; toggleTopic:(id:string,prior?:boolean)=>void;
  setResumeTopic:(id:string)=>void;
  setTheme:(theme:Theme)=>void; setActivePath:(id:string)=>void;
  toggleCustomCourse:(id:string)=>void;
}
const loaded=load();
export const useLearningStore=create<LearningState>((set,get)=>{
  function update(patch:Partial<SavedData>) {
    const {completed,theme,prior,activePath,customCourses,lastStudied,resumeTopicId}=get();
    const data:SavedData={completed,theme,prior,activePath,customCourses,lastStudied,resumeTopicId,...patch};
    const warning=loaded.warning??(save(data)?null:'Changes could not be saved. They will be lost when this page closes.');
    set({...data,warning});
  }
  return {...loaded.data,warning:loaded.warning,
    toggleTopic(id,asPrior=false) {
      if(!topicIds.has(id))return;
      let resumeTopicId=get().resumeTopicId;
      const completed={...get().completed},prior={...get().prior},lastStudied={...get().lastStudied};
      if(Object.hasOwn(completed,id)){delete completed[id];delete prior[id];}
      else {const now=new Date().toISOString();completed[id]=now;if(asPrior)prior[id]=true;else {delete prior[id];const courseId=allTopics.find(t=>t.id===id)!.courseId;lastStudied[courseId]=now;resumeTopicId=id;}}
      update({completed,prior,lastStudied,resumeTopicId});
    },
    setResumeTopic(id){if(topicIds.has(id)&&!Object.hasOwn(get().completed,id))update({resumeTopicId:id});},
    setTheme(theme){update({theme});},
    setActivePath(activePath){update({activePath});},
    toggleCustomCourse(id){if(!courses.some(c=>c.id===id))return;const old=get().customCourses;update({customCourses:old.includes(id)?old.filter(c=>c!==id):[...old,id]});}
  };
});
