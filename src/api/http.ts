import axios, { type AxiosRequestConfig } from 'axios';
import { API_URL } from '../config';

export default async function request<T>(
    config: AxiosRequestConfig,
): Promise<T> {
    const apiClient = axios.create({
        baseURL: API_URL,
        timeout: 10000,
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
        },
    });

    const response = await apiClient.request<T>(config);
    return response.data as T;
}