import { useState } from "react";
import type { Product, UpdateProductInput } from "../types/product";

type ProductCardProps = {
    product: Product;
    onDelete: (id: number) => void;
    onSave: (
        id: number,
        input: UpdateProductInput
    ) => Promise<void>;
};

export default function ProductCard({
    product,
    onDelete,
    onSave,
}: ProductCardProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState(product.name);
    const [description, setDescription] = useState(product.description);
    const [price, setPrice] = useState(String(product.price));
    const [stock, setStock] = useState(String(product.stock));
    const [merchantName, setMerchantName] = useState(product.merchant_name);
    const [isSaving, setIsSaving] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    async function handleSave() {
        if (!name.trim() || !description.trim()) {
            setErrorMessage("Nama dan deskripsi wajib diisi.");
            return;
        }

        if (
            !Number.isFinite(Number(price)) ||
            Number(price) < 0 ||
            !Number.isInteger(Number(stock)) ||
            Number(stock) < 0
        ) {
            setErrorMessage("Harga atau stok tidak valid.");
            return;
        }

        try {
            setIsSaving(true);
            setErrorMessage("");

            await onSave(product.id, {
                name: name.trim(),
                description: description.trim(),
                price: Number(price),
                stock: Number(stock),
                merchant_name: merchantName.trim(),
            });

            setIsEditing(false);
        } catch (error) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : "Gagal memperbarui produk."
            );
        } finally {
            setIsSaving(false);
        }
    }

    return (
        <div className="product-card">
            {isEditing ? (
                <div>
                    <h3>Edit Produk</h3>

                    <label>Nama Produk</label>
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <label>Deskripsi</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    <label>Harga</label>
                    <input
                        type="number"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                    />

                    <label>Stok</label>
                    <input
                        type="number"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                    />

                    <label>Nama UMKM</label>
                    <input
                        value={merchantName}
                        onChange={(e) => setMerchantName(e.target.value)}
                    />

                    {errorMessage && <p>{errorMessage}</p>}

                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                    >
                        {isSaving ? "Menyimpan..." : "Simpan Perubahan"}
                    </button>
            {/* TODO 2: Gunakan ternary operator: jika isOutOfStock bernilai true,
  tampilkan teks 'Stok habis', selain itu tampilkan `Stok: ${product.stock}` */}
            <p className={isOutOfStock ? "stock-warning" : ""}>
                {isOutOfStock ? 'Stok habis' : `Stok: ${product.stock}`}</p>

                    <button
                        onClick={() => setIsEditing(false)}
                        disabled={isSaving}
                    >
                        Batal
                    </button>
                </div>
            ) : (
                <div>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <p>Rp {product.price.toLocaleString("id-ID")}</p>
                    <p>Stok: {product.stock}</p>
                    <p>UMKM: {product.merchant_name}</p>

                    <button onClick={() => setIsEditing(true)}>
                        Edit
                    </button>

                    <button onClick={() => onDelete(product.id)}>
                        Hapus
                    </button>
                </div>
            )}
        </div>
    );
}