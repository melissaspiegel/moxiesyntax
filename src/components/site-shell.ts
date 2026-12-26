import {LitElement, html} from 'lit';

const nav = [
  ['Work', '/#selected-work'], ['Experience', '/#experience'],
  ['Expertise', '/#expertise'], ['About', '/#about'], ['UI Gallery', '/ui-gallery/'],
  ['Journal', '/blog/'],
] as const;

class MoxieHeader extends LitElement {
  protected createRenderRoot() { return this; }
  private links() {
    return nav.map(([label, href]) => html`<a href=${href} aria-current=${href === location.pathname ? 'page' : 'false'}>${label}</a>`);
  }
  protected render() {
    return html`<header class="site-header"><div class="site-shell header-inner">
      <a class="brand" href="/">
        <span class="brand-mark" aria-hidden="true">MS.</span>
        <span class="brand-text">Melissa R. Spiegel <small>Software Engineer</small></span>
      </a>
      <nav class="site-nav" aria-label="Primary navigation">${this.links()}</nav>
      <mdui-button class="desktop-contact" variant="filled" href="/#contact">Let's connect ↗</mdui-button>
      <details class="mobile-nav" @click=${(event: MouseEvent) => {
        if ((event.target as HTMLElement).closest('a')) (event.currentTarget as HTMLDetailsElement).open = false;
      }}><summary>Menu</summary><nav aria-label="Mobile navigation">${this.links()}<a href="/#contact">Contact</a></nav></details>
    </div></header>`;
  }
}
class MoxieFooter extends LitElement {
  protected createRenderRoot(){return this;}
  protected render(){return html`<footer class="site-footer"><div class="site-shell footer-inner">
    <div>© ${new Date().getFullYear()} Melissa R. Spiegel <small> · MoxieSyntax</small></div>
    <nav class="footer-links" aria-label="Footer navigation"><button type="button" class="btn btn-link">Link</button><a href="https://github.com/melissaspiegel">GitHub</a><a href="https://www.linkedin.com/in/melissaspiegel/">LinkedIn</a><a href="https://medium.com/@melissarspiegel">Medium</a><a href="/documentation/">Docs</a></nav>
  </div></footer>`;}
}
customElements.define('moxie-header',MoxieHeader);
customElements.define('moxie-footer',MoxieFooter);
