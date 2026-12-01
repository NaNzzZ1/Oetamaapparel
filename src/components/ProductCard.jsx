import ProductPhoto from './ProductPhoto.jsx'

export default function ProductCard({ product, onOpen, dark = false }) {
  return (
    <button onClick={() => onOpen(product)} className="group block w-full rounded-xl text-left">
      <ProductPhoto
        product={product}
        className={`rounded-xl border transition-colors ${
          dark ? 'border-snow/[0.08] group-hover:border-snow/30' : 'border-ink/[0.08] group-hover:border-ink/30'
        }`}
      />
      <div className="mt-3 md:mt-4">
        <p className={`flex flex-wrap items-center gap-x-2 font-mono text-sm font-medium ${dark ? 'text-snow' : 'text-ink'}`}>
          {product.code}
          {product.isNew && (
            <span className={`text-xs font-normal ${dark ? 'text-copper' : 'text-copper-deep'}`}>Baru</span>
          )}
        </p>
        <p
          className={`mt-1 text-sm leading-snug transition-colors md:text-[15px] ${
            dark ? 'text-mist group-hover:text-snow' : 'text-ink-2 group-hover:text-ink'
          }`}
        >
          {product.name}
          <span className="hidden sm:inline"> · {product.fit}</span>
        </p>
      </div>
    </button>
  )
}
