import { AffiliateOrderQueryParams } from '../models/affiliateOrder.model';
import { AffiliateProductQueryParams } from '../models/affiliateProduct.model';
import { AffiliateLinkQueryParams } from '../models/affiliateLink.model';
import {
  CommissionSummaryQueryParams,
  CommissionStatementsQueryParams,
  ReportSummaryQueryParams,
  ReportLinksQueryParams,
} from '../models/affiliateReport.model';

/**
 * Quản lý tập trung dữ liệu kiểm thử (Test Data) cho toàn bộ hệ thống Affiliate
 */
export const testData = {
  api: {
    // 1. Nhóm Đơn hàng (/affiliate/orders)
    affiliateOrders: {
      dateRangeFilter: {
        from: '2026-09-01',
        to: '2026-09-25',
        limit: 10,
      } as AffiliateOrderQueryParams,

      statusFilter: {
        attributionStatus: 'ATTRIBUTED',
        counted: true,
        orderStatus: 'DELIVERED',
        commissionState: 'SETTLED',
      } as AffiliateOrderQueryParams,

      maxBoundaryLimit: {
        limit: 50,
      } as AffiliateOrderQueryParams,

      invalidFilter: {
        limit: 51,
        orderStatus: 'INVALID_ORDER_STATUS',
        commissionState: 'UNKNOWN_STATE',
      } as AffiliateOrderQueryParams,

      invalidDateRangeFilter: {
        from: '01-09-2026',
        to: '25-09-2026',
      } as AffiliateOrderQueryParams,

      invalidLowerLimit: {
        limit: 0,
      } as AffiliateOrderQueryParams,

      nonExistentOrderId: '00000000-0000-0000-0000-000000000000',
    },

    // 2. Nhóm Sản phẩm (/affiliate/products)
    affiliateProducts: {
      searchAndSortFilter: {
        sort: 'rate_desc',
        minRatePercent: 0,
        maxRatePercent: 100,
        limit: 10,
      } as AffiliateProductQueryParams,

      keywordSearch: {
        q: 'a',
        limit: 5,
      } as AffiliateProductQueryParams,

      maxBoundaryLimit: {
        limit: 50,
      } as AffiliateProductQueryParams,

      invalidFilter: {
        limit: 51,
        sort: 'INVALID_SORT',
        minRatePercent: -5,
        maxRatePercent: 150,
      } as AffiliateProductQueryParams,

      nonExistentProductId: 999999999,
      invalidProductIdFormat: 'abc-invalid-id',
    },

    // 3. Nhóm Link tiếp thị (/affiliate/links)
    affiliateLinks: {
      activeFilter: {
        status: 'ACTIVE',
        limit: 10,
      } as AffiliateLinkQueryParams,

      maxBoundaryLimit: {
        limit: 50,
      } as AffiliateLinkQueryParams,

      invalidListFilter: {
        limit: 51,
        status: 'INVALID_LINK_STATUS',
      } as AffiliateLinkQueryParams,

      invalidCreatePayload: {
        productId: -1,
        unitId: -1,
      },

      invalidStatusPayload: {
        status: 'DELETED_INVALID',
        expectedVersion: 1,
        expectedAccountVersion: 0,
      },

      nonExistentLinkId: '00000000-0000-0000-0000-000000000000',
    },

    // 4. Nhóm Hoa hồng & Báo cáo thống kê (/affiliate/commissions/* & /affiliate/reports/*)
    affiliateReports: {
      commissionValidMonth: {
        month: '2026-10',
      } as CommissionSummaryQueryParams,

      commissionInvalidMonth: {
        month: '10-2026', // Sai định dạng chuẩn YYYY-MM
      } as CommissionSummaryQueryParams,

      statementsMaxBoundary: {
        limit: 50,
      } as CommissionStatementsQueryParams,

      statementsInvalidLimit: {
        limit: 51,
      } as CommissionStatementsQueryParams,

      reportValidRange: {
        from: '2026-09-01',
        to: '2026-09-25',
      } as ReportSummaryQueryParams,

      reportSameDayRange: {
        from: '2026-09-25',
        to: '2026-09-25', // Theo Swagger: trả chuỗi biểu đồ theo giờ khi from = to
      } as ReportSummaryQueryParams,

      reportLinksValid: {
        from: '2026-09-01',
        to: '2026-09-25',
        sort: 'clicks',
        page: 1,
        limit: 10,
      } as ReportLinksQueryParams,

      reportLinksInvalid: {
        from: '2026-09-01',
        to: '2026-09-25',
        sort: 'invalid_sort_field',
        limit: 51,
      } as ReportLinksQueryParams,
    },
  },
};
