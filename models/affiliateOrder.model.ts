/**
 * Định nghĩa Data Models (TypeScript Types & Enums) cho nhóm API Affiliate Orders
 * - GET /affiliate/orders (OperationId: AffiliateOrderController_list)
 * - GET /affiliate/orders/{id} (OperationId: AffiliateOrderController_get)
 */

export type AttributionStatus = 'ATTRIBUTED' | 'EXCLUDED';

export type OrderStatus =
  | 'WAITING_CONFIRMATION'
  | 'WAITING_PICKUP'
  | 'WAITING_DELIVERY'
  | 'DELIVERED'
  | 'RETURNED'
  | 'CANCELLED';

export type CommissionState =
  | 'SETTLED'
  | 'NOT_ELIGIBLE'
  | 'EXPIRED'
  | 'DATA_INCOMPLETE'
  | 'ON_HOLD'
  | 'PENDING_DELIVERY'
  | 'AWAITING_SETTLEMENT';

/**
 * Tham số truy vấn (Query Parameters) của GET /affiliate/orders
 */
export type AffiliateOrderQueryParams = {
  cursor?: string;
  limit?: number; // maximum: 50, default: 20
  from?: string; // YYYY-MM-DD, giờ Việt Nam
  to?: string; // YYYY-MM-DD, giờ Việt Nam, gồm cả ngày này
  attributionStatus?: AttributionStatus | string;
  counted?: boolean;
  orderStatus?: OrderStatus | string;
  linkId?: string;
  commissionState?: CommissionState | string;
};

/**
 * Cấu trúc 1 đơn hàng Affiliate trong danh sách hoặc chi tiết trả về
 */
export type AffiliateOrderItem = {
  id?: string;
  orderCode?: string;
  linkId?: string;
  attributionStatus?: AttributionStatus;
  counted?: boolean;
  orderStatus?: OrderStatus;
  commissionState?: CommissionState;
  createdAt?: string;
  [key: string]: unknown;
};

/**
 * Cấu trúc chuẩn của gói dữ liệu phân trang (Cursor Pagination) trong trường `data`
 */
export type AffiliateOrderPageData = {
  items: AffiliateOrderItem[];
  nextCursor: string | null;
  hasMore: boolean;
};

/**
 * Cấu trúc Response chuẩn của GET /affiliate/orders
 */
export type AffiliateOrderListResponse = {
  respCode: number;
  respText: string;
  statusCode?: string;
  data?: AffiliateOrderPageData;
};

/**
 * Cấu trúc Response chuẩn của GET /affiliate/orders/{id}
 */
export type AffiliateOrderDetailResponse = {
  respCode: number;
  respText: string;
  statusCode?: string;
  data?: AffiliateOrderItem;
};
