import { useState, type ChangeEvent, type FormEvent } from 'react'

interface SimpleFormValues {
    productName: string
    merchantName: string
}


function SimpleFormPreview() {
    const [formValues, setFormValues] = useState<SimpleFormValues>({
        productName: '',
        merchantName: '',
    })

function handleChange(event: ChangeEvent<HTMLInputElement>) {
       const { name, value } = event.target
       setFormValues(prevValues => ({ ...prevValues, [name]: value }))
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        alert(`Data terkirim: ${formValues.productName} dari ${formValues.merchantName}`)
    }

    return (
        <section className="preview-container">
            <div className="form-heading">
                <h2>Form Pratinjau Cepat</h2>
                <p>Masukkan nama barang dan UMKM untuk melihat pratinjau secara langsung.</p>
            </div>

            <div className="preview-layout">
                <form className="simple-preview-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="productName">Nama Barang</label>
                        <input
                            id="productName"
                            name="productName"
                            value={formValues.productName}
                            onChange={handleChange}
                            placeholder="Contoh: Madu Hutan"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="merchantName">Nama UMKM</label>
                        <input
                            id="merchantName"
                            name="merchantName"
                            value={formValues.merchantName}
                            onChange={handleChange}
                            placeholder="Contoh: Berkah Tani"
                            required
                        />
                    </div>

                    <button type="submit" className="submit-button">
                        Kirim Data
                    </button>
                </form>

                <aside className="live-preview">
                    <div className="preview-header">
                        <h4>Pratinjau Nyata</h4>
                        <span className="preview-tag">Live</span>
                    </div>

                    <div className="live-preview-details">
                        <p className="live-preview-item">
                            <span>Produk</span>
                            <strong>{formValues.productName || '(belum diisi)'}</strong>
                        </p>
                        <p className="live-preview-item">
                            <span>Penjual</span>
                            <strong>{formValues.merchantName || '(belum diisi)'}</strong>
                        </p>
                    </div>
                </aside>
            </div>
        </section>
    )
}

export default SimpleFormPreview
