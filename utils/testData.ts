import { AffiliateOrderQueryParams } from '../models/affiliateOrder.model';

/**
 * Quản lý tập trung dữ liệu kiểm thử (Test Data) cho dự án Affiliate
 */
export const testData = {
  api: {
    affiliateOrders: {
      // TC02: Lọc theo khoảng ngày giờ Việt Nam (YYYY-MM-DD) và giới hạn bản ghi
      dateRangeFilter: {
        from: '2026-09-01',
        to: '2026-09-25',
        limit: 10,
      } as AffiliateOrderQueryParams,

      // TC03: Lọc kết hợp các trạng thái hợp lệ (Enum & Boolean)
      statusFilter: {
        attributionStatus: 'ATTRIBUTED',
        counted: true,
        orderStatus: 'DELIVERED',
        commissionState: 'SETTLED',
      } as AffiliateOrderQueryParams,

      // TC04: Kiểm thử giá trị biên tối đa của limit (maximum: 50)
      maxBoundaryLimit: {
        limit: 50,
      } as AffiliateOrderQueryParams,

      // TC05: Dữ liệu không hợp lệ (Vượt biên limit > 50 và sai Enum) cho Negative Test
      invalidFilter: {
        limit: 51,
        orderStatus: 'INVALID_ORDER_STATUS',
        commissionState: 'UNKNOWN_STATE',
      } as AffiliateOrderQueryParams,
    },
  },
};
