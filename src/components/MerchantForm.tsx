
import { useState } from 'react'
import type {
    CreateMerchantInput,
    MerchantTier,
} from '../types/merchant'

interface MerchantFormProps {
    onSubmit: (input: CreateMerchantInput) => Promise<void>
}

function MerchantForm({ onSubmit }: MerchantFormProps) {
    const [name, setName] = useState('')
    const [city, setCity] = useState('')
    const [tier, setTier] = useState<MerchantTier>('reguler')
    const [rating, setRating] = useState('5')
    const [minOrder, setMinOrder] = useState('0')
    const [isOpen, setIsOpen] = useState(true)
    const [promoText, setPromoText] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setErrorMessage('')

        const input: CreateMerchantInput = {
            name: name.trim(),
            city: city.trim(),
            tier,
            rating: Number(rating),
            min_order: Number(minOrder),
            is_open: isOpen,
            promo_text: promoText.trim() || undefined,
        }

        if (!input.name || !input.city) {
            setErrorMessage('Nama mitra dan kota wajib diisi.')
            return
        }

        if (
            !Number.isFinite(input.rating) ||
            input.rating < 1 ||
            input.rating > 5 ||
            !Number.isFinite(input.min_order) ||
            input.min_order < 0
        ) {
            setErrorMessage('Periksa kembali rating dan minimal order.')
            return
        }

        try {
            setIsSubmitting(true)
            await onSubmit(input)

            // Kosongkan form setelah berhasil disimpan
            setName('')
            setCity('')
            setTier('reguler')
            setRating('5')
            setMinOrder('0')
            setIsOpen(true)
            setPromoText('')
        } catch (error) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : 'Gagal menambahkan mitra.'
            )
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <form className="merchant-form" onSubmit={handleSubmit}>
            <h2>Tambah Mitra UMKM</h2>

            <label>
                Nama Mitra
                <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Contoh: Kedai Kopi Senja"
                    required
                />
            </label>

            <label>
                Kota
                <input
                    value={city}
                    onChange={(event) => setCity(event.target.value)}
                    placeholder="Contoh: Tasikmalaya"
                    required
                />
            </label>

            <label>
                Tingkatan Mitra
                <select
                    value={tier}
                    onChange={(event) =>
                        setTier(event.target.value as MerchantTier)
                    }
                >
                    <option value="reguler">Reguler</option>
                    <option value="unggulan">Unggulan</option>
                    <option value="verified">Verified</option>
                </select>
            </label>

            <label>
                Rating (1–5)
                <input
                    type="number"
                    min="1"
                    max="5"
                    step="0.1"
                    value={rating}
                    onChange={(event) => setRating(event.target.value)}
                    required
                />
            </label>

            <label>
                Minimal Order (Rupiah)
                <input
                    type="number"
                    min="0"
                    value={minOrder}
                    onChange={(event) => setMinOrder(event.target.value)}
                    required
                />
            </label>

            <label>
                Promo
                <input
                    value={promoText}
                    onChange={(event) => setPromoText(event.target.value)}
                    placeholder="Contoh: Diskon 10% untuk pembelian pertama"
                />
            </label>

            <label>
                <input
                    type="checkbox"
                    checked={isOpen}
                    onChange={(event) => setIsOpen(event.target.checked)}
                />
                Mitra sedang buka
            </label>

            {errorMessage && (
                <p className="error-message">{errorMessage}</p>
            )}

            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Menyimpan...' : 'Tambah Mitra'}
            </button>
        </form>
    )
}

export default MerchantForm
