import {readdirSync,readFileSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {performance} from 'node:perf_hooks';
import {readCurriculum} from './curriculum-validator.mjs';
const root=fileURLToPath(new URL('../curriculum/',import.meta.url));
const read=p=>JSON.parse(readFileSync(p,'utf8'));
const walk=d=>readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(d,e.name)):e.name.endsWith('.json')?[join(d,e.name)]:[]);
const start=performance.now();const report=readCurriculum(root);const validatedMs=performance.now()-start;
const courses=walk(join(root,'levels')).sort().map(read),paths=read(join(root,'paths','paths.json'));
const groups=new Map(),empty=[],byId=new Map(courses.map(c=>[c.id,c]));
const add=(t,c,b,u)=>{const key=t.title.normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();const list=groups.get(key)??[];list.push({id:t.id,course:c.id,unit:u.title,block:b.title,title:t.title});groups.set(key,list);};
for(const c of courses){if(!c.blocks.length)empty.push(c.id);for(const b of c.blocks){if(!b.units.length)empty.push(b.id);for(const u of b.units){if(!u.topics.length)empty.push(u.id);for(const t of u.topics)add(t,c,b,u);}}}
const repeated=[...groups.values()].filter(g=>g.length>1),sameCourse=repeated.filter(g=>new Set(g.map(t=>t.course)).size<g.length);
const findings=[];let invalid=empty.length>0||sameCourse.length>0;
for(const p of paths){const pos=new Map(p.courseIds.map((id,i)=>[id,i]));for(const id of p.courseIds){for(const dep of byId.get(id).prerequisites.required){if(!pos.has(dep)){const assumed=p.id==='undergraduate-review'&&byId.get(dep).level==='00';findings.push({path:p.id,course:id,dependency:dep,kind:assumed?'assumed Level 00':'missing'});if(!assumed)invalid=true;}else if(pos.get(dep)>pos.get(id)){findings.push({path:p.id,course:id,dependency:dep,kind:'out of order'});invalid=true;}}}}
const result={report,empty,sameCourse,repeatedTitleGroups:repeated.length,repeatedTitles:repeated,pathFindings:findings,validationMs:Math.round(validatedMs*100)/100};
if(process.argv.includes('--full'))console.log(JSON.stringify(result,null,2));else {console.table({...report,emptyNodes:empty.length,repeatedTitleGroups:repeated.length,withinCourseRepeats:sameCourse.length,pathFindings:findings.length,validationMs:result.validationMs});console.log('For full title and prerequisite findings: npm run curriculum:audit -- --full');if(invalid)console.error(JSON.stringify(result,null,2));}
if(invalid)process.exitCode=1;
