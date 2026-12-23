import { useEffect, useState } from 'react'
import type { Merchant } from '../types/merchant'
import { API_URL } from '../config'
import MerchantList from '../components/MerchantList'

export default function MerchantPage() {
    const [merchants, setMerchants] = useState<Merchant[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState('')

    useEffect(() => {
        let ignore = false

        async function loadMerchants() {
            try {
                setIsLoading(true)
                setErrorMessage('')

                const response = await fetch(`${API_URL}/merchants`)
                if (!response.ok) {
                    throw new Error(`Permintaan gagal dengan status ${response.status}`)
                }

                const data: Merchant[] = await response.json()

                if (!ignore) {
                    setMerchants(data)
                }
            } catch (error) {
                if (!ignore) {
                    setErrorMessage(
                        error instanceof Error
                            ? error.message
                            : 'Gagal mengambil data mitra.'
                    )
                }
            } finally {
                if (!ignore) {
                    setIsLoading(false)
                }
            }
        }

        loadMerchants()

        return () => {
            ignore = true
        }
    }, [])

    const openCount = merchants.filter(
        (merchant) => merchant.is_open
    ).length

    return (
        <><div className="merchant-page"></div>
            <section className="merchant-page">
                <div className="merchant-hero">
                    <div>
                        <span className="merchant-eyebrow">
                            UMKM MANAGEMENT
                        </span>

                        <h1>Direktori Mitra UMKM</h1>

                        <p>
                            Kelola dan pantau seluruh mitra UMKM
                            dalam satu tempat.
                        </p>
                    </div>

                    <div className="merchant-hero-icon">🏪</div>
                </div>

                <div className="merchant-stat-grid">
                    <div className="merchant-stat-card">
                        <span>Total Mitra</span>
                        <strong>{merchants.length}</strong>
                        <small>Mitra terdaftar</small>
                    </div>

                    <div className="merchant-stat-card">
                        <span>Sedang Buka</span>
                        <strong>{openCount}</strong>
                        <small>Mitra aktif beroperasi</small>
                    </div>

                    <div className="merchant-stat-card">
                        <span>Sedang Tutup</span>
                        <strong>{merchants.length - openCount}</strong>
                        <small>Mitra tidak beroperasi</small>
                    </div>
                </div>

                {errorMessage && (
                    <div className="merchant-alert merchant-alert-error">
                        ⚠ {errorMessage}
                    </div>
                )}

                {isLoading ? (
                    <div className="merchant-loading">
                        <span className="merchant-spinner" />
                        <p>Sedang memuat data mitra...</p>
                    </div>
                ) : errorMessage && merchants.length === 0 ? (
                    <div className="merchant-empty">
                        <h3>Data belum dapat ditampilkan</h3>
                        <p>{errorMessage}</p>
                    </div>
                ) : (
                    <MerchantList merchants={merchants} />
                )}
            </section></>
    )
}
