import {LitElement, html} from 'lit';
import {parsePosts,type Post} from '../data/posts';

class MoxieJournal extends LitElement {
  static properties={posts:{state:true},status:{state:true}};
  declare posts:Post[];
  declare status:'loading'|'ready'|'error';
  constructor(){super();this.posts=[];this.status='loading';}
  protected createRenderRoot(){return this;}
  protected firstUpdated(){void this.load();}
  private async load(){
    this.status='loading';
    try{
      const response=await fetch('/content/posts.json');
      if(!response.ok)throw new Error('Journal unavailable');
      this.posts=parsePosts(await response.json());
      this.status='ready';
    }catch{this.status='error';}
  }
  protected render(){return html`
    ${this.status==='loading'?html`<p role="status">Loading journal…</p>`:this.status==='error'?html`<p role="alert">Journal could not be loaded.</p><mdui-button @click=${()=>void this.load()}>Retry</mdui-button>`:this.posts.length?html`${this.posts.map(p=>html`<article class="journal-article"><p class="sp-kicker"><time datetime=${p.date}>${p.date.slice(0,10)}</time></p><h2>${p.title}</h2><p>${p.excerpt}</p><details><summary>Read article</summary><p>${p.body}</p></details></article>`)}`:html`<article class="docs-block"><h2>Shadow DOM vs. Light DOM: What the &lt;slot&gt; Is Going On?</h2><p>Explore component composition, slots, and the difference between light and shadow DOM in my writing on Medium.</p><mdui-button href="https://medium.com/@melissarspiegel" variant="outlined">Read on Medium ↗</mdui-button></article><p style="margin-top:1rem">More engineering notes will be published here.</p>`}`
    ;
  }
}
customElements.define('moxie-journal',MoxieJournal);
