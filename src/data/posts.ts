export interface Post { id:number; slug:string; title:string; excerpt:string; body:string; date:string; }

export function isPost(value: unknown): value is Post {
  if (!value || typeof value !== 'object') return false;
  const p = value as Record<string,unknown>;
  return typeof p.id === 'number' && ['slug','title','excerpt','body','date'].every(k => typeof p[k] === 'string');
}

export function parsePosts(value: unknown): Post[] {
  if (!Array.isArray(value)) throw new Error('Invalid journal content');
  return value.filter(isPost).sort((a,b)=>b.date.localeCompare(a.date));
}
