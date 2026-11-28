import { Link } from 'react-router-dom';
import { Route } from 'lucide-react';
import { PageIntro } from '../../components/ui/PageIntro';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { paths, resolvePath, pathTopicIds } from '../../services/pathService';
import { courses } from '../../services/curriculumService';
import { useLearningStore } from '../../stores/learningStore';
import { calculateProgress, countCompleted } from '../../domain/progress/calculateProgress';
export function PathsPage(){
  const {activePath,customCourses,completed,setActivePath,toggleCustomCourse}=useLearningStore();
  const active=resolvePath(activePath,customCourses);
  return <><PageIntro title="Learning Paths" description="Choose a direction. Progress is shared across every path. Routes expand as more courses are added."/>
    <div className="course-grid">{[...paths,resolvePath('custom',customCourses)].map(p=>{
      const ids=pathTopicIds(p.courseIds),n=countCompleted(ids,completed),selected=active.id===p.id;
      return <section className="panel" key={p.id}><div className="icon-tile"><Route size={24}/></div><h2>{p.title}</h2><p className="muted">{p.description}</p><ProgressBar value={calculateProgress(n,ids.length)}/><p className="muted">{n}/{ids.length} topics · {p.courseIds.length} courses</p><button className="path-button" disabled={selected} onClick={()=>setActivePath(p.id)}>{selected?'Active path':'Select path'}</button></section>;
    })}</div>
    <section className="panel"><h2>Active path · {active.title}</h2>{active.courseIds.flatMap(id=>courses.filter(c=>c.id===id)).map(c=><Link className="result-row" key={c.id} to={`/curriculum/course/${c.id}`}><strong>{c.title}</strong></Link>)}{!active.courseIds.length&&<p className="muted">Choose courses below to start.</p>}</section>
    <section className="panel"><h2>Customize your path</h2>{courses.map(c=><label className="topic-row" key={c.id}><input type="checkbox" checked={customCourses.includes(c.id)} onChange={()=>toggleCustomCourse(c.id)}/><span>{c.title}</span></label>)}</section>
  </>;
}
