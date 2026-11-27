export function calculateProgress(completed: number, total: number): number {
  return total > 0 ? Math.min(100, Math.max(0, completed / total * 100)) : 0;
}
export function countCompleted(ids: readonly string[], completed: Readonly<Record<string, string>>): number {
  return [...new Set(ids)].filter(id => Object.hasOwn(completed, id)).length;
}
