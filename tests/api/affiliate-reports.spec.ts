import { test, expect } from '../../core/fixtures/baseTest';
import { ApiAssertions } from '../../utils/apiAssertions';
import { testData } from '../../utils/testData';

test.describe('RESTful API Automation Tests - Commissions & Reports (/affiliate/commissions/*, /affiliate/reports/*)', () => {
  const reportData = testData.api.affiliateReports;

  // =========================================================================
  // NHÓM 1: GET /affiliate/commissions/summary (Tổng quan hoa hồng theo tháng)
  // =========================================================================
  test.describe('GET /affiliate/commissions/summary - Tổng quan hoa hồng', () => {
    test('TC01: GET /affiliate/commissions/summary - Lấy tổng quan hoa hồng tháng hiện tại mặc định (200 OK)', async ({
      affiliateReportsApi,
    }) => {
      const result = await affiliateReportsApi.getCommissionSummary();

      ApiAssertions.expectStatus(result, 200);
      ApiAssertions.expectJsonContentType(result);
      expect(result.body.respCode).toBe(200);
      expect(result.body.data).toBeDefined();
    });

    test('TC02: GET /affiliate/commissions/summary - Lọc tổng quan hoa hồng theo tháng hợp lệ YYYY-MM (200 OK)', async ({
      affiliateReportsApi,
    }) => {
      const result = await affiliateReportsApi.getCommissionSummary(
        reportData.commissionValidMonth
      );

      ApiAssertions.expectStatus(result, 200);
      ApiAssertions.expectJsonContentType(result);
      expect(result.body.respCode).toBe(200);
      expect(result.body.data).toBeDefined();
    });

    test('TC03: GET /affiliate/commissions/summary - Báo lỗi 400 Bad Request khi truyền sai định dạng tháng month (Negative Case)', async ({
      affiliateReportsApi,
    }) => {
      const result = await affiliateReportsApi.getCommissionSummary(
        reportData.commissionInvalidMonth
      );

      ApiAssertions.expectStatus(result, 400);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(400);
    });

    test('TC04: GET /affiliate/commissions/summary - Từ chối truy cập 401 Unauthorized khi không gửi Cookie affi_at (Security Case)', async ({
      affiliateReportsApi,
    }) => {
      const result = await affiliateReportsApi.getCommissionSummaryWithoutAuth();

      ApiAssertions.expectStatus(result, 401);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(401);
    });
  });

  // =========================================================================
  // NHÓM 2: GET /affiliate/commissions/statements (Bảng sao kê hoa hồng đã chốt)
  // =========================================================================
  test.describe('GET /affiliate/commissions/statements - Sao kê hoa hồng', () => {
    test('TC05: GET /affiliate/commissions/statements - Lấy danh sách bảng hoa hồng mặc định thành công (200 OK)', async ({
      affiliateReportsApi,
    }) => {
      const result = await affiliateReportsApi.getCommissionStatements();

      ApiAssertions.expectStatus(result, 200);
      ApiAssertions.expectJsonContentType(result);
      expect(result.body.respCode).toBe(200);
      expect(Array.isArray(result.body.data?.items)).toBeTruthy();
      expect((result.body.data?.items || []).length).toBeLessThanOrEqual(20);
    });

    test('TC06: GET /affiliate/commissions/statements - Kiểm thử giá trị biên tối đa với limit=50 (200 OK)', async ({
      affiliateReportsApi,
    }) => {
      const result = await affiliateReportsApi.getCommissionStatements(
        reportData.statementsMaxBoundary
      );

      ApiAssertions.expectStatus(result, 200);
      ApiAssertions.expectJsonContentType(result);
      expect(result.body.respCode).toBe(200);
      expect((result.body.data?.items || []).length).toBeLessThanOrEqual(50);
    });

    test('TC07: GET /affiliate/commissions/statements - Báo lỗi 400 Bad Request khi limit > 50 (Negative Boundary)', async ({
      affiliateReportsApi,
    }) => {
      const result = await affiliateReportsApi.getCommissionStatements(
        reportData.statementsInvalidLimit
      );

      ApiAssertions.expectStatus(result, 400);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(400);
    });
  });

  // =========================================================================
  // NHÓM 3: GET /affiliate/reports/summary (Thống kê tổng click / đơn / doanh thu)
  // =========================================================================
  test.describe('GET /affiliate/reports/summary - Báo cáo tổng quan', () => {
    test('TC08: GET /affiliate/reports/summary - Lấy thống kê báo cáo theo khoảng ngày (chuỗi theo ngày - 200 OK)', async ({
      affiliateReportsApi,
    }) => {
      const result = await affiliateReportsApi.getReportSummary(reportData.reportValidRange);

      ApiAssertions.expectStatus(result, 200);
      ApiAssertions.expectJsonContentType(result);
      expect(result.body.respCode).toBe(200);
      expect(result.body.data).toBeDefined();
    });

    test('TC09: GET /affiliate/reports/summary - Lấy thống kê trong cùng 1 ngày from=to (chuỗi theo giờ - 200 OK)', async ({
      affiliateReportsApi,
    }) => {
      const result = await affiliateReportsApi.getReportSummary(reportData.reportSameDayRange);

      ApiAssertions.expectStatus(result, 200);
      ApiAssertions.expectJsonContentType(result);
      expect(result.body.respCode).toBe(200);
      expect(result.body.data).toBeDefined();
    });

    test('TC10: GET /affiliate/reports/summary - Báo lỗi 400 Bad Request khi thiếu tham số bắt buộc from và to (Negative Required)', async ({
      affiliateReportsApi,
    }) => {
      const result = await affiliateReportsApi.getReportSummary();

      ApiAssertions.expectStatus(result, 400);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(400);
    });

    test('TC11: GET /affiliate/reports/summary - Từ chối truy cập 401 Unauthorized khi không gửi Cookie affi_at (Security Case)', async ({
      affiliateReportsApi,
    }) => {
      const result = await affiliateReportsApi.getReportSummaryWithoutAuth(
        reportData.reportValidRange
      );

      ApiAssertions.expectStatus(result, 401);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(401);
    });
  });

  // =========================================================================
  // NHÓM 4: GET /affiliate/reports/links (Thống kê theo từng link tiếp thị)
  // =========================================================================
  test.describe('GET /affiliate/reports/links - Báo cáo theo từng link', () => {
    test('TC12: GET /affiliate/reports/links - Lấy báo cáo hiệu quả từng link sắp xếp theo clicks (200 OK)', async ({
      affiliateReportsApi,
    }) => {
      const result = await affiliateReportsApi.getReportLinks(reportData.reportLinksValid);

      ApiAssertions.expectStatus(result, 200);
      ApiAssertions.expectJsonContentType(result);
      expect(result.body.respCode).toBe(200);
      expect(result.body.data).toBeDefined();
    });

    test('TC13: GET /affiliate/reports/links - Báo lỗi 400 Bad Request khi truyền sai Enum sort và limit > 50 (Negative Case)', async ({
      affiliateReportsApi,
    }) => {
      const result = await affiliateReportsApi.getReportLinks(reportData.reportLinksInvalid);

      ApiAssertions.expectStatus(result, 400);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(400);
    });
  });
});

