import MerchantList from "./components/MerchantList";
import ProductCounter from "./components/ProductCounter";
import { merchants } from "./data/merchant";
import ProductsPage from "./pages/ProductsPage";

function App() {
  return (
    <main
      style={{ maxWidth: "1000px", margin: "0 auto", padding: "24px 16px" }}
    >
      <header>
        <h1>Mini Katalog UMKM</h1>
        <p>Menampilkan produk pilihan lokal</p>
      </header>

      <ProductsPage />

      <MerchantList merchants={merchants} />

      <ProductCounter />
    </main>
  );
}

export default App;