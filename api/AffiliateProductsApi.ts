import { APIRequestContext } from '@playwright/test';
import { AffiliateApiClient } from '../core/api/AffiliateApiClient';
import { ApiResponseResult } from '../core/api/BaseApiClient';
import {
  AffiliateProductQueryParams,
  AffiliateProductListResponse,
  AffiliateProductDetailResponse,
} from '../models/affiliateProduct.model';

/**
 * Service Object quản lý nhóm API Sản phẩm Affiliate
 * - GET /affiliate/products (AffiliateProductController_list)
 * - GET /affiliate/products/{productId} (AffiliateProductController_detail)
 */
export class AffiliateProductsApi extends AffiliateApiClient {
  private readonly endpoint = '/affiliate/products';

  constructor(request: APIRequestContext) {
    super(request);
  }

  /**
   * GET /affiliate/products - Lấy danh sách sản phẩm đủ điều kiện tạo link
   */
  async getProducts(
    params?: AffiliateProductQueryParams,
    customHeaders?: Record<string, string>
  ): Promise<ApiResponseResult<AffiliateProductListResponse>> {
    return this.get<AffiliateProductListResponse>(
      this.endpoint,
      this.sanitizeParams(params),
      customHeaders
    );
  }

  /**
   * GET /affiliate/products (Không gửi Cookie/Token) - Kiểm thử bảo mật 401
   */
  async getProductsWithoutAuth(
    params?: AffiliateProductQueryParams
  ): Promise<ApiResponseResult<AffiliateProductListResponse>> {
    return this.createUnauthClient().get<AffiliateProductListResponse>(
      this.endpoint,
      this.sanitizeParams(params)
    );
  }

  /**
   * GET /affiliate/products/{productId} - Lấy chi tiết sản phẩm và các đơn vị tính đủ điều kiện
   */
  async getProductDetail(
    productId: number | string,
    customHeaders?: Record<string, string>
  ): Promise<ApiResponseResult<AffiliateProductDetailResponse>> {
    return this.get<AffiliateProductDetailResponse>(
      `${this.endpoint}/${productId}`,
      undefined,
      customHeaders
    );
  }

  /**
   * GET /affiliate/products/{productId} (Không gửi Cookie/Token) - Kiểm thử bảo mật 401
   */
  async getProductDetailWithoutAuth(
    productId: number | string
  ): Promise<ApiResponseResult<AffiliateProductDetailResponse>> {
    return this.createUnauthClient().get<AffiliateProductDetailResponse>(
      `${this.endpoint}/${productId}`
    );
  }
}

