import { createProduct, deleteProduct, getProducts } from '../api/products'

async function handleDeleteProduct(id: number) {
    try {
        // 1. Panggil server untuk menghapus di database json-server
        await deleteProduct(id)
        // 2. Buang produk dari daftar state lokal
        setProducts((current) => current.filter((product) => product.id !== id))
    } catch (error) {
        alert(error instanceof Error ? error.message : 'Gagal menghapus produk')
    }
}

// ...pada bagian JSX kembalian, teruskan onDelete ke ProductList:
<ProductList products={products} onDelete={handleDeleteProduct} />