import { APIRequestContext } from '@playwright/test';
import { BaseApiClient, ApiResponseResult } from '../core/api/BaseApiClient';
import {
  AffiliateOrderQueryParams,
  AffiliateOrderListResponse,
} from '../models/affiliateOrder.model';
import { ENV } from '../utils/env';

/**
 * Service Object quản lý API danh sách đơn hàng Affiliate (/affiliate/orders)
 * OperationId: AffiliateOrderController_list
 */
export class AffiliateOrdersApi extends BaseApiClient {
  private readonly endpoint = '/affiliate/orders';

  constructor(request: APIRequestContext) {
    const authHeaders: Record<string, string> = {};
    if (ENV.AFFILIATE_ACCESS_TOKEN) {
      // Lọc bỏ tiền tố 'Bearer ' hoặc 'affi_at=' nếu người dùng dán kèm để lấy đúng chuỗi JWT gốc
      const rawToken = ENV.AFFILIATE_ACCESS_TOKEN.trim()
        .replace(/^Bearer\s+/i, '')
        .replace(/^affi_at\s*=\s*/i, '');

      // Hệ thống xác thực qua Cookie 'affi_at' (kèm Authorization Bearer dự phòng)
      authHeaders['Cookie'] = `affi_at=${rawToken}`;
      authHeaders['Authorization'] = `Bearer ${rawToken}`;
    }

    super(request, ENV.AFFILIATE_BASE_URL, authHeaders);
  }

  /**
   * GET /affiliate/orders - Lấy danh sách đơn đến từ link của tài khoản (mới nhất trước)
   */
  async getOrders(
    params?: AffiliateOrderQueryParams,
    customHeaders?: Record<string, string>
  ): Promise<ApiResponseResult<AffiliateOrderListResponse>> {
    const cleanParams = params
      ? (Object.fromEntries(
          Object.entries(params).filter(([, value]) => value !== undefined)
        ) as Record<string, string | number | boolean>)
      : undefined;

    return this.get<AffiliateOrderListResponse>(this.endpoint, cleanParams, customHeaders);
  }
}
