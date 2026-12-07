import { useState } from 'react'

function ProductCounter() {
    const [quantity, setQuantity] = useState<number>(1)

    function handleIncrement() {
        // TODO 1: Tambahkan jumlah quantity sebanyak 1 menggunakan functional updater
        setQuantity((prev) => prev + 1)
    }

    function handleDecrement() {
        // TODO 2: Kurangi quantity sebanyak 1, tetapi cegah agar nilai tidak kurang dari 1
        setQuantity((prev) => (prev > 1 ? prev - 1 : 1))
    }

    function handleReset() {
        // TODO 3: Kembalikan nilai quantity ke angka 1
        setQuantity(1)
    }

    return (
        <div className="counter-box">
            <p>Jumlah Pesanan: <strong>{quantity}</strong></p>
            <div style={{ display: 'flex', gap: '8px' }}>
                <button type="button" onClick={handleDecrement}>-</button>
                <button type="button" onClick={handleIncrement}>+</button>
                <button type="button" onClick={handleReset}>Reset</button>
            </div>
        </div>
    )
}

export default ProductCounter