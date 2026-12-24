
import { Routes, Route, Link } from 'react-router-dom'

import ProductsPage from './pages/ProductsPage'
import ProductDetailPage from './pages/ProductDetailPage'
import MerchantPage from './pages/MerchantPage'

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

// Halaman 404 (URL tidak ditemukan)
function NotFoundPage() {
  return (
    <div>
      <h2>404 - Halaman Tidak Ditemukan</h2>
      <p>
        Maaf, halaman yang kamu cari tidak tersedia.
      </p>
      <Link to="/">← Kembali ke Katalog</Link>
    </div>
  )
}

function App() {
  return (
    <main
      style={{
        maxWidth: '1000px',
        margin: '0 auto',
        padding: '24px 16px'
      }}
    >
      <header style={{ marginBottom: '24px' }}>
        <h1>Katalog UMKM Nusantara</h1>

        <nav
          style={{
            display: 'flex',
            gap: '20px',
            flexWrap: 'wrap'
          }}
        >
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
        {/* Halaman utama */}
        <Route
          path="/"
          element={<ProductsPage />}
        />

        {/* Halaman daftar merchant */}
        <Route
          path="/merchant"
          element={<MerchantPage />}
        />

        {/* Halaman tentang kami */}
        <Route
          path="/about"
          element={<AboutPage />}
        />

        {/* Rute dinamis detail produk berdasarkan ID */}
        <Route
          path="/products/:id"
          element={<ProductDetailPage />}
        />

        {/* Menangkap URL yang tidak dikenal */}
        <Route
          path="*"
          element={<NotFoundPage />}
        />
      </Routes>
    </main>
  )
}

export default App
