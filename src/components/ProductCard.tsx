// src/components/ProductCard.tsx
import type { Product } from '../types/product'
import { formatRupiah } from '../utils/format'

interface ProductCardProps {
    product: Product
}

function ProductCard({ product }: ProductCardProps) {
    // TODO 1: Tentukan apakah produk kehabisan stok (true jika stock === 0)
    const isOutOfStock = product.stock === 0

    return (
        <article className="product-card">
            <h3>{product.name}</h3>

            {/* Tampilkan badge draft HANYA jika status produk bernilai 'draft' */}
            {product.status === 'draft' && <span className="badge">Draft</span>}

            <p>{product.description}</p>

            <p>
                <strong>{formatRupiah(product.price)}</strong>
            </p>

            {/* TODO 2: Gunakan ternary operator: jika isOutOfStock bernilai true,
          tampilkan teks 'Stok habis', selain itu tampilkan `Stok: ${product.stock}` */}
            <p className={isOutOfStock ? "stock-warning" : ""}>
                {isOutOfStock ? 'Stok habis' : `Stok: ${product.stock}`}</p>

            <p>
                <small><p className="product-merchant">
                    UMKM:{" "}
                    <a href="/merchant">
                        {product.merchant_name}
                    </a>
                </p></small>
            </p>

            <p className="product-sku">
                <small>Kode SKU: {product.sku}</small>
            </p>
        </article>
    )
}

export default ProductCard