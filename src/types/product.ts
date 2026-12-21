// src/types/product.ts
export type ProductStatus = "active" | "draft";

export interface Product {
    sku: string;
    id: number;
    name: string;
    description: string;
    price: number;
    stock: number;
    status: ProductStatus;
    merchant_name: string;
    category_id: number;
    created_at: string;
}

export type CreateProductInput = Omit<Product, "id" | "created_at">;

export type UpdateProductInput = Partial<Product>;

// export interface UpdateProductInput {
//   sku?: string;
//   name?: string;
//   description?: string;
//   price?: number;
//   stock?: number;
//   status?: ProductStatus;
//   merchant_name?: string;
//   category_id?: number;
// }

// export interface CreateProductInput {
//   sku: string;
//   name: string;
//   description: string;
//   price: number;
//   stock: number;
//   status: ProductStatus;
//   category_id: number;
//   merchant_name: string;
// }

// src/errors/ApiError.ts
export class ApiError extends Error {
    status: number;

    constructor(status: number, message: string) {
        super(message);
        this.name = "ApiError";
        this.status = status;
    }
}

// src/api/http.ts
import axios, { AxiosError, type AxiosRequestConfig } from "axios";
import { API_URL } from "../config";
import { ApiError } from "../errors/ApiError";

const apiClient = axios.create({
    baseURL: API_URL,
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
    },
});

apiClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
        if (error.response) {
            return Promise.reject(
                new ApiError(
                    error.response.status,
                    `Permintaan gagal dengan status ${error.response.status}`,
                ),
            );
        }

        return Promise.reject(error);
    },
);

export default async function request<T>(
    config: AxiosRequestConfig,
): Promise<T> {
    const response = await apiClient.request<T>(config);
    return response.data as T;
}