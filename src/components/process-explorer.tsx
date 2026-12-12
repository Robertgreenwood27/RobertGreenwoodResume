'use client';
import { useState } from 'react';
import { process } from '@/content/portfolio';
export function ProcessExplorer() {
  const [active, setActive] = useState(0);
  const last = active === process.length - 1;
  return <div className="process-explorer">
    <div className="process-steps" aria-label="Problem-solving steps">{process.map((step, i) => <button key={step.title} onClick={() => setActive(i)} aria-pressed={active === i}><span className="process-num">{String(i + 1).padStart(2, '0')}</span>{step.title}</button>)}</div>
    <div className="process-detail" aria-live="polite">
      <div key={active} className="process-fade"><h2>{process[active].prompt}</h2><p>{process[active].text}</p></div>
      <div className="process-controls"><span>Step {active + 1} of {process.length}</span><button className="line-button" onClick={() => setActive(last ? 0 : active + 1)}>{last ? 'Start again' : 'Next step'}<span aria-hidden="true">{last ? '↺' : '→'}</span></button></div>
    </div>
  </div>;
}
