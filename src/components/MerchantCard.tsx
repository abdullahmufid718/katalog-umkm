
import { useState } from 'react'
import type { Merchant } from '../types/merchant'
import { formatMinOrder } from '../utils/merchantFormat'
import StatusBadge from './StatusBadge'

interface MerchantCardProps {
    merchant: Merchant
    onDelete: (id: number) => void
    isDeleting: boolean
    onSave: (
        id: number,
        input: Partial<Merchant>
    ) => Promise<void>
}

const TIER_BADGE = {
    verified: { label: 'Verified', variant: 'success' },
    unggulan: { label: 'Unggulan', variant: 'warning' },
    reguler: { label: 'Reguler', variant: 'neutral' },
} as const

function MerchantCard({
    merchant,
    onDelete,
    isDeleting,
    onSave,
}: MerchantCardProps) {
    const [isEditing, setIsEditing] = useState(false)
    const [name, setName] = useState(merchant.name)
    const [city, setCity] = useState(merchant.city)
    const [tier, setTier] = useState(merchant.tier)
    const [rating, setRating] = useState(String(merchant.rating))
    const [isOpen, setIsOpen] = useState(merchant.is_open)
    const [minOrder, setMinOrder] = useState(String(merchant.min_order))
    const [promoText, setPromoText] = useState(merchant.promo_text ?? '')
    const [isSaving, setIsSaving] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')

    const tierBadge = TIER_BADGE[merchant.tier]

    async function handleSave() {
        if (!name.trim() || !city.trim()) {
            setErrorMessage('Nama UMKM dan kota wajib diisi.')
            return
        }

        const ratingValue = Number(rating)
        const minOrderValue = Number(minOrder)

        if (
            !Number.isFinite(ratingValue) ||
            ratingValue < 0 ||
            ratingValue > 5 ||
            !Number.isFinite(minOrderValue) ||
            minOrderValue < 0
        ) {
            setErrorMessage('Rating atau minimal order tidak valid.')
            return
        }

        try {
            setIsSaving(true)
            setErrorMessage('')

            await onSave(merchant.id, {
                name: name.trim(),
                city: city.trim(),
                tier,
                rating: ratingValue,
                is_open: isOpen,
                min_order: minOrderValue,
                promo_text: promoText.trim(),
            })

            setIsEditing(false)
        } catch (error) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : 'Gagal memperbarui merchant.'
            )
        } finally {
            setIsSaving(false)
        }
    }

    function handleCancel() {
        setName(merchant.name)
        setCity(merchant.city)
        setTier(merchant.tier)
        setRating(String(merchant.rating))
        setIsOpen(merchant.is_open)
        setMinOrder(String(merchant.min_order))
        setPromoText(merchant.promo_text ?? '')
        setErrorMessage('')
        setIsEditing(false)
    }

    const ratingClass =
        merchant.rating >= 4.5
            ? 'merchant-rating rating-high'
            : merchant.rating >= 4.0
              ? 'merchant-rating rating-mid'
              : merchant.rating > 0
                ? 'merchant-rating rating-low'
                : 'merchant-rating'

    return (
        <article className="merchant-card">
            {isEditing ? (
                <div className="merchant-edit-form">
                    <div className="merchant-edit-heading">
                        <div>
                            <h3>✏️ Edit Merchant</h3>
                            <p>Perbarui informasi mitra UMKM.</p>
                        </div>
                    </div>

                    <div className="merchant-edit-grid">
                        <label>
                            Nama UMKM
                            <input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </label>

                        <label>
                            Kota
                            <input
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                            />
                        </label>

                        <label>
                            Tier
                            <select
                                value={tier}
                                onChange={(e) =>
                                    setTier(e.target.value as Merchant['tier'])
                                }
                            >
                                <option value="reguler">Reguler</option>
                                <option value="unggulan">Unggulan</option>
                                <option value="verified">Verified</option>
                            </select>
                        </label>

                        <label>
                            Rating
                            <input
                                type="number"
                                min="0"
                                max="5"
                                step="0.1"
                                value={rating}
                                onChange={(e) => setRating(e.target.value)}
                            />
                        </label>

                        <label>
                            Status
                            <select
                                value={isOpen ? 'true' : 'false'}
                                onChange={(e) =>
                                    setIsOpen(e.target.value === 'true')
                                }
                            >
                                <option value="true">Buka</option>
                                <option value="false">Tutup</option>
                            </select>
                        </label>

                        <label>
                            Minimal Order (Rp)
                            <input
                                type="number"
                                min="0"
                                value={minOrder}
                                onChange={(e) => setMinOrder(e.target.value)}
                            />
                        </label>

                        <label className="merchant-edit-full">
                            Promo
                            <textarea
                                rows={3}
                                value={promoText}
                                onChange={(e) => setPromoText(e.target.value)}
                            />
                        </label>
                    </div>

                    {errorMessage && (
                        <p className="merchant-edit-error">
                            {errorMessage}
                        </p>
                    )}

                    <div className="merchant-edit-actions">
                        <button
                            type="button"
                            className="merchant-save-button"
                            onClick={handleSave}
                            disabled={isSaving}
                        >
                            {isSaving ? 'Menyimpan...' : '✓ Simpan Perubahan'}
                        </button>

                        <button
                            type="button"
                            className="merchant-cancel-button"
                            onClick={handleCancel}
                            disabled={isSaving}
                        >
                            Batal
                        </button>
                    </div>
                </div>
            ) : (
                <>
                    <div className="merchant-card-top">
                        <div className="merchant-badges">
                            <StatusBadge
                                label={merchant.is_open ? 'Buka' : 'Tutup'}
                                variant={merchant.is_open ? 'success' : 'danger'}
                            />

                            <StatusBadge
                                label={tierBadge.label}
                                variant={tierBadge.variant}
                            />
                        </div>

                        <div className="merchant-card-actions">
                            <button
                                type="button"
                                className="merchant-edit-button"
                                onClick={() => setIsEditing(true)}
                            >
                                ✏️ Edit
                            </button>

                            <button
                                type="button"
                                className="merchant-delete-button"
                                onClick={() => onDelete(merchant.id)}
                                disabled={isDeleting}
                                aria-label={`Hapus ${merchant.name}`}
                                title="Hapus mitra"
                            >
                                {isDeleting ? 'Menghapus...' : 'Hapus'}
                            </button>
                        </div>
                    </div>

                    <div className="merchant-card-content">
                        <div className="merchant-avatar">
                            {merchant.name.charAt(0).toUpperCase()}
                        </div>

                        <h3 className="merchant-name">{merchant.name}</h3>

                        <p className="merchant-city">
                            <span aria-hidden="true">📍</span> {merchant.city}
                        </p>
                    </div>

                    <div className="merchant-card-details">
                        <div className="merchant-detail">
                            <span>Rating</span>
                            <strong>⭐ {merchant.rating.toFixed(1)}</strong>
                        </div>

                        <div className="merchant-detail">
                            <span>Minimal order</span>
                            <strong>{formatMinOrder(merchant.min_order)}</strong>
                        </div>
                    </div>

                    {merchant.promo_text && (
                        <p className="promo-box">
                            <span aria-hidden="true">🎁</span>
                            {merchant.promo_text}
                        </p>
                    )}
                </>
            )}
        </article>
    )
}

export default MerchantCard
