/**
 * Định nghĩa Data Models cho nhóm Sản phẩm Affiliate
 * - GET /affiliate/products (AffiliateProductController_list)
 * - GET /affiliate/products/{productId} (AffiliateProductController_detail)
 */

export type AffiliateProductSort = 'rate_desc' | 'rate_asc';

export type AffiliateProductQueryParams = {
  q?: string; // maxLength: 100
  categoryId?: number;
  sort?: AffiliateProductSort | string;
  minRatePercent?: number; // 0..100
  maxRatePercent?: number; // 0..100
  cursor?: string;
  limit?: number; // maximum: 50, default: 20
};

export type AffiliateProductUnit = {
  unitId?: number;
  unitName?: string;
  ratePercent?: number;
  policyVersionId?: string;
  [key: string]: unknown;
};

export type AffiliateProductItem = {
  productId?: number;
  id?: number;
  name?: string;
  units?: AffiliateProductUnit[];
  [key: string]: unknown;
};

export type AffiliateProductPageData = {
  items: AffiliateProductItem[];
  nextCursor: string | null;
  hasMore: boolean;
};

export type AffiliateProductListResponse = {
  respCode: number;
  respText: string;
  statusCode?: string;
  data?: AffiliateProductPageData;
};

export type AffiliateProductDetailResponse = {
  respCode: number;
  respText: string;
  statusCode?: string;
  data?: AffiliateProductItem;
};

