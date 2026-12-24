
import { useEffect, useState } from 'react'

import type { Product, UpdateProductInput } from '../types/product'

import {
    getProducts,
    deleteProduct,
    updateProduct,
} from '../api/products'

import ProductList from '../components/ProductList'

export default function ProductPage() {
    const [products, setProducts] = useState<Product[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState('')

    // Mengambil data produk dari API
    useEffect(() => {
        let ignore = false

        async function loadProducts() {
            try {
                setIsLoading(true)
                setErrorMessage('')

                const data = await getProducts()

                if (!ignore) {
                    setProducts(data)
                }
            } catch (error) {
                if (!ignore) {
                    setErrorMessage(
                        error instanceof Error
                            ? error.message
                            : 'Gagal mengambil data produk.'
                    )
                }
            } finally {
                if (!ignore) {
                    setIsLoading(false)
                }
            }
        }

        loadProducts()

        return () => {
            ignore = true
        }
    }, [])

    // Fungsi menghapus produk
    async function handleDeleteProduct(id: number) {
        try {
            await deleteProduct(id)

            setProducts((current) =>
                current.filter((product) => product.id !== id)
            )
        } catch (error) {
            alert(
                error instanceof Error
                    ? error.message
                    : 'Gagal menghapus produk.'
            )
        }
    }

    // Fungsi mengedit produk
    async function handleSaveProduct(
        id: number,
        input: UpdateProductInput
    ) {
        try {
            // 1. Mengirim perubahan ke server menggunakan PATCH
            const updatedProduct = await updateProduct(id, input)

            // 2. Memperbarui data produk di state lokal
            setProducts((current) =>
                current.map((product) =>
                    product.id === id ? updatedProduct : product
                )
            )
        } catch (error) {
            throw error instanceof Error
                ? error
                : new Error('Gagal memperbarui produk.')
        }
    }

    return (
        <section className="product-page">
            <h1>Daftar Produk UMKM</h1>

            <p>
                Kelola dan lihat produk dari berbagai mitra UMKM.
            </p>

            {isLoading ? (
                <p>Sedang memuat data produk...</p>
            ) : errorMessage ? (
                <p className="error-message">{errorMessage}</p>
            ) : (
                <ProductList
                    products={products}
                    onDelete={handleDeleteProduct}
                    onSave={handleSaveProduct}
                />
            )}
        </section>
    )
}
