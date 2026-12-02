/**
 * Định nghĩa Data Models cho nhóm Link tiếp thị Affiliate
 * - GET /affiliate/links (AffiliateReferralLinkController_list)
 * - POST /affiliate/links (AffiliateReferralLinkController_create)
 * - GET /affiliate/links/{id} (AffiliateReferralLinkController_get)
 * - PATCH /affiliate/links/{id}/status (AffiliateReferralLinkController_updateStatus)
 */

export type AffiliateLinkStatus = 'ACTIVE' | 'INACTIVE';

export type AffiliateLinkQueryParams = {
  cursor?: string;
  limit?: number; // maximum: 50, default: 20
  status?: AffiliateLinkStatus | string;
};

/**
 * Payload tạo mới link (CreateAffiliateLinkDto)
 */
export type CreateAffiliateLinkPayload = {
  productId: number;
  unitId: number;
  expectedPolicyVersionId: string;
  expectedAccountVersion: number;
};

/**
 * Payload cập nhật trạng thái link (UpdateAffiliateLinkStatusDto)
 */
export type UpdateAffiliateLinkStatusPayload = {
  status: AffiliateLinkStatus | string;
  expectedVersion: number;
  expectedAccountVersion: number;
  reason?: string; // maxLength: 500
};

export type AffiliateLinkItem = {
  id?: string;
  code?: string;
  url?: string;
  productId?: number;
  unitId?: number;
  status?: AffiliateLinkStatus;
  version?: number;
  [key: string]: unknown;
};

export type AffiliateLinkPageData = {
  items: AffiliateLinkItem[];
  nextCursor: string | null;
  hasMore: boolean;
};

export type AffiliateLinkListResponse = {
  respCode: number;
  respText: string;
  statusCode?: string;
  data?: AffiliateLinkPageData;
};

export type AffiliateLinkDetailResponse = {
  respCode: number;
  respText: string;
  statusCode?: string;
  data?: AffiliateLinkItem;
};

