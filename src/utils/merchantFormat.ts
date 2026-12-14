const angkaIndonesia = new Intl.NumberFormat('id-ID', {
    maximumFractionDigits: 0,
})

export function formatMinOrder(amount: number): string {
    if (amount === 0) {
        return 'Tanpa minimal order'
    }

    return `Min. order Rp ${angkaIndonesia.format(amount)}`
}