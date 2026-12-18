// src/components/ProductCard.tsx
import type { Product } from '../types/product'
import { formatRupiah } from '../utils/format'

interface ProductCardProps {
    product: Product
}

function ProductCard({ product }: ProductCardProps) {
    // TODO 1: Tentukan apakah produk kehabisan stok (true jika stock === 0)
    const isOutOfStock = product.stock === 0

    const cardClass = isOutOfStock
        ? 'product-card product-card--out-of-stock'
        : 'product-card'

    return (
        <article className={cardClass}>
            <div className="product-card-header">
                <h3>{product.name}</h3>

                {/* Tampilkan badge draft HANYA jika status produk bernilai 'draft' */}
                {product.status === 'draft' && (
                    <span className="badge badge-warning">Draft</span>
                )}
            </div>

            <p className="product-description">{product.description}</p>

            <div className="product-pricing-row">
                <p className="product-price">{formatRupiah(product.price)}</p>

                {/* TODO 2: Gunakan ternary operator: jika isOutOfStock bernilai true,
              tampilkan teks 'Stok habis', selain itu tampilkan `Stok: ${product.stock}` */}
                <p className={isOutOfStock ? 'product-stock stock-warning' : 'product-stock'}>
                    {isOutOfStock ? 'Stok habis' : `Stok: ${product.stock}`}
                </p>
            </div>

            <footer className="product-footer">
                <p className="product-merchant">UMKM: {product.merchant_name}</p>
                <p className="product-sku">{product.sku}</p>
            </footer>
        </article>
    )
}

export default ProductCard