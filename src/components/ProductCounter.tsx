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
            <p className="counter-label">
                Jumlah Pesanan: <strong>{quantity}</strong>
            </p>
            <div className="counter-controls">
                <button
                    type="button"
                    className="counter-btn"
                    onClick={handleDecrement}
                    disabled={quantity <= 1}
                    aria-label="Kurangi jumlah"
                >
                    −
                </button>
                <button
                    type="button"
                    className="counter-btn"
                    onClick={handleIncrement}
                    aria-label="Tambah jumlah"
                >
                    +
                </button>
                <button
                    type="button"
                    className="counter-btn counter-btn--reset"
                    onClick={handleReset}
                    disabled={quantity === 1}
                >
                    Reset
                </button>
            </div>
        </div>
    )
}

export default ProductCounter