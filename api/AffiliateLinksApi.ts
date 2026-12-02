import { APIRequestContext } from '@playwright/test';
import { AffiliateApiClient } from '../core/api/AffiliateApiClient';
import { ApiResponseResult } from '../core/api/BaseApiClient';
import {
  AffiliateLinkQueryParams,
  CreateAffiliateLinkPayload,
  UpdateAffiliateLinkStatusPayload,
  AffiliateLinkListResponse,
  AffiliateLinkDetailResponse,
} from '../models/affiliateLink.model';

/**
 * Service Object quản lý nhóm API Link tiếp thị Affiliate
 * - GET /affiliate/links (AffiliateReferralLinkController_list)
 * - POST /affiliate/links (AffiliateReferralLinkController_create)
 * - GET /affiliate/links/{id} (AffiliateReferralLinkController_get)
 * - PATCH /affiliate/links/{id}/status (AffiliateReferralLinkController_updateStatus)
 */
export class AffiliateLinksApi extends AffiliateApiClient {
  private readonly endpoint = '/affiliate/links';

  constructor(request: APIRequestContext) {
    super(request);
  }

  /**
   * GET /affiliate/links - Lấy danh sách link tiếp thị của tài khoản
   */
  async getLinks(
    params?: AffiliateLinkQueryParams,
    customHeaders?: Record<string, string>
  ): Promise<ApiResponseResult<AffiliateLinkListResponse>> {
    return this.get<AffiliateLinkListResponse>(
      this.endpoint,
      this.sanitizeParams(params),
      customHeaders
    );
  }

  /**
   * GET /affiliate/links (Không gửi Cookie/Token) - Kiểm thử bảo mật 401
   */
  async getLinksWithoutAuth(): Promise<ApiResponseResult<AffiliateLinkListResponse>> {
    return this.createUnauthClient().get<AffiliateLinkListResponse>(this.endpoint);
  }

  /**
   * POST /affiliate/links - Tạo mới (hoặc lấy lại) link chia sẻ cho 1 sản phẩm + đơn vị
   * Bắt buộc truyền header `Idempotency-Key` theo đặc tả Swagger
   */
  async createLink(
    payload: Partial<CreateAffiliateLinkPayload>,
    idempotencyKey?: string,
    customHeaders?: Record<string, string>
  ): Promise<ApiResponseResult<AffiliateLinkDetailResponse>> {
    const headers: Record<string, string> = { ...(customHeaders || {}) };
    if (idempotencyKey !== undefined) {
      headers['Idempotency-Key'] = idempotencyKey;
    }
    return this.post<AffiliateLinkDetailResponse>(this.endpoint, payload, headers);
  }

  /**
   * GET /affiliate/links/{id} - Lấy chi tiết 1 link của tài khoản
   */
  async getLinkById(
    id: string,
    customHeaders?: Record<string, string>
  ): Promise<ApiResponseResult<AffiliateLinkDetailResponse>> {
    return this.get<AffiliateLinkDetailResponse>(
      `${this.endpoint}/${id}`,
      undefined,
      customHeaders
    );
  }

  /**
   * PATCH /affiliate/links/{id}/status - Ngừng hoạt động (INACTIVE) hoặc bật lại (ACTIVE) link
   */
  async updateLinkStatus(
    id: string,
    payload: Partial<UpdateAffiliateLinkStatusPayload>,
    customHeaders?: Record<string, string>
  ): Promise<ApiResponseResult<AffiliateLinkDetailResponse>> {
    return this.patch<AffiliateLinkDetailResponse>(
      `${this.endpoint}/${id}/status`,
      payload,
      customHeaders
    );
  }
}

