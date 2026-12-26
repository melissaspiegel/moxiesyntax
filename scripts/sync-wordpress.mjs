/** Export published posts only. No WordPress server is needed after export. */
import {writeFile, mkdir, rename} from 'node:fs/promises';
import {convert} from 'html-to-text';

const url = process.argv[2] || process.env.WP_URL;
if (!url) {
  console.error('Usage: pnpm content:sync http://wordpress-ui.local');
  process.exit(1);
}
const base = new URL(url);
if (!['http:', 'https:'].includes(base.protocol) || base.username || base.password) {
  throw new Error('Supply an HTTP(S) WordPress URL without credentials');
}
const plain = html => convert(String(html ?? ''), {wordwrap:false, selectors:[{selector:'a',options:{ignoreHref:true}},{selector:'img',format:'skip'}]}).trim();
let page = 1, total = 1;
const posts = [];
do {
  const endpoint = new URL(base.href.replace(/\/$/, '') + '/wp-json/wp/v2/posts');
  endpoint.search = new URLSearchParams({status:'publish',per_page:'100',page:String(page),_fields:'id,slug,title,excerpt,content,date,status,password'}).toString();
  const res = await fetch(endpoint,{signal:AbortSignal.timeout(30_000)});
  if (!res.ok) throw new Error(`WordPress request failed: ${res.status} ${res.statusText}`);
  const data = await res.json();
  if(!Array.isArray(data)) throw new Error('Unexpected WordPress response');
  total = Number(res.headers.get('x-wp-totalpages') || '1');
  for(const p of data){
    if(p.status!=='publish' || p.password || p.content?.protected) continue;
    posts.push({id:p.id,slug:p.slug,title:plain(p.title?.rendered ?? p.title?.raw),excerpt:plain(p.excerpt?.rendered),body:plain(p.content?.rendered),date:p.date});
  }
  page++;
}while(page<=total);
await mkdir('public/content',{recursive:true});
await writeFile('public/content/posts.tmp.json',JSON.stringify(posts,null,2)+'\n');
await rename('public/content/posts.tmp.json','public/content/posts.json');
console.log(`Exported ${posts.length} published posts. Review the JSON before committing it publicly.`);
