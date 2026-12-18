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
        alert('Data terkirim: ${formValues.productName} dari ${formValues.merchantName}')
}
    
return (
    <div className="preview-container">
        <form onSubmit={handleSubmit}>
        <div>
         <label htmlFor="productName">Nama Barang:</label>
        <input
         id="productName"
         name="productName"
         value={formValues.productName}
        onChange={handleChange}
        placeholder="Contoh: Madu Hutan"
        required
          />
        </div>

        <div>
          <label htmlFor="merchantName">Nama UMKM:</label>
          <input
            id="merchantName"
            name="merchantName"
            value={formValues.merchantName}
            onChange={handleChange}
            placeholder="Contoh: Berkah Tani"
            required
          />
        </div>

        <button type="submit">Kirim Data</button>
      </form>

      <div className="live-preview" style={{ marginTop: '16px', background: '#f7fafc', padding: '12px' }}>
        <h4>Pratinjau Nyata:</h4>
        <p>Produk: {formValues.productName || '(belum diisi)'}</p>
        <p>Penjual: {formValues.merchantName || '(belum diisi)'}</p>
      </div>
    </div>
  )
}

export default SimpleFormPreview
