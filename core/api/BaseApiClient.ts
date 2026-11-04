import { APIRequestContext, APIResponse, test } from '@playwright/test';

/**
 * Cấu trúc dữ liệu trả về chuẩn hóa cho mọi lời gọi API trong Framework
 */
export interface ApiResponseResult<T = unknown> {
  response: APIResponse;
  status: number;
  ok: boolean;
  headers: Record<string, string>;
  body: T;
  duration: number; // Thời gian phản hồi tính bằng mili-giây (ms)
}

export interface RequestOptions {
  params?: Record<string, string | number | boolean>;
  headers?: Record<string, string>;
  data?: unknown;
}

/**
 * Lớp cơ sở (Base API Client) đóng gói APIRequestContext của Playwright.
 * Tự động đo thời gian phản hồi (Response Time) và đính kèm Request/Response vào Allure/HTML Report.
 */
export class BaseApiClient {
  protected readonly request: APIRequestContext;
  protected readonly baseURL: string;
  protected readonly defaultHeaders: Record<string, string>;

  constructor(
    request: APIRequestContext,
    baseURL: string,
    defaultHeaders: Record<string, string> = {}
  ) {
    this.request = request;
    this.baseURL = baseURL.replace(/\/$/, '');
    this.defaultHeaders = {
      Accept: 'application/json',
      'Content-Type': 'application/json; charset=UTF-8',
      ...defaultHeaders,
    };
  }

  /**
   * Phương thức chung thực thi HTTP Request và ghi log vào báo cáo
   */
  protected async sendRequest<T>(
    method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<ApiResponseResult<T>> {
    const url = endpoint.startsWith('http')
      ? endpoint
      : `${this.baseURL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;

    const mergedHeaders = {
      ...this.defaultHeaders,
      ...(options.headers || {}),
    };

    return await test.step(`${method} ${endpoint}`, async () => {
      const startTime = Date.now();

      const response = await this.request.fetch(url, {
        method,
        headers: mergedHeaders,
        params: options.params,
        data: options.data,
      });

      const duration = Date.now() - startTime;
      const status = response.status();
      const ok = response.ok();
      const headers = response.headers();

      let body: T;
      const rawText = await response.text();
      try {
        body = rawText ? (JSON.parse(rawText) as T) : ({} as T);
      } catch {
        body = rawText as unknown as T;
      }

      // Đính kèm thông tin Request & Response vào báo cáo (Allure & Playwright HTML)
      await test.info().attach(`API Log: ${method} ${endpoint} [${status}] (${duration}ms)`, {
        body: JSON.stringify(
          {
            request: {
              method,
              url: response.url(),
              headers: mergedHeaders,
              params: options.params || null,
              payload: options.data || null,
            },
            response: {
              status,
              ok,
              durationMs: duration,
              headers,
              body,
            },
          },
          null,
          2
        ),
        contentType: 'application/json',
      });

      return {
        response,
        status,
        ok,
        headers,
        body,
        duration,
      };
    });
  }

  async get<T>(
    endpoint: string,
    params?: Record<string, string | number | boolean>,
    headers?: Record<string, string>
  ): Promise<ApiResponseResult<T>> {
    return this.sendRequest<T>('GET', endpoint, { params, headers });
  }

  async post<T>(
    endpoint: string,
    data?: unknown,
    headers?: Record<string, string>
  ): Promise<ApiResponseResult<T>> {
    return this.sendRequest<T>('POST', endpoint, { data, headers });
  }

  async put<T>(
    endpoint: string,
    data?: unknown,
    headers?: Record<string, string>
  ): Promise<ApiResponseResult<T>> {
    return this.sendRequest<T>('PUT', endpoint, { data, headers });
  }

  async patch<T>(
    endpoint: string,
    data?: unknown,
    headers?: Record<string, string>
  ): Promise<ApiResponseResult<T>> {
    return this.sendRequest<T>('PATCH', endpoint, { data, headers });
  }

  async delete<T = Record<string, never>>(
    endpoint: string,
    headers?: Record<string, string>
  ): Promise<ApiResponseResult<T>> {
    return this.sendRequest<T>('DELETE', endpoint, { headers });
  }
}

