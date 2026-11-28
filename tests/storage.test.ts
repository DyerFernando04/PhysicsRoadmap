import {describe,it,expect} from 'vitest';
import {parseSavedData} from '../src/services/storageService';
describe('storage migration',()=>{
 it('preserves v0.1 progress and theme',()=>{
  const old={completed:{'PHY-01-T001':'2026-11-27T20:00:00Z'},theme:'dark'};
  const next=parseSavedData(old);expect(next.completed).toEqual(old.completed);expect(next.theme).toBe('dark');expect(next.prior).toEqual({});expect(next.customCourses).toEqual([]);
 });
 it('rejects invalid dates',()=>expect(()=>parseSavedData({completed:{bad:'invalid'},theme:'light'})).toThrow());
 it('deduplicates custom courses',()=>expect(parseSavedData({completed:{},theme:'system',customCourses:['MAT-01','MAT-01']}).customCourses).toEqual(['MAT-01']));
});

describe('resume storage',()=>{
 it('defaults older saves to no explicit study point',()=>expect(parseSavedData({completed:{},theme:'system'}).resumeTopicId).toBeNull());
 it('preserves a saved study point',()=>expect(parseSavedData({completed:{},theme:'system',resumeTopicId:'PHY-01-T001'}).resumeTopicId).toBe('PHY-01-T001'));
 it('rejects malformed study points',()=>expect(()=>parseSavedData({completed:{},theme:'system',resumeTopicId:42})).toThrow());
});
