export type { SupportedSport } from "@/lib/constants";
export interface ApiError { message: string; status?: number; }
export interface PaginatedResponse<T> { items: T[]; page: number; pageSize: number; total: number; }
