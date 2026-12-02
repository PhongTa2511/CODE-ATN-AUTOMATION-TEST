import { test, expect } from '../../core/fixtures/baseTest';
import { ApiAssertions } from '../../utils/apiAssertions';
import { testData } from '../../utils/testData';
import { AffiliateLinkItem, AffiliateLinkListResponse } from '../../models/affiliateLink.model';

function extractLinkItems(body: AffiliateLinkListResponse): AffiliateLinkItem[] {
  if (body?.data && Array.isArray(body.data.items)) {
    return body.data.items;
  }
  return [];
}

test.describe('RESTful API Automation Tests - Affiliate Links (/affiliate/links)', () => {
  const linkData = testData.api.affiliateLinks;

  // =========================================================================
  // NHÓM 1: GET /affiliate/links (Danh sách link tiếp thị)
  // =========================================================================
  test.describe('GET /affiliate/links - Danh sách link tiếp thị', () => {
    test('TC01: GET /affiliate/links - Lấy danh sách link mặc định thành công (200 OK)', async ({
      affiliateLinksApi,
    }) => {
      const result = await affiliateLinksApi.getLinks();

      ApiAssertions.expectStatus(result, 200);
      ApiAssertions.expectJsonContentType(result);
      expect(result.body.respCode).toBe(200);
      expect(Array.isArray(result.body.data?.items)).toBeTruthy();

      const items = extractLinkItems(result.body);
      expect(items.length).toBeLessThanOrEqual(20);
    });

    test('TC02: GET /affiliate/links - Lọc danh sách link theo trạng thái ACTIVE và limit=10 (200 OK)', async ({
      affiliateLinksApi,
    }) => {
      const result = await affiliateLinksApi.getLinks(linkData.activeFilter);

      ApiAssertions.expectStatus(result, 200);
      ApiAssertions.expectJsonContentType(result);
      expect(result.body.respCode).toBe(200);

      const items = extractLinkItems(result.body);
      expect(items.length).toBeLessThanOrEqual(linkData.activeFilter.limit!);
      for (const link of items) {
        if (link.status !== undefined) {
          expect(link.status).toBe('ACTIVE');
        }
      }
    });

    test('TC03: GET /affiliate/links - Kiểm thử giá trị biên tối đa với limit=50 (200 OK)', async ({
      affiliateLinksApi,
    }) => {
      const result = await affiliateLinksApi.getLinks(linkData.maxBoundaryLimit);

      ApiAssertions.expectStatus(result, 200);
      ApiAssertions.expectJsonContentType(result);
      expect(result.body.respCode).toBe(200);

      const items = extractLinkItems(result.body);
      expect(items.length).toBeLessThanOrEqual(50);
    });

    test('TC04: GET /affiliate/links - Báo lỗi 400 Bad Request khi limit > 50 hoặc sai Enum status (Negative Case)', async ({
      affiliateLinksApi,
    }) => {
      const result = await affiliateLinksApi.getLinks(linkData.invalidListFilter);

      ApiAssertions.expectStatus(result, 400);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(400);
    });

    test('TC05: GET /affiliate/links - Từ chối truy cập 401 Unauthorized khi không gửi Cookie affi_at (Security Case)', async ({
      affiliateLinksApi,
    }) => {
      const result = await affiliateLinksApi.getLinksWithoutAuth();

      ApiAssertions.expectStatus(result, 401);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(401);
    });
  });

  // =========================================================================
  // NHÓM 2: POST /affiliate/links (Tạo link chia sẻ cho sản phẩm + đơn vị)
  // =========================================================================
  test.describe('POST /affiliate/links - Tạo mới link tiếp thị', () => {
    test('TC06: POST /affiliate/links - Báo lỗi 400 Bad Request khi thiếu header bắt buộc Idempotency-Key (Negative Header)', async ({
      affiliateLinksApi,
    }) => {
      const result = await affiliateLinksApi.createLink(linkData.invalidCreatePayload, undefined);

      ApiAssertions.expectStatus(result, 400);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
    });

    test('TC07: POST /affiliate/links - Báo lỗi 400 Bad Request khi thiếu trường bắt buộc trong Payload (Negative Body)', async ({
      affiliateLinksApi,
    }) => {
      const idempotencyKey = `test-invalid-${Date.now()}`;
      const result = await affiliateLinksApi.createLink(
        linkData.invalidCreatePayload,
        idempotencyKey
      );

      ApiAssertions.expectStatus(result, 400);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(400);
    });

    test('TC08: POST /affiliate/links - Tạo (hoặc lấy lại) link tiếp thị từ sản phẩm thực tế (API Chaining - 201 Created)', async ({
      affiliateAccountApi,
      affiliateProductsApi,
      affiliateLinksApi,
    }) => {
      // Bước 1: Lấy accountVersion hiện tại từ GET /affiliate/me
      const meResult = await affiliateAccountApi.getMe();
      ApiAssertions.expectStatus(meResult, 200);
      const accountVersion = meResult.body.data?.accountVersion ?? 0;

      // Bước 2: Lấy 1 sản phẩm hợp lệ từ GET /affiliate/products -> GET /affiliate/products/{id}
      const listResult = await affiliateProductsApi.getProducts({ limit: 1 });
      ApiAssertions.expectStatus(listResult, 200);
      const firstProduct = listResult.body.data?.items?.[0];
      const productId = firstProduct?.productId ?? firstProduct?.id;
      test.skip(!productId, 'Không có sản phẩm affiliate hợp lệ để chạy API Chaining tạo link');

      const detailResult = await affiliateProductsApi.getProductDetail(productId!);
      ApiAssertions.expectStatus(detailResult, 200);
      const firstUnit = detailResult.body.data?.units?.[0];
      test.skip(
        !firstUnit?.unitId || !firstUnit?.policyVersionId,
        'Sản phẩm chưa có đơn vị tính hoặc policyVersionId đủ điều kiện tạo link'
      );

      // Bước 3: Gọi POST /affiliate/links kèm Idempotency-Key duy nhất
      const idempotencyKey = `test-create-link-${Date.now()}`;
      const createResult = await affiliateLinksApi.createLink(
        {
          productId: productId!,
          unitId: firstUnit!.unitId!,
          expectedPolicyVersionId: firstUnit!.policyVersionId!,
          expectedAccountVersion: accountVersion,
        },
        idempotencyKey
      );

      expect([200, 201]).toContain(createResult.status);
      ApiAssertions.expectJsonContentType(createResult);
      expect(createResult.body.data).toBeDefined();
    });
  });

  // =========================================================================
  // NHÓM 3: GET /affiliate/links/{id} & PATCH /affiliate/links/{id}/status
  // =========================================================================
  test.describe('GET /affiliate/links/{id} & PATCH /status - Chi tiết và cập nhật trạng thái link', () => {
    test('TC09: GET /affiliate/links/{id} - Lấy chi tiết link thành công từ ID thực tế (API Chaining - 200 OK)', async ({
      affiliateLinksApi,
    }) => {
      const listResult = await affiliateLinksApi.getLinks({ limit: 1 });
      ApiAssertions.expectStatus(listResult, 200);

      const items = extractLinkItems(listResult.body);
      test.skip(items.length === 0 || !items[0].id, 'Tài khoản hiện chưa có link nào để kiểm thử chi tiết');

      const linkId = items[0].id!;
      const detailResult = await affiliateLinksApi.getLinkById(linkId);

      ApiAssertions.expectStatus(detailResult, 200);
      ApiAssertions.expectJsonContentType(detailResult);
      expect(detailResult.body.respCode).toBe(200);
      expect(detailResult.body.data?.id).toBe(linkId);
    });

    test('TC10: GET /affiliate/links/{id} - Báo lỗi 404 Not Found khi ID link không tồn tại (Negative Case)', async ({
      affiliateLinksApi,
    }) => {
      const result = await affiliateLinksApi.getLinkById(linkData.nonExistentLinkId);

      ApiAssertions.expectStatus(result, 404);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(404);
    });

    test('TC11: PATCH /affiliate/links/{id}/status - Báo lỗi 400 Bad Request khi truyền sai Enum trạng thái status (Negative Case)', async ({
      affiliateLinksApi,
    }) => {
      const result = await affiliateLinksApi.updateLinkStatus(
        linkData.nonExistentLinkId,
        linkData.invalidStatusPayload
      );

      ApiAssertions.expectStatus(result, 400);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(400);
    });
  });
});

