import { describe, expect, it } from 'vitest';
import { calculateProgress, countCompleted } from '../src/domain/progress/calculateProgress';
describe('progress',()=>{it('calculates topic-based progress',()=>expect(calculateProgress(15,60)).toBe(25));it('handles an empty curriculum',()=>expect(calculateProgress(0,0)).toBe(0));it('deduplicates and excludes unrelated topics',()=>expect(countCompleted(['a','a','b'],{a:'2026-11-27',c:'2026-11-27'})).toBe(1));});
