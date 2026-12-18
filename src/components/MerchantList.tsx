import type { Merchant } from '../types/merchant'
import MerchantCard from './MerchantCard'

interface MerchantListProps {
    merchants: Merchant[]
}

function MerchantList({ merchants }: MerchantListProps) {
    // Empty state: tidak ada data sama sekali
    if (merchants.length === 0) {
        return <p className="empty-state">Belum ada mitra UMKM yang terdaftar.</p>
    }

    // Ringkasan dihitung dari data, bukan angka yang diketik manual
    const openCount = merchants.filter((merchant) => merchant.is_open).length

    return (
        <section className="merchant-section">
            <p className="merchant-summary">
                Menampilkan {merchants.length} mitra ({openCount} sedang buka)
            </p>

            <div className="merchant-list">
                {merchants.map((merchant) => (
                    <MerchantCard key={merchant.id} merchant={merchant} />
                ))}
            </div>
        </section>
    )
}

export default MerchantList