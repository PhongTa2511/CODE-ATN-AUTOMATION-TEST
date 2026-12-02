import { APIRequestContext } from '@playwright/test';
import { AffiliateApiClient } from '../core/api/AffiliateApiClient';
import { ApiResponseResult } from '../core/api/BaseApiClient';
import {
  CommissionSummaryQueryParams,
  CommissionStatementsQueryParams,
  ReportSummaryQueryParams,
  ReportLinksQueryParams,
  StandardApiResponse,
  StatementPageData,
} from '../models/affiliateReport.model';

/**
 * Service Object quản lý nhóm API Hoa hồng & Báo cáo thống kê Affiliate
 * - GET /affiliate/commissions/summary (AffiliateCommissionController_summary)
 * - GET /affiliate/commissions/statements (AffiliateCommissionController_statements)
 * - GET /affiliate/reports/summary (AffiliateReportController_summary)
 * - GET /affiliate/reports/links (AffiliateReportController_links)
 */
export class AffiliateReportsApi extends AffiliateApiClient {
  constructor(request: APIRequestContext) {
    super(request);
  }

  /**
   * GET /affiliate/commissions/summary - Tổng quan hoa hồng theo tháng (YYYY-MM)
   */
  async getCommissionSummary(
    params?: CommissionSummaryQueryParams
  ): Promise<ApiResponseResult<StandardApiResponse>> {
    return this.get<StandardApiResponse>(
      '/affiliate/commissions/summary',
      this.sanitizeParams(params)
    );
  }

  async getCommissionSummaryWithoutAuth(): Promise<ApiResponseResult<StandardApiResponse>> {
    return this.createUnauthClient().get<StandardApiResponse>('/affiliate/commissions/summary');
  }

  /**
   * GET /affiliate/commissions/statements - Danh sách bảng hoa hồng đã chốt (mới nhất trước)
   */
  async getCommissionStatements(
    params?: CommissionStatementsQueryParams
  ): Promise<ApiResponseResult<StandardApiResponse<StatementPageData>>> {
    return this.get<StandardApiResponse<StatementPageData>>(
      '/affiliate/commissions/statements',
      this.sanitizeParams(params)
    );
  }

  /**
   * GET /affiliate/reports/summary - Tổng click / đơn / doanh thu và chuỗi biểu đồ (from, to bắt buộc)
   */
  async getReportSummary(
    params?: ReportSummaryQueryParams
  ): Promise<ApiResponseResult<StandardApiResponse>> {
    return this.get<StandardApiResponse>('/affiliate/reports/summary', this.sanitizeParams(params));
  }

  async getReportSummaryWithoutAuth(
    params?: ReportSummaryQueryParams
  ): Promise<ApiResponseResult<StandardApiResponse>> {
    return this.createUnauthClient().get<StandardApiResponse>(
      '/affiliate/reports/summary',
      this.sanitizeParams(params)
    );
  }

  /**
   * GET /affiliate/reports/links - Thống kê click / đơn / doanh thu theo từng link (from, to bắt buộc)
   */
  async getReportLinks(
    params?: ReportLinksQueryParams
  ): Promise<ApiResponseResult<StandardApiResponse>> {
    return this.get<StandardApiResponse>('/affiliate/reports/links', this.sanitizeParams(params));
  }
}

