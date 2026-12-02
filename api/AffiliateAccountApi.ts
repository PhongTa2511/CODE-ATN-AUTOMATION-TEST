import { APIRequestContext } from '@playwright/test';
import { AffiliateApiClient } from '../core/api/AffiliateApiClient';
import { ApiResponseResult } from '../core/api/BaseApiClient';
import { AffiliateMeResponse, AffiliateBanksResponse } from '../models/affiliateAccount.model';

/**
 * Service Object quản lý nhóm API Tài khoản & Ngân hàng Affiliate
 * - GET /affiliate/me (AffiliateProfileController_me)
 * - GET /affiliate/banks (AffiliateKycController_listBanks)
 */
export class AffiliateAccountApi extends AffiliateApiClient {
  constructor(request: APIRequestContext) {
    super(request);
  }

  /**
   * GET /affiliate/me - Lấy thông tin tài khoản Affiliate hiện tại
   */
  async getMe(
    customHeaders?: Record<string, string>
  ): Promise<ApiResponseResult<AffiliateMeResponse>> {
    return this.get<AffiliateMeResponse>('/affiliate/me', undefined, customHeaders);
  }

  /**
   * GET /affiliate/me (Không gửi Cookie/Token) - Kiểm thử bảo mật 401 Unauthorized
   */
  async getMeWithoutAuth(): Promise<ApiResponseResult<AffiliateMeResponse>> {
    return this.createUnauthClient().get<AffiliateMeResponse>('/affiliate/me');
  }

  /**
   * GET /affiliate/me (Cookie sai/không hợp lệ) - Kiểm thử bảo mật 401 Unauthorized
   */
  async getMeWithInvalidToken(
    invalidToken: string = 'invalid.jwt.token'
  ): Promise<ApiResponseResult<AffiliateMeResponse>> {
    return this.createUnauthClient().get<AffiliateMeResponse>('/affiliate/me', undefined, {
      Cookie: `affi_at=${invalidToken}`,
      Authorization: `Bearer ${invalidToken}`,
    });
  }

  /**
   * GET /affiliate/banks - Lấy danh mục ngân hàng nhận tiền hoa hồng
   */
  async getBanks(
    customHeaders?: Record<string, string>
  ): Promise<ApiResponseResult<AffiliateBanksResponse>> {
    return this.get<AffiliateBanksResponse>('/affiliate/banks', undefined, customHeaders);
  }

  /**
   * GET /affiliate/banks (Không gửi Cookie/Token)
   */
  async getBanksWithoutAuth(): Promise<ApiResponseResult<AffiliateBanksResponse>> {
    return this.createUnauthClient().get<AffiliateBanksResponse>('/affiliate/banks');
  }
}

