import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type { CreateProductInput, ProductStatus } from '../types/product'

// Nilai input mentah dari elemen HTML form
interface FormValues {
  name: string
  sku: string
  description: string
  price: string
  stock: string
  status: ProductStatus
  merchant_name: string
}

const emptyValues: FormValues = {
  name: '',
  sku: '',
  description: '',
  price: '',
  stock: '',
  status: 'active',
  merchant_name: '',
}

// Fungsi konversi nilai teks HTML menjadi objek CreateProductInput yang siap kirim
function toInput(values: FormValues): CreateProductInput {
  return {
    name: values.name.trim(),
    sku: values.sku.trim(),
    description: values.description.trim(),
    // TODO 1: Konversikan price dan stock dari string ke number
    price: Number(values.price),
    stock: Number(values.stock),
    status: values.status,
    category_id: 1, // Kategori sementara diisi 1 (Kuliner), akan dinamis di Bulan 3
    merchant_name: values.merchant_name.trim(),
  }
}

interface ProductFormProps {
  onSubmit: (input: CreateProductInput) => Promise<void>
}

function ProductForm({ onSubmit }: ProductFormProps) {
  const [values, setValues] = useState<FormValues>(emptyValues)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    setErrorMessage(null)

    try {
      // TODO 2: Panggil prop onSubmit dengan data yang sudah dikonversi via toInput(values)
      await onSubmit(toInput(values))
      // Kosongkan form kembali setelah berhasil
      setValues(emptyValues)
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Terjadi kendala saat menyimpan')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="product-form-section">
      <div className="form-heading">
        <h2>Tambah Produk UMKM Baru</h2>
        <p>Lengkapi detail produk lokal untuk ditambahkan ke katalog.</p>
      </div>

      <form className="product-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="product-sku">Kode SKU</label>
            <input
              id="product-sku"
              name="sku"
              value={values.sku}
              onChange={handleChange}
              placeholder="Contoh: SKU-004"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="product-name">Nama Produk</label>
            <input
              id="product-name"
              name="name"
              value={values.name}
              onChange={handleChange}
              placeholder="Contoh: Keripik Pisang Cokelat"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="product-description">Deskripsi</label>
          <textarea
            id="product-description"
            name="description"
            value={values.description}
            onChange={handleChange}
            placeholder="Jelaskan keunggulan, berat, atau varian produk..."
            rows={3}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="product-price">Harga (Rp)</label>
            <input
              id="product-price"
              name="price"
              type="number"
              min="0"
              value={values.price}
              onChange={handleChange}
              placeholder="Contoh: 25000"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="product-stock">Stok</label>
            <input
              id="product-stock"
              name="stock"
              type="number"
              min="0"
              value={values.stock}
              onChange={handleChange}
              placeholder="Contoh: 50"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="product-status">Status Publikasi</label>
            <select
              id="product-status"
              name="status"
              value={values.status}
              onChange={handleChange}
            >
              <option value="active">Aktif (Tersedia)</option>
              <option value="draft">Draft (Disimpan Sementara)</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="product-merchant">Nama UMKM</label>
            <input
              id="product-merchant"
              name="merchant_name"
              value={values.merchant_name}
              onChange={handleChange}
              placeholder="Contoh: Dapur Bu Sari"
              required
            />
          </div>
        </div>

        {errorMessage !== null && (
          <p role="alert" className="form-error-banner">
            {errorMessage}
          </p>
        )}

        <button type="submit" disabled={isSubmitting} className="submit-button">
          {isSubmitting ? 'Menyimpan ke Server...' : 'Simpan Produk'}
        </button>
      </form>
    </section>
  )
}

export default ProductForm