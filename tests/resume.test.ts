import {describe,it,expect} from 'vitest';
import {resolveResumeTarget,type ResumeCourse} from '../src/domain/progress/resumeLearning';
const course=(id:string, topics:string[]):ResumeCourse=>({id,title:id,blocks:[{title:'Block',units:[{title:'Unit',topics:topics.map(id=>({id,title:id}))}]}]});
const courses=[course('A',['a1','a2','a3']),course('B',['b1','b2'])];
const day='2026-11-27T20:00:00Z';
describe('resume learning',()=>{
 it('starts with the active path in its declared order',()=>expect(resolveResumeTarget(courses,{}, {},null,['B','A'])?.topicId).toBe('b1'));
 it('recovers the next topic from the latest normal completion',()=>expect(resolveResumeTarget(courses,{a1:day,b1:'2026-11-26T20:00:00Z'},{},null,['A','B'])?.topicId).toBe('a2'));
 it('honors an explicitly saved pending topic outside the path',()=>expect(resolveResumeTarget(courses,{a1:day},{},'b2',['A'])?.topicId).toBe('b2'));
 it('skips already completed topics and prior knowledge',()=>expect(resolveResumeTarget(courses,{a1:day,a2:day},{a2:true},'a1',['A'])?.topicId).toBe('a3'));
 it('wraps to an earlier pending topic rather than losing it',()=>expect(resolveResumeTarget(courses,{a3:day},{},'a3',['A'])?.topicId).toBe('a1'));
 it('falls back to the path after finishing the anchored course',()=>expect(resolveResumeTarget(courses,{a1:day,a2:day,a3:day},{},'a3',['A','B'])?.topicId).toBe('b1'));
 it('ignores prior knowledge as a recent study anchor',()=>expect(resolveResumeTarget(courses,{b1:day},{b1:true},null,['A'])?.topicId).toBe('a1'));
 it('ignores unknown anchors and returns no target for a complete path',()=>expect(resolveResumeTarget(courses,{a1:day,a2:day,a3:day},{},'missing',['A'])).toBeNull());
});
