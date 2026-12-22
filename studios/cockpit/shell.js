import { html } from './kit/tool.js'; import { Top, Leaf } from './kit/frame.js';
import { save, sel } from './tool.js'; import { lit, fired } from './dials.js'; import { Panel } from './dial.js';
const NUM = { 5: 'Five', 6: 'Six' };
export const Shell = ({ tool, c, cases, s, put = () => {}, step, still, plain, scroll = 0, ...r }) => { const p = sel(s, c), L = lit(c)[0], ok = p !== L;
  return html`<div class=${`world ck ${still ? 'held' : ''} ${step ? '' : 'one'}`}>${!plain && html`<${Top} tool=${tool} c=${c} cases=${cases} step=${step} home="The panel" sub=${(x) => x.who}/>`}
    ${step ? html`<${Leaf} tool=${tool} c=${c} s=${s} step=${step} put=${put} still=${still} scroll=${scroll} ...${r}>${step === 'all' && html`<p style="margin-top:18px"><button class="un" onClick=${() => save(c)}>Take it as a spreadsheet</button></p>`}<//>` : html`<main><div class="say1"><h1>${NUM[c.list.length - 1]} are fine. <em>Look at ${L.n}.</em></h1><p>${ok ? `${p.n} is fine. Leave it alone.` : L.why}</p></div><${Panel} c=${c} pick=${s.pick} onPick=${(id) => put({ pick: id })} onGo=${() => { location.hash = `#/${c.id}/one`; }}/></main>`}</div>`; };
