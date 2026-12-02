import { test, expect } from '../../core/fixtures/baseTest';
import { ApiAssertions } from '../../utils/apiAssertions';

test.describe('RESTful API Automation Tests - Affiliate Account & Banks (/affiliate/me, /affiliate/banks)', () => {
  // =========================================================================
  // NHÓM 1: GET /affiliate/me (Thông tin tài khoản Affiliate)
  // =========================================================================
  test.describe('GET /affiliate/me - Thông tin tài khoản', () => {
    test('TC01: GET /affiliate/me - Lấy thông tin tài khoản hợp lệ thành công (200 OK)', async ({
      affiliateAccountApi,
    }) => {
      const result = await affiliateAccountApi.getMe();

      ApiAssertions.expectStatus(result, 200);
      ApiAssertions.expectJsonContentType(result);
      expect(result.body.respCode).toBe(200);
      expect(result.body.data).toBeDefined();
    });

    test('TC02: GET /affiliate/me - Từ chối truy cập 401 Unauthorized khi không gửi Cookie affi_at (Security Case)', async ({
      affiliateAccountApi,
    }) => {
      const result = await affiliateAccountApi.getMeWithoutAuth();

      ApiAssertions.expectStatus(result, 401);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(401);
    });

    test('TC03: GET /affiliate/me - Từ chối truy cập 401 Unauthorized khi Cookie affi_at không hợp lệ (Security Case)', async ({
      affiliateAccountApi,
    }) => {
      const result = await affiliateAccountApi.getMeWithInvalidToken('invalid.jwt.token.123');

      ApiAssertions.expectStatus(result, 401);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(401);
    });
  });

  // =========================================================================
  // NHÓM 2: GET /affiliate/banks (Danh mục ngân hàng nhận tiền)
  // =========================================================================
  test.describe('GET /affiliate/banks - Danh mục ngân hàng', () => {
    test('TC04: GET /affiliate/banks - Lấy danh sách ngân hàng nhận hoa hồng thành công (200 OK)', async ({
      affiliateAccountApi,
    }) => {
      const result = await affiliateAccountApi.getBanks();

      ApiAssertions.expectStatus(result, 200);
      ApiAssertions.expectJsonContentType(result);
      expect(result.body.respCode).toBe(200);
      expect(result.body.data).toBeDefined();

      const bankList = Array.isArray(result.body.data)
        ? result.body.data
        : result.body.data?.items || [];
      expect(bankList.length).toBeGreaterThan(0);
    });

    test('TC05: GET /affiliate/banks - Từ chối truy cập 401 Unauthorized khi không gửi Cookie affi_at (Security Case)', async ({
      affiliateAccountApi,
    }) => {
      const result = await affiliateAccountApi.getBanksWithoutAuth();

      ApiAssertions.expectStatus(result, 401);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(401);
    });
  });
});

