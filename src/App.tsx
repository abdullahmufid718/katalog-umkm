
import "./App.css";
import ProductPage from "./pages/ProductPage";
import MerchantPage from "./pages/MerchantPage";
import ProductCounter from "./components/ProductCounter";
import ContactForm from "./components/ContactForm";

function App() {
  return (
    <main style={{ maxWidth: "1000px", margin: "0 auto", padding: "24px 16px" }}>
      <header>
        <h1>Mini Katalog UMKM</h1>
        <p>Platform katalog produk dan direktori mitra UMKM.</p>
      </header>

      <ProductPage />
      <MerchantPage />

      <ProductCounter />
      <ContactForm />
    </main>
  );
}

export default App;
