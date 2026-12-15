export type MerchantTier = 'reguler' | 'unggulan' | 'verified'

export interface Merchant {
    id: number
    name: string
    city: string
    tier: MerchantTier
    /* Skala 1.0 - 5.0 */
    rating: number
    is_open: boolean
    /* Dalam Rupiah; 0 berarti tanpa minimal order */
    min_order: number
    /* Opsional: tidak semua mitra punya promo */
    promo_text?: string
    
}


export interface MerchantFormValues {
  name: string;
  city: string;
  tier: MerchantTier;
  min_order: string;
  promo_text: string;
  agree: boolean;
}
