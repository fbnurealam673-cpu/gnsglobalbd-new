// Endless slider. Items are repeated until the row is wider than the screen, then doubled for a seamless loop.
export default function Marquee({ items, render, min = 12, seconds = 4, reverse = false, gap = 16, label }) {
  if (!items?.length) return null;
  const row = Array.from({ length: Math.max(1, Math.ceil(min / items.length)) }, () => items).flat();
  return (<div className="nx-marquee" aria-label={label}>
    <div className="nx-track" style={{ animationDuration: `${row.length * seconds}s`, animationDirection: reverse ? 'reverse' : 'normal' }}>
      {[0, 1].map(copy => <div key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0" style={{ gap, paddingRight: gap }}>
        {row.map((it, i) => <div key={i} className="shrink-0" aria-hidden={(copy === 0 && i >= items.length) || undefined}>{render(it, i % items.length)}</div>)}
      </div>)}
    </div></div>);
}
