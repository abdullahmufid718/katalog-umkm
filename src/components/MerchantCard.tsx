import type { Merchant } from '../types/merchant'
import { formatMinOrder } from '../utils/merchantFormat'
import StatusBadge from './StatusBadge'

interface MerchantCardProps {
    merchant: Merchant
}

// Peta tier -> teks dan warna badge.
// `as const` membuat nilai variant dikenali TypeScript sebagai 'success' | 'warning' | 'neutral',
// bukan string biasa, sehingga cocok dengan props StatusBadge.
const TIER_BADGE = {
    verified: { label: 'Verified', variant: 'success' },
    unggulan: { label: 'Unggulan', variant: 'warning' },
    reguler: { label: 'Reguler', variant: 'neutral' },
} as const

function MerchantCard({ merchant }: MerchantCardProps) {
    const tier = TIER_BADGE[merchant.tier]

    // Dynamic class: kartu toko tutup mendapat class tambahan .merchant-closed
    const cardClass = merchant.is_open
        ? 'merchant-card'
        : 'merchant-card merchant-closed'

    const ratingClass =
        merchant.rating >= 4.5
            ? 'merchant-rating rating-high'
            : merchant.rating >= 4.0
              ? 'merchant-rating rating-mid'
              : merchant.rating > 0
                ? 'merchant-rating rating-low'
                : 'merchant-rating'

    return (
        <article className={cardClass}>
            <div className="merchant-badges">
                <StatusBadge
                    label={merchant.is_open ? 'Buka' : 'Tutup'}
                    variant={merchant.is_open ? 'success' : 'danger'}
                />
                <StatusBadge label={tier.label} variant={tier.variant} />
            </div>

            <div className="merchant-header">
                <h3 className="merchant-name">{merchant.name}</h3>
                <p className="merchant-city">{merchant.city || 'Kota belum diisi'}</p>
            </div>

            <div className="merchant-meta">
                <p className={ratingClass}>⭐ {merchant.rating.toFixed(1)}</p>
                <p className="merchant-min-order">{formatMinOrder(merchant.min_order)}</p>
            </div>

            {/* Conditional rendering: kotak promo hanya muncul jika promo_text ada */}
            {merchant.promo_text && (
                <p className="promo-box">🏷️ {merchant.promo_text}</p>
            )}
        </article>
    )
}


export default MerchantCard