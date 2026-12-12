import { ImageResponse } from 'next/og';
export const alt = 'Robert Greenwood';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function Image() {
  return new ImageResponse(<div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', height: '100%', padding: 80, background: '#000', color: '#fff', fontFamily: 'serif' }}>
    <div style={{ display: 'flex', width: 64, height: 2, background: '#8f1d22' }}/>
    <div style={{ display: 'flex', flexDirection: 'column', fontSize: 120, lineHeight: 1, letterSpacing: -3 }}><span>Robert</span><span style={{ fontStyle: 'italic' }}>Greenwood</span></div>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, color: '#8a8a8a', fontFamily: 'sans-serif', letterSpacing: 4, textTransform: 'uppercase' }}><span>Technical support · Independent builder</span><span>Fowler, CO</span></div>
  </div>, size);
}
