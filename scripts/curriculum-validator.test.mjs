import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validateCurriculum,readCurriculum} from './curriculum-validator.mjs';
import {fileURLToPath} from 'node:url';
function fixture(){const m={schemaVersion:1,version:'1',levels:[{id:'01',title:'Level'}]};const make=id=>({id,title:id,level:'01',area:'physics',version:1,status:'draft',prerequisites:{required:[],recommended:[]},blocks:[{id:id+'-B1',title:'Block',units:[{id:id+'-U1',title:'Unit',topics:[{id:id+'-T1',title:'Topic'}]}]}]});const entries=['A','B'].map(id=>({data:make(id),level:'01',file:id}));const paths=[{id:'physics-from-zero',title:'Default',description:'Path',courseIds:['A','B']}];return {m,entries,paths};}
const check=(f)=>validateCurriculum(f.m,f.entries,f.paths);
test('current sample curriculum validates',()=>assert.ok(readCurriculum(fileURLToPath(new URL('../curriculum/',import.meta.url))).courses>0));
test('rejects duplicate topic IDs',()=>{const f=fixture();f.entries[1].data.blocks[0].units[0].topics[0].id='A-T1';assert.throws(()=>check(f),/Duplicate/);});
test('rejects circular required prerequisites',()=>{const f=fixture();f.entries[0].data.prerequisites.required=['B'];f.entries[1].data.prerequisites.required=['A'];assert.throws(()=>check(f),/Circular/);});
test('rejects missing course references',()=>{const f=fixture();f.paths[0].courseIds.push('C');assert.throws(()=>check(f),/Unknown path/);});
test('rejects courses in incorrect level directories',()=>{const f=fixture();f.entries[1].level='02';assert.throws(()=>check(f),/Incorrect level/);});
