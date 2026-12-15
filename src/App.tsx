
import { useState } from 'react';

import './App.css';

import ProductList from './components/ProductList';
import MerchantList from './components/MerchantList';
import MerchantForm from './components/MerchantForm';

import { products } from './data/product';
import { merchants } from './data/merchant';

import type { Merchant } from './types/merchant';

function App() {
  // State untuk menyimpan seluruh data mitra.
  const [merchantList, setMerchantList] =
    useState<Merchant[]>(merchants);

  // Menambahkan mitra baru ke dalam direktori.
  function handleAddMerchant(
    newMerchant: Omit<Merchant, 'id'>
  ) {
    const merchantWithId: Merchant = {
      ...newMerchant,
      id: Date.now(),
    };

    setMerchantList((prev) => [
      ...prev,
      merchantWithId,
    ]);
  }

  // Menghitung jumlah mitra yang sedang buka.
  const openMerchants = merchantList.filter(
    (merchant) => merchant.is_open
  ).length;

  return (
    <main
      style={{
        maxWidth: '1000px',
        margin: '0 auto',
        padding: '24px 16px',
      }}
    >
      <header>
        <h1>Mini Katalog UMKM</h1>
        <p>
          Menampilkan {products.length} produk pilihan lokal
        </p>
      </header>

      {/* Daftar produk UMKM */}
      <ProductList products={products} />

      {/* Direktori Mitra UMKM */}
      <section>
        <h2>Direktori Mitra UMKM</h2>

        {/* Form pendaftaran mitra */}
        <MerchantForm
          onSubmitMerchant={handleAddMerchant}
        />

        {/* Ringkasan jumlah mitra */}
        <p className="merchant-summary">
          Menampilkan {merchantList.length} mitra
          ({openMerchants} sedang buka)
        </p>

        {/* Daftar mitra yang selalu diperbarui */}
        <MerchantList merchants={merchantList} />
      </section>
    </main>
  );
}

export default App;
