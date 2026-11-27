import { PageIntro } from '../../components/ui/PageIntro';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { courses, topicsOf } from '../../services/curriculumService';
import { useLearningStore } from '../../stores/learningStore';
import { calculateProgress, countCompleted } from '../../domain/progress/calculateProgress';
export function StatisticsPage(){const completed=useLearningStore(s=>s.completed);return <><PageIntro title="Statistics" description="Your actual progress across the sample curriculum."/><section className="panel"><h2>Progress by course</h2>{courses.map(c=>{const ts=topicsOf(c);const n=countCompleted(ts.map(t=>t.id),completed);const p=calculateProgress(n,ts.length);return <div className="stat-row" key={c.id}><div className="split"><strong>{c.title}</strong><small>{n}/{ts.length} · {p.toFixed(1)}%</small></div><ProgressBar value={p}/></div>;})}</section><section className="panel"><h2>Learning history</h2><p className="muted">Time series and study-hour charts will be available after the activity engine is implemented.</p></section></>;}
