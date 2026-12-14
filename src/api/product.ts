import type { Product } from '../types/product'
import fetchJson from './http'

export function getProducts(): Promise<Product[]> {
    return fetchJson<Product[]>('/products')
}
