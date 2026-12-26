import {LitElement, html} from 'lit';
import 'mdui/components/card.js';
import 'mdui/components/chip.js';
import 'mdui/components/switch.js';
import 'mdui/components/text-field.js';
import 'mdui/components/slider.js';
import {setColorScheme} from 'mdui/functions/setColorScheme.js';

class MoxieGallery extends LitElement {
  static properties = {color:{state:true}, light:{state:true}, message:{state:true}};
  declare color:string;
  declare light:boolean;
  declare message:string;
  constructor(){super();this.color='#c6ff58';this.light=false;this.message='';}
  protected createRenderRoot(){return this;}
  protected updated(){
    const target=this.querySelector<HTMLElement>('.demo-shell');
    if(target) setColorScheme(this.color,{target});
  }
  protected render(){return html`
    <div class="gallery-controls">
      <label>Theme seed <input type="color" value=${this.color} @input=${(e:Event)=>{this.color=(e.target as HTMLInputElement).value;}}></label>
      <mdui-button variant="outlined" @click=${()=>{this.light=!this.light;}}>${this.light?'Dark':'Light'} preview</mdui-button>
      <mdui-button variant="text" @click=${()=>{this.color='#c6ff58';this.light=false;this.message='Theme reset';}}>Reset theme</mdui-button>
    </div>
    <div class="demo-shell ${this.light?'mdui-theme-light':'mdui-theme-dark'}">
      <h2 style="font-size:1.65rem;margin-bottom:1rem">Component playground</h2>
      <div class="row g-3">
        <div class="col-12 col-md-6"><mdui-card variant="outlined"><h3>Buttons</h3><div class="demo-row">
          <mdui-button @click=${()=>{this.message='Primary selected';}}>Primary</mdui-button>
          <mdui-button variant="outlined" @click=${()=>{this.message='Outlined selected';}}>Outlined</mdui-button>
          <mdui-button disabled>Disabled</mdui-button>
        </div><p role="status" style="margin-top:1rem">${this.message}</p></mdui-card></div>
        <div class="col-12 col-md-6"><mdui-card variant="outlined"><h3>Form controls</h3>
          <mdui-text-field label="Display name" placeholder="Melissa"></mdui-text-field>
          <div class="demo-row" style="margin-top:1rem"><mdui-switch aria-label="Notifications"></mdui-switch><span>Notifications</span></div>
        </mdui-card></div>
        <div class="col-12 col-md-6"><mdui-card variant="outlined"><h3>Range</h3><mdui-slider aria-label="Intensity" min="0" max="100" value="40"></mdui-slider></mdui-card></div>
        <div class="col-12 col-md-6"><mdui-card variant="outlined"><h3>Technology tags</h3><div class="demo-row"><mdui-chip>Lit</mdui-chip><mdui-chip>TypeScript</mdui-chip><mdui-chip>MDUI</mdui-chip></div></mdui-card></div>
      </div>
    </div>`;}
}
customElements.define('moxie-gallery',MoxieGallery);
