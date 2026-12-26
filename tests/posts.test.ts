import {expect,test} from 'vitest';
import {parsePosts,isPost} from '../src/data/posts';
const article={id:1,slug:'test',title:'Test',excerpt:'Excerpt',body:'Body',date:'2026-01-01'};
test('accepts valid posts',()=>expect(isPost(article)).toBe(true));
test('filters malformed posts and sorts newest first',()=>expect(parsePosts([article,null,{...article,id:2,date:'2026-02-01'}]).map(p=>p.id)).toEqual([2,1]));
test('rejects malformed top-level values',()=>expect(()=>parsePosts({})).toThrow('Invalid journal content'));
