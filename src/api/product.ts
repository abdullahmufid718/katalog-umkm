import type { CreateProductInput, Product } from '../types/product';
import request from './http';

export async function getProducts(): Promise<Product[]> {
    return request<Product[]>({
        method: 'GET',
        url: '/products',
    });
}

export async function createProduct(
    input: CreateProductInput,
): Promise<Product> {
    return await request<Product>({
        method: 'POST',
        url: "/products",
        data: {
             ...input, 
             created_at: new Date().toISOString(),
             id: Math.floor(Math.random() * 99999),
        },
    });
}
