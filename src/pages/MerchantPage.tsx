
import { useEffect, useState } from 'react'
import type {
    CreateMerchantInput,
    Merchant,
} from '../types/merchant'

import {
    getmerchant,
    createMerchant,
    deleteMerchant,
    updateMerchant,
} from '../api/merchant'

import MerchantList from '../components/MerchantList'
import MerchantForm from '../components/MerchantForm'
import { useEffect, useState } from 'react'
import type { Merchant } from '../types/merchant'
import { API_URL } from '../config'
import MerchantList from '../components/MerchantList'

export default function MerchantPage() {
    const [merchants, setMerchants] = useState<Merchant[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState('')
    const [successMessage, setSuccessMessage] = useState('')
    const [deletingId, setDeletingId] = useState<number | null>(null)

    useEffect(() => {
        let ignore = false

        async function loadMerchants() {
            try {
                setIsLoading(true)
                setErrorMessage('')

                const data = await getmerchant()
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

    // TAMBAH MERCHANT
    async function handleCreateMerchant(input: CreateMerchantInput) {
        const newMerchant = await createMerchant(input)

        setMerchants((current) => [...current, newMerchant])
        setSuccessMessage('Mitra berhasil ditambahkan.')
        setErrorMessage('')
    }

    // HAPUS MERCHANT
    async function handleDeleteMerchant(id: number) {
        const selectedMerchant = merchants.find(
            (merchant) => merchant.id === id
        )

        if (!selectedMerchant) return

        const confirmed = window.confirm(
            `Apakah kamu yakin ingin menghapus "${selectedMerchant.name}"?`
        )

        if (!confirmed) return

        try {
            setDeletingId(id)
            setErrorMessage('')
            setSuccessMessage('')

            await deleteMerchant(id)

            setMerchants((current) =>
                current.filter((merchant) => merchant.id !== id)
            )

            setSuccessMessage(
                `${selectedMerchant.name} berhasil dihapus.`
            )
        } catch (error) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : 'Gagal menghapus mitra.'
            )
        } finally {
            setDeletingId(null)
        }
    }

    // EDIT MERCHANT
    async function handleSaveMerchant(
        id: number,
        input: Partial<CreateMerchantInput>
    ) {
        try {
            setErrorMessage('')
            setSuccessMessage('')

            const updatedMerchant = await updateMerchant(id, input)

            setMerchants((current) =>
                current.map((merchant) =>
                    merchant.id === id ? updatedMerchant : merchant
                )
            )

            setSuccessMessage('Data merchant berhasil diperbarui.')
        } catch (error) {
            setErrorMessage(
                error instanceof Error
                    ? error.message
                    : 'Gagal memperbarui merchant.'
            )

            throw error
        }
    }

    const openCount = merchants.filter(
        (merchant) => merchant.is_open
    ).length

    return (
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

            <div className="merchant-form-wrapper">
                <MerchantForm onSubmit={handleCreateMerchant} />
            </div>

            {successMessage && (
                <div className="merchant-alert merchant-alert-success">
                    ✓ {successMessage}
                </div>
            )}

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
                <MerchantList
                    merchants={merchants}
                    onDelete={handleDeleteMerchant}
                    deletingId={deletingId}
                    onSave={handleSaveMerchant}
                />
            )}
        </section>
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
