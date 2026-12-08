import './App.css'
import ProductList from './components/ProductList'
import { products } from './data/product'
import MerchantList from './components/MerchantList'
import { merchants } from './data/merchant'
import ProductCounter from './components/ProductCounter'
import ContactForm from './components/ContactForm'

function App() {

  return (
    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '24px 16px' }}>
      <header>
        <h1>Mini Katalog UMKM</h1>
        <p>Menampilkan {products.length} produk pilihan lokal</p>
      </header>

      {/* TODO: Render komponen ProductList dan kirimkan data products lewat props */}
      <ProductList products={products} />
      <section>
        <h2>Direktori Mitra UMKM</h2>
        <MerchantList merchants={merchants} />
        <ProductCounter />
        <ContactForm />
      </section>
    </main>
  )
}

export default App
