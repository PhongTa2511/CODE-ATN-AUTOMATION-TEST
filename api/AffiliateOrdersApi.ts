import { APIRequestContext } from '@playwright/test';
import { AffiliateApiClient } from '../core/api/AffiliateApiClient';
import { ApiResponseResult } from '../core/api/BaseApiClient';
import {
  AffiliateOrderQueryParams,
  AffiliateOrderListResponse,
  AffiliateOrderDetailResponse,
} from '../models/affiliateOrder.model';

/**
 * Service Object quản lý nhóm API đơn hàng Affiliate (/affiliate/orders)
 * - GET /affiliate/orders (AffiliateOrderController_list)
 * - GET /affiliate/orders/{id} (AffiliateOrderController_get)
 */
export class AffiliateOrdersApi extends AffiliateApiClient {
  private readonly endpoint = '/affiliate/orders';

  constructor(request: APIRequestContext) {
    super(request);
  }

  /**
   * GET /affiliate/orders - Lấy danh sách đơn đến từ link của tài khoản (mới nhất trước)
   */
  async getOrders(
    params?: AffiliateOrderQueryParams,
    customHeaders?: Record<string, string>
  ): Promise<ApiResponseResult<AffiliateOrderListResponse>> {
    return this.get<AffiliateOrderListResponse>(
      this.endpoint,
      this.sanitizeParams(params),
      customHeaders
    );
  }

  /**
   * GET /affiliate/orders (Không gửi Cookie/Token) - Phục vụ kiểm thử bảo mật 401 Unauthorized
   */
  async getOrdersWithoutAuth(
    params?: AffiliateOrderQueryParams
  ): Promise<ApiResponseResult<AffiliateOrderListResponse>> {
    return this.createUnauthClient().get<AffiliateOrderListResponse>(
      this.endpoint,
      this.sanitizeParams(params)
    );
  }

  /**
   * GET /affiliate/orders/{id} - Lấy chi tiết một đơn hàng Affiliate theo ID
   */
  async getOrderById(
    id: string,
    customHeaders?: Record<string, string>
  ): Promise<ApiResponseResult<AffiliateOrderDetailResponse>> {
    return this.get<AffiliateOrderDetailResponse>(
      `${this.endpoint}/${id}`,
      undefined,
      customHeaders
    );
  }

  /**
   * GET /affiliate/orders/{id} (Không gửi Cookie/Token) - Phục vụ kiểm thử bảo mật 401 Unauthorized
   */
  async getOrderByIdWithoutAuth(
    id: string
  ): Promise<ApiResponseResult<AffiliateOrderDetailResponse>> {
    return this.createUnauthClient().get<AffiliateOrderDetailResponse>(`${this.endpoint}/${id}`);
  }
}
