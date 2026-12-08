import { useState } from 'react'

function ProductCounter() {
    const [quantity, setQuantity] = useState<number>(1)

    function handleIncrement() {
        // TODO 1: Tambahkan jumlah quantity sebanyak 1 menggunakan functional updater
        setQuantity((prev) => prev + 1)
    }

    function handleDecrement() {
        setQuantity((prev) => (prev > 1 ? prev - 1 : 1))
    }

    function handleReset() {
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