import {LitElement, html} from 'lit';
class MoxieDocs extends LitElement {
  protected createRenderRoot(){return this;}
  protected render(){return html`
      <article class="docs-block"><h2>Component foundations</h2><p>Lit provides reactive Web Components. MDUI provides Material components. Bootstrap is imported as grid CSS only, leaving the design system in control.</p>
        <pre><code>import 'mdui/components/button.js';<br>import { LitElement, html } from 'lit';</code></pre>
      </article>
      <article class="docs-block"><h2>Button example</h2><p>Use the href property for navigation and click events for actions. Provide meaningful visible labels.</p><pre><code>&lt;mdui-button variant="filled" href="/ui-gallery/"&gt;Explore&lt;/mdui-button&gt;</code></pre><mdui-button href="/ui-gallery/">Explore</mdui-button></article>
      <article class="docs-block"><h2>Theme generation</h2><p>The interactive gallery uses MDUI's setColorScheme function with a scoped target, so experiments never overwrite the portfolio palette.</p><mdui-button variant="outlined" href="/ui-gallery/">Open the playground</mdui-button></article>
      <article class="docs-block"><h2>Reference documentation</h2><div class="demo-row"><mdui-button variant="outlined" href="https://lit.dev/docs/">Lit ↗</mdui-button><mdui-button variant="outlined" href="https://www.mdui.org/en/docs/2/">MDUI ↗</mdui-button><mdui-button variant="outlined" href="https://www.w3.org/WAI/standards-guidelines/wcag/">WCAG ↗</mdui-button></div></article>
    `;}
}
customElements.define('moxie-docs',MoxieDocs);
