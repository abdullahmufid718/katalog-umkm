
import axios, {
    type AxiosError,
    type AxiosRequestConfig,
} from "axios";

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

// Menangani error dari server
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

// Fungsi utama untuk mengirim request API
export default async function request<T>(
    config: AxiosRequestConfig,
): Promise<T> {
    const response = await apiClient.request<T>(config);

    return response.data;
}
