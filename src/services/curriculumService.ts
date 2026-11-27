import { z } from 'zod';
import manifest from '../../curriculum/manifest.json';
const topicSchema = z.object({ id: z.string(), title: z.string() });
const unitSchema = z.object({ id: z.string(), title: z.string(), topics: z.array(topicSchema) });
const blockSchema = z.object({ id: z.string(), title: z.string(), units: z.array(unitSchema) });
const courseSchema = z.object({id:z.string(),title:z.string(),level:z.string(),area:z.string(),version:z.number().int(),status:z.enum(['draft','published']),prerequisites:z.object({required:z.array(z.string()),recommended:z.array(z.string())}),blocks:z.array(blockSchema)});
export type Course = z.infer<typeof courseSchema>;
export type Topic = z.infer<typeof topicSchema>;
export const levels = manifest.levels;
const modules = import.meta.glob('../../curriculum/levels/**/*.json', { eager: true, import: 'default' });
export const courses = Object.values(modules).map(value=>courseSchema.parse(value)).sort((a,b)=>a.level.localeCompare(b.level)||a.id.localeCompare(b.id));
export const topicsOf = (course: Course) => course.blocks.flatMap(b=>b.units.flatMap(u=>u.topics));
export const allTopics = courses.flatMap(c=>topicsOf(c).map(t=>({...t,courseId:c.id})));
const ids = new Set<string>();
for (const c of courses) {
  if (!levels.some(l=>l.id===c.level)) throw new Error(`Unknown level: ${c.level}`);
  for (const id of [c.id,...c.blocks.flatMap(b=>[b.id,...b.units.flatMap(u=>[u.id,...u.topics.map(t=>t.id)])])]) {
    if(ids.has(id)) throw new Error(`Duplicate curriculum ID: ${id}`);
    ids.add(id);
  }
  for (const id of [...c.prerequisites.required,...c.prerequisites.recommended]) if (!courses.some(x=>x.id===id)) throw new Error(`Unknown prerequisite: ${id}`);
}
export const topicIds = new Set(allTopics.map(t=>t.id));
// Required prerequisites must form a directed acyclic graph.
const visiting=new Set<string>(),visited=new Set<string>();
function visit(id:string){
  if(visiting.has(id))throw new Error(`Circular prerequisite: ${id}`);
  if(visited.has(id))return;
  visiting.add(id);
  for(const dependency of courses.find(c=>c.id===id)!.prerequisites.required)visit(dependency);
  visiting.delete(id);visited.add(id);
}
for(const c of courses)visit(c.id);
