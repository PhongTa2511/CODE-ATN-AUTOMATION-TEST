import { test, expect } from '../../core/fixtures/baseTest';
import { ApiAssertions } from '../../utils/apiAssertions';
import { testData } from '../../utils/testData';
import { AffiliateProductItem, AffiliateProductListResponse } from '../../models/affiliateProduct.model';

function extractProductItems(body: AffiliateProductListResponse): AffiliateProductItem[] {
  if (body?.data && Array.isArray(body.data.items)) {
    return body.data.items;
  }
  return [];
}

test.describe('RESTful API Automation Tests - Affiliate Products (/affiliate/products)', () => {
  const productData = testData.api.affiliateProducts;

  // =========================================================================
  // NHÓM 1: GET /affiliate/products (Danh sách sản phẩm đủ điều kiện tạo link)
  // =========================================================================
  test.describe('GET /affiliate/products - Danh sách sản phẩm', () => {
    test('TC01: GET /affiliate/products - Lấy danh sách sản phẩm mặc định thành công (200 OK)', async ({
      affiliateProductsApi,
    }) => {
      const result = await affiliateProductsApi.getProducts();

      ApiAssertions.expectStatus(result, 200);
      ApiAssertions.expectJsonContentType(result);
      expect(result.body.respCode).toBe(200);
      expect(Array.isArray(result.body.data?.items)).toBeTruthy();

      const items = extractProductItems(result.body);
      expect(items.length).toBeLessThanOrEqual(20); // default limit = 20
    });

    test('TC02: GET /affiliate/products - Lọc theo khoảng % hoa hồng và sắp xếp rate_desc (200 OK)', async ({
      affiliateProductsApi,
    }) => {
      const result = await affiliateProductsApi.getProducts(productData.searchAndSortFilter);

      ApiAssertions.expectStatus(result, 200);
      ApiAssertions.expectJsonContentType(result);
      expect(result.body.respCode).toBe(200);

      const items = extractProductItems(result.body);
      expect(items.length).toBeLessThanOrEqual(productData.searchAndSortFilter.limit!);
    });

    test('TC03: GET /affiliate/products - Tìm kiếm sản phẩm theo từ khóa q và giới hạn limit (200 OK)', async ({
      affiliateProductsApi,
    }) => {
      const result = await affiliateProductsApi.getProducts(productData.keywordSearch);

      ApiAssertions.expectStatus(result, 200);
      ApiAssertions.expectJsonContentType(result);
      expect(result.body.respCode).toBe(200);

      const items = extractProductItems(result.body);
      expect(items.length).toBeLessThanOrEqual(productData.keywordSearch.limit!);
    });

    test('TC04: GET /affiliate/products - Kiểm thử giá trị biên tối đa với limit=50 (200 OK)', async ({
      affiliateProductsApi,
    }) => {
      const result = await affiliateProductsApi.getProducts(productData.maxBoundaryLimit);

      ApiAssertions.expectStatus(result, 200);
      ApiAssertions.expectJsonContentType(result);
      expect(result.body.respCode).toBe(200);

      const items = extractProductItems(result.body);
      expect(items.length).toBeLessThanOrEqual(50);
    });

    test('TC05: GET /affiliate/products - Báo lỗi 400 Bad Request khi limit > 50, sai sort hoặc % hoa hồng ngoài [0..100] (Negative Case)', async ({
      affiliateProductsApi,
    }) => {
      const result = await affiliateProductsApi.getProducts(productData.invalidFilter);

      ApiAssertions.expectStatus(result, 400);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(400);
    });

    test('TC06: GET /affiliate/products - Từ chối truy cập 401 Unauthorized khi không gửi Cookie affi_at (Security Case)', async ({
      affiliateProductsApi,
    }) => {
      const result = await affiliateProductsApi.getProductsWithoutAuth();

      ApiAssertions.expectStatus(result, 401);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(401);
    });
  });

  // =========================================================================
  // NHÓM 2: GET /affiliate/products/{productId} (Chi tiết một sản phẩm)
  // =========================================================================
  test.describe('GET /affiliate/products/{productId} - Chi tiết sản phẩm', () => {
    test('TC07: GET /affiliate/products/{productId} - Lấy chi tiết sản phẩm từ ID thực tế (API Chaining - 200 OK)', async ({
      affiliateProductsApi,
    }) => {
      const listResult = await affiliateProductsApi.getProducts({ limit: 1 });
      ApiAssertions.expectStatus(listResult, 200);

      const items = extractProductItems(listResult.body);
      const firstId = items[0]?.productId ?? items[0]?.id;
      test.skip(!firstId, 'Hệ thống hiện không có sản phẩm affiliate nào để kiểm thử chi tiết');

      const detailResult = await affiliateProductsApi.getProductDetail(firstId!);

      ApiAssertions.expectStatus(detailResult, 200);
      ApiAssertions.expectJsonContentType(detailResult);
      expect(detailResult.body.respCode).toBe(200);
      expect(detailResult.body.data).toBeDefined();
    });

    test('TC08: GET /affiliate/products/{productId} - Báo lỗi 404 Not Found khi productId không tồn tại (Negative Case)', async ({
      affiliateProductsApi,
    }) => {
      const result = await affiliateProductsApi.getProductDetail(productData.nonExistentProductId);

      ApiAssertions.expectStatus(result, 404);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(404);
    });

    test('TC09: GET /affiliate/products/{productId} - Báo lỗi 400 Bad Request khi truyền productId không phải số (Negative Format)', async ({
      affiliateProductsApi,
    }) => {
      const result = await affiliateProductsApi.getProductDetail(
        productData.invalidProductIdFormat
      );

      ApiAssertions.expectStatus(result, 400);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(400);
    });
  });
});

