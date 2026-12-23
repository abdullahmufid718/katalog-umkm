
import { Routes, Route, Link } from 'react-router-dom'
import ProductsPage from './pages/ProductsPage'
import MerchantPage from './pages/MerchantPage'
import './styles/marketplace.css'

// Halaman Tentang Kami
function AboutPage() {
  return (
    <div>
      <h2>Tentang Mini Katalog UMKM</h2>
      <p>
        Aplikasi kurasi produk lokal karya
        pengusaha UMKM Nusantara.
      </p>
      <Link to="/">← Kembali ke Beranda</Link>
    </div>
  )
}

function App() {
  return (
    <main style={{
      maxWidth: '1000px',
      margin: '0 auto',
      padding: '24px 16px'
    }}>
      <header style={{ marginBottom: '24px' }}>
        <h1>Katalog UMKM Nusantara</h1>

        <nav style={{
          display: 'flex',
          gap: '20px',
          flexWrap: 'wrap'
        }}>
          <Link to="/">Daftar Produk</Link>

          <Link to="/merchant">
            Daftar Merchant
          </Link>

          <Link to="/about">
            Tentang Kami
          </Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<ProductsPage />} />

        <Route
          path="/merchant"
          element={<MerchantPage />}
        />

        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </main>
  );
}

export default App;
