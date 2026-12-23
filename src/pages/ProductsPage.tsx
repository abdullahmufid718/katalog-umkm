// src/pages/ProductsPage.tsx
import { useEffect, useState } from "react";
import type { Product } from "../types/product";
import { API_URL } from "../config";
import ProductList from "../components/ProductList";

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    useEffect(() => {
        let ignore = false;

        async function loadData() {
            try {
                const response = await fetch(`${API_URL}/products`);
                if (!response.ok) {
                    throw new Error(`Permintaan gagal dengan status ${response.status}`);
                }

                const data: Product[] = await response.json();

                if (!ignore) {
                    setProducts(data);
                }
            } catch (error) {
                if (!ignore) {
                    setErrorMessage(
                        error instanceof Error
                            ? error.message
                            : "Terjadi kesalahan jaringan",
                    );
                }
            } finally {
                if (!ignore) {
                    setIsLoading(false);
                }
            }
        }

        loadData();

        return () => {
            ignore = true;
        };
    }, []);

    if (isLoading)
        return <p className="loading-state">Sedang memuat data katalog UMKM...</p>;

    if (errorMessage !== null)
        return (
            <p role="alert" className="error-state">
                Gagal memuat produk: {errorMessage}
            </p>
        );

    return (
        <section>
            <p className="products-summary">
                Menampilkan {products.length} produk dari server
            </p>
            <ProductList products={products} />
        </section>
    );
}