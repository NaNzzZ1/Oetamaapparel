// Hang tag karton: momen khas Oetama di hero.
export default function HangTag({ product, className = '' }) {
  return (
    <div className={`w-52 rounded-lg bg-cotton-card p-2 shadow-[0_8px_24px_rgba(0,0,0,0.25)] ${className}`}>
      <div className="relative rounded border-[1.5px] border-dashed border-thread px-4 pb-4 pt-8 text-ink">
        <span className="absolute left-1/2 top-3 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-ink/20 bg-cotton-raised" />
        <p className="font-mono text-xs text-ink-3">Oetama Apparel</p>
        <p className="mt-2 font-mono text-lg font-medium">{product.code}</p>
        <p className="mt-1 text-sm text-ink-2">{product.name}</p>
        <div className="mt-4 flex justify-between border-t border-ink/[0.08] pt-3 font-mono text-xs text-ink-3">
          <span>{product.fit}</span>
          <span>28–38</span>
        </div>
      </div>
    </div>
  )
}
