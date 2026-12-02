import { APIRequestContext } from '@playwright/test';
import { BaseApiClient } from './BaseApiClient';
import { ENV } from '../../utils/env';

/**
 * Lớp cơ sở chuyên biệt cho toàn bộ các API thuộc hệ thống Affiliate CPC1HNShop.
 * Kế thừa BaseApiClient và tự động xử lý:
 * 1. Gắn Cookie xác thực `affi_at=<JWT>` (cùng Authorization Bearer dự phòng).
 * 2. Chuẩn hóa Query Params (loại bỏ các trường undefined).
 * 3. Tạo client không gắn Auth để phục vụ kiểm thử bảo mật (401 Unauthorized).
 */
export class AffiliateApiClient extends BaseApiClient {
  constructor(request: APIRequestContext) {
    const authHeaders: Record<string, string> = {};
    if (ENV.AFFILIATE_ACCESS_TOKEN) {
      // Lọc bỏ tiền tố 'Bearer ' hoặc 'affi_at=' nếu người dùng dán kèm
      const rawToken = ENV.AFFILIATE_ACCESS_TOKEN.trim()
        .replace(/^Bearer\s+/i, '')
        .replace(/^affi_at\s*=\s*/i, '');

      authHeaders['Cookie'] = `affi_at=${rawToken}`;
      authHeaders['Authorization'] = `Bearer ${rawToken}`;
    }

    super(request, ENV.AFFILIATE_BASE_URL, authHeaders);
  }

  /**
   * Loại bỏ các key có giá trị undefined trước khi gửi lên Query String
   */
  protected sanitizeParams<T extends Record<string, unknown>>(
    params?: T
  ): Record<string, string | number | boolean> | undefined {
    if (!params) return undefined;
    return Object.fromEntries(
      Object.entries(params).filter(([, value]) => value !== undefined)
    ) as Record<string, string | number | boolean>;
  }

  /**
   * Khởi tạo client sạch (không chứa Cookie/Token) để kiểm thử bảo mật 401 Unauthorized
   */
  protected createUnauthClient(): BaseApiClient {
    return new BaseApiClient(this.request, this.baseURL);
  }
}

