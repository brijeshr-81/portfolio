export default function Marquee({ items }) {
  const loop = [...items, ...items];

  return (
    <div className="relative w-full overflow-hidden border-y border-panel-border py-5 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div className="animate-marquee flex w-max items-center gap-8">
        {loop.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-8 font-mono text-xs tracking-widest text-gray-400"
          >
            {item}
            <span className="text-accent">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
