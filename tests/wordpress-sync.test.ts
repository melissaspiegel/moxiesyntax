import {test,expect} from 'vitest';
import http from 'node:http';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {resolve} from 'node:path';
import type {AddressInfo} from 'node:net';

test('exports all published pages of posts, omitting protected and draft material', async()=>{
  const dir=await mkdtemp(tmpdir()+'/moxie-sync-');
  const server=http.createServer((req,res)=>{
    const u=new URL(req.url??'/','http://localhost');
    res.setHeader('Content-Type','application/json');
    res.setHeader('X-WP-TotalPages','2');
    const post={id:Number(u.searchParams.get('page')),slug:'sample',status:'publish',title:{rendered:'Test &amp; sample'},excerpt:{rendered:'<p>Hello</p>'},content:{rendered:'<p>Text <b>only</b>.</p>'},date:'2026-12-26'};
    res.end(JSON.stringify([post,{...post,id:99,content:{protected:true}},{...post,id:100,status:'draft'}]));
  });
  try{
    server.listen(0,'127.0.0.1');await once(server,'listening');
    const child=spawn(process.execPath,[resolve('scripts/sync-wordpress.mjs'),'http://127.0.0.1:'+(server.address() as AddressInfo).port],{cwd:dir,stdio:'ignore'});
    const [code]=await once(child,'exit');
    expect(code).toBe(0);
    const posts=JSON.parse(await readFile(dir+'/public/content/posts.json','utf8'));
    expect(posts).toHaveLength(2);
    expect(posts[0].title).toBe('Test & sample');
    expect(posts[0].body).toBe('Text only.');
  }finally{
    server.close();
    await rm(dir,{recursive:true,force:true});
  }
});
