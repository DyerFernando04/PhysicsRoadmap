import {readFileSync,readdirSync} from 'node:fs';
import {join,relative} from 'node:path';
const fail=(message)=>{throw new Error(message);};
const object=(value,label)=>{if(!value||typeof value!=='object'||Array.isArray(value))fail(`${label}: expected object`);return value;};
const array=(value,label)=>{if(!Array.isArray(value))fail(`${label}: expected array`);return value;};
const str=(value,label)=>{if(typeof value!=='string'||!value.trim())fail(`${label}: expected nonempty string`);return value;};
const id=(value,label)=>{str(value,label);if(!/^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(value))fail(`${label}: invalid identifier`);return value;};
function uniqueStrings(value,label){const ids=array(value,label).map(x=>id(x,label));if(new Set(ids).size!==ids.length)fail(`${label}: duplicate reference`);return ids;}
export function validateCurriculum(manifest,entries,paths){
 object(manifest,'manifest');if(manifest.schemaVersion!==1)fail('Unsupported curriculum schema');str(manifest.version,'version');
 const levels=new Set();for(const l of array(manifest.levels,'levels')){object(l,'level');id(l.id,'level');str(l.title,'level title');if(levels.has(l.id))fail(`Duplicate level ${l.id}`);levels.add(l.id);}
 if(!levels.size)fail('No levels');
 const catalog=new Map(),seen=new Set();let blocks=0,units=0,topics=0;
 const add=(x,label)=>{object(x,label);id(x.id,label);str(x.title,`${label} title`);if(seen.has(x.id))fail(`Duplicate curriculum ID: ${x.id}`);seen.add(x.id);};
 for(const {data:c,level,file} of entries){add(c,'course');if(!levels.has(c.level)||level!==c.level)fail(`Incorrect level for ${c.id} (${file})`);str(c.area,'area');if(!Number.isInteger(c.version)||c.version<1||!['draft','published'].includes(c.status))fail(`Invalid course metadata: ${c.id}`);object(c.prerequisites,'prerequisites');const required=uniqueStrings(c.prerequisites.required,'required prerequisites'),recommended=uniqueStrings(c.prerequisites.recommended,'recommended prerequisites');if([...required,...recommended].includes(c.id)||required.some(r=>recommended.includes(r)))fail(`Invalid prerequisite for ${c.id}`);catalog.set(c.id,{required,recommended});let courseTopics=0;
 for(const b of array(c.blocks,'blocks')){add(b,'block');blocks++;for(const u of array(b.units,'units')){add(u,'unit');units++;for(const t of array(u.topics,'topics')){add(t,'topic');topics++;courseTopics++;}}}if(c.status==='published'&&!courseTopics)fail(`Published course without topics: ${c.id}`);}
 if(!catalog.size)fail('No courses');
 for(const [course,deps] of catalog){for(const dep of [...deps.required,...deps.recommended])if(!catalog.has(dep))fail(`Unknown prerequisite: ${course} -> ${dep}`);}
 const visiting=new Set(),visited=new Set();function visit(course){if(visiting.has(course))fail(`Circular required prerequisite: ${course}`);if(visited.has(course))return;visiting.add(course);for(const dep of catalog.get(course).required)visit(dep);visiting.delete(course);visited.add(course);}for(const c of catalog.keys())visit(c);
 const pathIds=new Set();for(const p of array(paths,'paths')){object(p,'path');id(p.id,'path ID');str(p.title,'path title');str(p.description,'path description');if(pathIds.has(p.id)||p.id==='custom')fail(`Duplicate or reserved path ID: ${p.id}`);pathIds.add(p.id);for(const c of uniqueStrings(p.courseIds,'path courses'))if(!catalog.has(c))fail(`Unknown path course: ${p.id} -> ${c}`);}
 if(!pathIds.has('physics-from-zero'))fail('Missing default learning path');
 return {version:manifest.version,levels:levels.size,courses:catalog.size,blocks,units,topics,paths:pathIds.size};
}
function readJson(file){try{return JSON.parse(readFileSync(file,'utf8'));}catch(e){fail(`${file}: ${e.message}`);}}
function walk(dir){return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(dir,e.name)):e.isFile()&&e.name.endsWith('.json')?[join(dir,e.name)]:[]);}
export function readCurriculum(root){const dir=join(root,'levels');return validateCurriculum(readJson(join(root,'manifest.json')),walk(dir).sort().map(file=>({file,level:relative(dir,file).split(/[\\/]/)[0],data:readJson(file)})),readJson(join(root,'paths','paths.json')));}
