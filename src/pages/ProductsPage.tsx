// src/pages/ProductsPage.tsx
import { useEffect, useState } from "react";
import type {
    CreateProductInput,
    Product,
    UpdateProductInput,
} from "../types/product";
import {
    createProduct,
    deleteProduct,
    getProducts,
    updateProduct,
} from "../api/products";
import ProductForm from "../components/ProductForm";
import ProductList from "../components/ProductList";

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    useEffect(() => {
        let ignore = false;

        async function loadData() {
            try {
                const data = await getProducts();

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

    async function handleCreateProduct(input: CreateProductInput) {
        const newProduct = await createProduct(input);
        setProducts((current) => [...current, newProduct]);
    }

    async function handleDeleteProduct(id: number) {
        try {
            await deleteProduct(id);
            setProducts((current) => current.filter((p) => p.id !== id));
        } catch (error) {
            alert(error instanceof Error ? error.message : "Gagal menghapus produk");
        }
    }

    async function handleSaveProduct(id: number, input: UpdateProductInput) {
        const updatedProduct = await updateProduct(id, input);
        setProducts((current) =>
            current.map((p) => (p.id === id ? updatedProduct : p)),
        );
    }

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
            <ProductForm onSubmit={handleCreateProduct} />
            <hr className="section-divider" />
            <p className="products-summary">
                Menampilkan {products.length} produk dari server
            </p>
            <ProductList
                products={products}
                onDelete={handleDeleteProduct}
                onSave={handleSaveProduct}
            />
        </section>
    );
}