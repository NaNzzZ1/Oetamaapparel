import { formatPrice } from '../data/products.js'

export default function ProductCard({ product, onOpen, dark = false }) {
  return (
    <button onClick={() => onOpen(product)} className="group block w-full text-left">
      <div className={`relative aspect-[9/16] overflow-hidden ${dark ? 'bg-coal' : 'bg-white'}`}>
        <img
          src={product.image}
          alt={`${product.code} ${product.name}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        {product.isNew && (
          <span className="eyebrow absolute left-3 top-3 bg-ink px-2.5 py-1.5 text-[10px] text-white">New</span>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className={`font-wide text-lg font-extrabold ${dark ? 'text-white' : 'text-ink'}`}>{product.code}</p>
          <p className={`mt-0.5 text-sm ${dark ? 'text-white/55' : 'text-stone'}`}>
            {product.name} · {product.fit}
          </p>
        </div>
        <p className={`shrink-0 pt-1 text-sm font-medium ${dark ? 'text-white/80' : 'text-ink'}`}>
          {formatPrice(product.price)}
        </p>
      </div>
    </button>
  )
}
