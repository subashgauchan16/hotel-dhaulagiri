/** A moving band of short phrases. Decorative: screen readers get the phrases once, and reduced motion stops it. */
export function Marquee({ items }: { items: { text: string; ne?: boolean }[] }) {
  const run = (hidden: boolean) => (
    <span className="mq-run" aria-hidden={hidden || undefined}>
      {items.map((it, i) => <span key={i} className={it.ne ? 'np' : undefined} lang={it.ne ? 'ne' : undefined}>{it.text}<i aria-hidden="true">✦</i></span>)}
    </span>);
  return <div className="mq"><div className="mq-track">{run(false)}{run(true)}</div></div>;
}
