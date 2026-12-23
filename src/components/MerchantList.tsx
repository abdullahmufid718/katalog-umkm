
import type { Merchant } from '../types/merchant'
import MerchantCard from './MerchantCard'

interface MerchantListProps {
    merchants: Merchant[]
    onDelete: (id: number) => void
    deletingId: number | null
    onSave: (
        id: number,
        input: Partial<Merchant>
    ) => Promise<void>
}

function MerchantList({
    merchants,
    onDelete,
    deletingId,
    onSave,
}: MerchantListProps) {
    if (merchants.length === 0) {
        return (
            <div className="merchant-empty">
                <div className="merchant-empty-icon">🏪</div>
                <h3>Belum ada mitra UMKM</h3>
                <p>Mitra yang terdaftar akan muncul di sini.</p>
            </div>
        )
    }

    const openCount = merchants.filter(
        (merchant) => merchant.is_open
    ).length

    return (
        <section className="merchant-directory">
            <div className="merchant-list-heading">
                <div>
                    <h2>Daftar Mitra</h2>
                    <p>Kelola seluruh mitra UMKM yang terdaftar.</p>
                </div>

                <span className="merchant-total">
                    {merchants.length} Mitra
                </span>
            </div>

            <p className="merchant-summary">
                {merchants.length} mitra terdaftar · {openCount} sedang buka
            </p>

            <div className="merchant-list">
                {merchants.map((merchant) => (
                    <MerchantCard
                        key={merchant.id}
                        merchant={merchant}
                        onDelete={onDelete}
                        isDeleting={deletingId === merchant.id}
                        onSave={onSave}
                    />
                ))}
            </div>
        </section>
    )
}

export default MerchantList
