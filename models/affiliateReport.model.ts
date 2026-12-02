/**
 * Định nghĩa Data Models cho nhóm Hoa hồng & Báo cáo thống kê Affiliate
 * - GET /affiliate/commissions/summary (AffiliateCommissionController_summary)
 * - GET /affiliate/commissions/statements (AffiliateCommissionController_statements)
 * - GET /affiliate/reports/summary (AffiliateReportController_summary)
 * - GET /affiliate/reports/links (AffiliateReportController_links)
 */

export type CommissionSummaryQueryParams = {
  month?: string; // YYYY-MM, giờ Việt Nam (VD: 2026-10)
};

export type CommissionStatementsQueryParams = {
  cursor?: string;
  limit?: number; // maximum: 50, default: 20
};

export type ReportSummaryQueryParams = {
  from?: string; // REQUIRED theo Swagger: YYYY-MM-DD, giờ Việt Nam
  to?: string; // REQUIRED theo Swagger: YYYY-MM-DD, giờ Việt Nam
  linkId?: string;
};

export type ReportLinksSort = 'revenue' | 'orders' | 'clicks';

export type ReportLinksQueryParams = {
  from?: string; // REQUIRED theo Swagger: YYYY-MM-DD
  to?: string; // REQUIRED theo Swagger: YYYY-MM-DD
  sort?: ReportLinksSort | string; // default: 'revenue'
  page?: number; // default: 1
  limit?: number; // maximum: 50, default: 20
};

export type StandardApiResponse<T = Record<string, unknown>> = {
  respCode: number;
  respText: string;
  statusCode?: string;
  data?: T;
};

export type StatementPageData = {
  items: Record<string, unknown>[];
  nextCursor: string | null;
  hasMore: boolean;
};

