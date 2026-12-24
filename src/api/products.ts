
import type {
    CreateProductInput,
    Product,
    UpdateProductInput,
} from '../types/product'

import request from './http'

// Mengambil semua produk
export async function getProducts(): Promise<Product[]> {
    return request<Product[]>({
        method: 'GET',
        url: '/products',
    })
}

// Menambahkan produk
export async function createProduct(
    input: CreateProductInput,
): Promise<Product> {
    return request<Product>({
        method: 'POST',
        url: '/products',
        data: {
            ...input,
            created_at: new Date().toISOString(),
        },
    })
}

// Mengedit produk
export async function updateProduct(
    id: number,
    data: UpdateProductInput,
): Promise<Product> {
    return request<Product>({
        method: 'PATCH',
        url: `/products/${id}`,
        data,
    })
}

// Menghapus produk
export async function deleteProduct(id: number): Promise<void> {
    return request<void>({
        method: 'DELETE',
        url: `/products/${id}`,
    })
}

export async function getProduct(id: number): Promise<Product> {
    return request<Product>({
        method: 'GET',
        url: `/products/${id}`,
    })
}