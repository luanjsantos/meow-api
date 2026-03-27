export interface ApiResponse<T> {
  data: T;
  count?: number;
}

export interface ErrorResponse {
  error: string;
  status: number;
  path: string;
}
