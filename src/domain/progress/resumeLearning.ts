export interface ResumeCourse {
  id: string;
  title: string;
  blocks: readonly { title: string; units: readonly { title: string; topics: readonly { id: string; title: string }[] }[] }[];
}

export function resolveResumeTarget(
  courses: readonly ResumeCourse[],
  completed: Readonly<Record<string, string>>,
  prior: Readonly<Record<string, boolean>>,
  anchorId: string | null,
  pathCourseIds: readonly string[],
) {
  const entries = courses.flatMap(c => c.blocks.flatMap(b => b.units.flatMap(u => u.topics.map(t => ({ topicId: t.id, topicTitle: t.title, courseId: c.id, courseTitle: c.title, blockTitle: b.title, unitTitle: u.title })))));
  const pending = (id: string) => !Object.hasOwn(completed, id);
  const latest = entries.filter(t => !pending(t.topicId) && !prior[t.topicId]).sort((a, b) => Date.parse(completed[b.topicId]) - Date.parse(completed[a.topicId]))[0];
  const anchor = entries.find(t => t.topicId === anchorId) ?? latest;
  if (anchor) {
    const group = entries.filter(t => t.courseId === anchor.courseId);
    const index = group.findIndex(t => t.topicId === anchor.topicId);
    const next = group.slice(index).find(t => pending(t.topicId)) ?? group.slice(0, index).find(t => pending(t.topicId));
    if (next) return { ...next, reason: 'resume' as const };
  }
  for (const id of pathCourseIds) {
    const next = entries.find(t => t.courseId === id && pending(t.topicId));
    if (next) return { ...next, reason: 'path' as const };
  }
  return null;
}
