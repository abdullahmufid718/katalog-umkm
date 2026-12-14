import type { Merchant } from '../types/merchant'

export const merchants: Merchant[] = [
    {
        // verified + buka + punya promo + rating tinggi
        id: 1,
        name: 'Dapur Bu Sari',
        city: 'Magelang',
        tier: 'verified',
        rating: 4.8,
        is_open: true,
        min_order: 50000,
        promo_text: 'Diskon 10% min. belanja 50rb',
    },
    {
        // unggulan + buka + tanpa minimal order + tanpa promo + rating tinggi
        id: 2,
        name: 'Kopi Senja Borobudur',
        city: 'Magelang',
        tier: 'unggulan',
        rating: 4.6,
        is_open: true,
        min_order: 0,
    },
    {
        // reguler + tutup + rating rendah + tanpa promo
        id: 3,
        name: 'Batik Lestari',
        city: 'Yogyakarta',
        tier: 'reguler',
        rating: 3.8,
        is_open: false,
        min_order: 25000,
    },
    {
        id: 4,
        name: 'Keripik Singkong Mbak Wati',
        city: 'Temanggung',
        tier: 'unggulan',
        rating: 4.2,
        is_open: true,
        min_order: 15000,
        promo_text: 'Gratis ongkir area Temanggung',
    },
    {
        id: 5,
        name: 'Bakso Pak Harjo',
        city: 'Semarang',
        tier: 'reguler',
        rating: 4.5,
        is_open: true,
        min_order: 20000,
    },
    {
        id: 6,
        name: 'Es Dawet Bu Tini',
        city: 'Magelang',
        tier: 'verified',
        rating: 3.5,
        is_open: false,
        min_order: 10000,
        promo_text: 'Beli 3 gratis 1',
    },
]