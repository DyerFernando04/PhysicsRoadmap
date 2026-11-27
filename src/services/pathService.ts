import {z} from 'zod';
import data from '../../curriculum/paths/paths.json';
import {courses,topicsOf} from './curriculumService';
export const paths=z.array(z.object({id:z.string(),title:z.string(),description:z.string(),courseIds:z.array(z.string())})).parse(data);
const ids=new Set<string>();
for(const p of paths){if(ids.has(p.id)||p.id==='custom'||p.courseIds.some(id=>!courses.some(c=>c.id===id)))throw new Error(`Invalid path: ${p.id}`);ids.add(p.id);}
export function resolvePath(id:string,customCourses:readonly string[]){
  if(id==='custom')return {id:'custom',title:'Custom Learning Path',description:'Choose your own courses.',courseIds:[...customCourses]};
  return paths.find(p=>p.id===id)??paths[0];
}
export function pathTopicIds(courseIds:readonly string[]){return [...new Set(courses.filter(c=>courseIds.includes(c.id)).flatMap(c=>topicsOf(c).map(t=>t.id)))];}
