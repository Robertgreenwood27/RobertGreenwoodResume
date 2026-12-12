import assert from 'node:assert/strict';
import { Window } from 'happy-dom';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { PathnameContext } from 'next/dist/shared/lib/hooks-client-context.shared-runtime';
import { ProjectIndex } from '../src/components/project-index';
import { ProcessExplorer } from '../src/components/process-explorer';
import { SiteHeader } from '../src/components/site-header';
import { getSiteUrl } from '../src/content/metadata';

async function run() {
const window = new Window({url:'http://localhost:3000'});
Object.assign(globalThis, {window, self:window, document:window.document, HTMLElement:window.HTMLElement, IS_REACT_ACT_ENVIRONMENT:true});
const container = document.createElement('div');
document.body.append(container);
const root = createRoot(container);
async function click(element: Element | null) {
  assert.ok(element, 'Control exists');
  await act(async()=>{element.dispatchEvent(new window.MouseEvent('click',{bubbles:true}) as unknown as Event);});
}
await act(async()=>{ root.render(<ProjectIndex/>); });
assert.equal(container.querySelectorAll('article').length,6);
const filter = (label: string) => Array.from(container.querySelectorAll('button')).find(b=>b.textContent?.startsWith(label)) || null;
await click(filter('3D & VR'));
assert.equal(container.querySelectorAll('article').length,1);
assert.match(container.querySelector('h3')?.textContent || '',/Black Widow Museum/);
assert.equal(filter('3D & VR')?.getAttribute('aria-pressed'),'true');
await click(filter('Workflow tools'));
assert.equal(container.querySelectorAll('article').length,1);
await click(filter('Apps & sites'));
assert.equal(container.querySelectorAll('article').length,4);
await click(filter('All projects'));
assert.equal(container.querySelectorAll('article').length,6);

await act(async()=>{root.render(<ProcessExplorer/>);});
assert.match(container.querySelector('h2')?.textContent || '',/What is happening/);
for (let i=0;i<7;i++) await click(container.querySelector('.process-controls button'));
assert.match(container.querySelector('h2')?.textContent || '',/next person/);
assert.match(container.querySelector('.process-controls')?.textContent || '',/Step 8 of 8/);
await click(container.querySelector('.process-controls button'));
assert.match(container.querySelector('.process-controls')?.textContent || '',/Step 1 of 8/);
await click(container.querySelectorAll('.process-steps button')[3]);
assert.match(container.querySelector('h2')?.textContent || '',/explain the behavior/);

await act(async()=>{root.render(<PathnameContext.Provider value="/projects/vesper"><SiteHeader/></PathnameContext.Provider>);});
const menu = container.querySelector('.menu-toggle');
assert.equal(menu?.getAttribute('aria-expanded'),'false');
assert.equal(container.querySelector('a[aria-current="page"]')?.getAttribute('href'),'/projects');
await click(menu);
assert.equal(menu?.getAttribute('aria-expanded'),'true');
assert.ok(container.querySelector('.main-nav.is-open'));
await act(async()=>{container.querySelector('nav')?.dispatchEvent(new window.KeyboardEvent('keydown',{key:'Escape',bubbles:true}) as unknown as Event);});
assert.equal(menu?.getAttribute('aria-expanded'),'false');
assert.equal(document.activeElement,menu);
await click(menu);
await click(container.querySelector('a[href="/projects"]'));
assert.equal(menu?.getAttribute('aria-expanded'),'false');

const originalOrigin = process.env.NEXT_PUBLIC_SITE_URL;
try {
  for (const value of ['', 'not-a-url', 'javascript:alert(1)']) {process.env.NEXT_PUBLIC_SITE_URL=value; assert.equal(getSiteUrl(),undefined);}
  process.env.NEXT_PUBLIC_SITE_URL='https://portfolio.example.org/a-path';
  assert.equal(getSiteUrl()?.href,'https://portfolio.example.org/');
} finally {
  if(originalOrigin === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
  else process.env.NEXT_PUBLIC_SITE_URL=originalOrigin;
}
await act(async()=>{root.unmount();});
console.log('PASS: project categories; process navigation and reset; menu toggle, Escape and link closing; active route; URL validation.');

}
run().catch(error => { console.error(error); process.exitCode = 1; });
