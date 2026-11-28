import { ArrowRight, Bookmark, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLearningStore } from '../../../stores/learningStore';
import { courses, topicsOf } from '../../../services/curriculumService';
import { resolvePath } from '../../../services/pathService';
import { resolveResumeTarget } from '../../../domain/progress/resumeLearning';
import { calculateProgress, countCompleted } from '../../../domain/progress/calculateProgress';
import { ProgressBar } from '../../../components/ui/ProgressBar';

export function ResumeLearningCard() {
  const completed = useLearningStore(s => s.completed);
  const prior = useLearningStore(s => s.prior);
  const anchor = useLearningStore(s => s.resumeTopicId);
  const activePath = useLearningStore(s => s.activePath);
  const customCourses = useLearningStore(s => s.customCourses);
  const path = resolvePath(activePath, customCourses);
  const target = resolveResumeTarget(courses, completed, prior, anchor, path.courseIds);
  if (!target) return <section className="panel resume-card"><div className="section-title"><BookOpen size={20}/><h2>Continue learning</h2></div><p className="muted">No pending topics in your current study point or active path. Explore the curriculum or choose another path.</p><Link className="text-link" to="/curriculum">Explore curriculum <ArrowRight size={16}/></Link></section>;
  const ids = topicsOf(courses.find(c => c.id === target.courseId)!).map(t => t.id);
  const done = countCompleted(ids, completed);
  return <section className="panel resume-card" aria-label="Resume learning">
    <div className="resume-heading"><div className="icon-tile"><Bookmark size={22}/></div><div><h2>{target.reason === 'resume' ? 'Resume learning' : 'Next in your learning path'}</h2><small>{target.reason === 'resume' ? 'Pick up where you left off.' : path.title}</small></div></div>
    <div className="resume-content"><div className="resume-details"><small className="eyebrow">{target.courseId} · {target.courseTitle}</small><h3>{target.topicTitle}</h3><small>{target.blockTitle} / {target.unitTitle}</small><ProgressBar value={calculateProgress(done, ids.length)}/><small>{done} / {ids.length} topics in this course</small></div><Link className="resume-cta" to={`/curriculum/course/${target.courseId}?topic=${encodeURIComponent(target.topicId)}`}>{target.reason === 'resume' ? 'Resume learning' : 'Start next topic'} <ArrowRight size={17}/></Link></div>
  </section>;
}
