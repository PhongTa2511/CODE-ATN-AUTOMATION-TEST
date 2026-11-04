import { test, expect } from '../../core/fixtures/baseTest';
import { ApiAssertions } from '../../utils/apiAssertions';
import { testData } from '../../utils/testData';
import { AffiliateOrderItem, AffiliateOrderListResponse } from '../../models/affiliateOrder.model';

/**
 * Hàm trợ giúp trích xuất mảng danh sách đơn hàng từ body trả về ({ data: { items: [...] } })
 */
function extractOrderItems(body: AffiliateOrderListResponse): AffiliateOrderItem[] {
  if (body?.data && Array.isArray(body.data.items)) {
    return body.data.items;
  }
  return [];
}

test.describe('RESTful API Automation Tests - Affiliate Orders (GET /affiliate/orders)', () => {
  const filterData = testData.api.affiliateOrders;

  // Test Case 1: Kiểm thử gọi API không truyền tham số (Sử dụng giá trị mặc định default limit = 20)
  test('TC01: GET /affiliate/orders - Lấy danh sách đơn hàng mặc định thành công (200 OK)', async ({
    affiliateOrdersApi,
  }) => {
    const result = await affiliateOrdersApi.getOrders();

    // Kiểm tra HTTP Status 200, thời gian phản hồi SLA và định dạng JSON
    ApiAssertions.expectStatus(result, 200);
    ApiAssertions.expectJsonContentType(result);

    // Kiểm tra cấu trúc Response chuẩn của hệ thống
    expect(result.body.respCode).toBe(200);
    expect(result.body.data).toBeDefined();
    expect(Array.isArray(result.body.data?.items)).toBeTruthy();
    expect(typeof result.body.data?.hasMore).toBe('boolean');

    const items = extractOrderItems(result.body);
    // Theo đặc tả schema: limit mặc định là 20 nên số bản ghi trả về không vượt quá 20
    expect(items.length).toBeLessThanOrEqual(20);
  });

  // Test Case 2: Kiểm thử lọc đơn hàng theo khoảng thời gian (from, to định dạng YYYY-MM-DD) và limit
  test('TC02: GET /affiliate/orders - Lọc đơn hàng theo khoảng thời gian (from, to) và giới hạn limit (200 OK)', async ({
    affiliateOrdersApi,
  }) => {
    const result = await affiliateOrdersApi.getOrders(filterData.dateRangeFilter);

    ApiAssertions.expectStatus(result, 200);
    ApiAssertions.expectJsonContentType(result);
    expect(result.body.respCode).toBe(200);

    const items = extractOrderItems(result.body);
    expect(items.length).toBeLessThanOrEqual(filterData.dateRangeFilter.limit!);
  });

  // Test Case 3: Kiểm thử lọc kết hợp các trường Enum (attributionStatus, orderStatus, commissionState) & Boolean (counted)
  test('TC03: GET /affiliate/orders - Lọc đơn hàng kết hợp theo trạng thái đơn, hoa hồng và ghi nhận (200 OK)', async ({
    affiliateOrdersApi,
  }) => {
    const result = await affiliateOrdersApi.getOrders(filterData.statusFilter);

    ApiAssertions.expectStatus(result, 200);
    ApiAssertions.expectJsonContentType(result);
    expect(result.body.respCode).toBe(200);

    const items = extractOrderItems(result.body);
    // Nếu có dữ liệu trả về, kiểm tra các bản ghi phải khớp với điều kiện lọc đã truyền
    for (const order of items) {
      if (order.attributionStatus !== undefined) {
        expect(order.attributionStatus).toBe(filterData.statusFilter.attributionStatus);
      }
      if (order.counted !== undefined) {
        expect(order.counted).toBe(filterData.statusFilter.counted);
      }
      if (order.orderStatus !== undefined) {
        expect(order.orderStatus).toBe(filterData.statusFilter.orderStatus);
      }
      if (order.commissionState !== undefined) {
        expect(order.commissionState).toBe(filterData.statusFilter.commissionState);
      }
    }
  });

  // Test Case 4: Kiểm thử giá trị biên tối đa (Boundary Value Analysis: limit = 50)
  test('TC04: GET /affiliate/orders - Kiểm thử giá trị biên tối đa với limit=50 (200 OK)', async ({
    affiliateOrdersApi,
  }) => {
    const result = await affiliateOrdersApi.getOrders(filterData.maxBoundaryLimit);

    ApiAssertions.expectStatus(result, 200);
    ApiAssertions.expectJsonContentType(result);
    expect(result.body.respCode).toBe(200);

    const items = extractOrderItems(result.body);
    // Theo đặc tả schema: maximum của limit là 50
    expect(items.length).toBeLessThanOrEqual(50);
  });

  // Test Case 5: Kiểm thử âm tính (Negative Test) khi truyền limit vượt quá 50 (limit=51) và sai giá trị Enum
  test('TC05: GET /affiliate/orders - Trả về lỗi 400 Bad Request khi truyền limit > 50 hoặc sai giá trị Enum (Negative Case)', async ({
    affiliateOrdersApi,
  }) => {
    const result = await affiliateOrdersApi.getOrders(filterData.invalidFilter);

    // Kiểm tra HTTP Status 400 Bad Request và nội dung thông báo lỗi chi tiết từ Backend
    ApiAssertions.expectStatus(result, 400);
    expect(result.ok).toBeFalsy();
    expect(result.body.respCode).toBe(400);
    expect(result.body.respText).toContain('limit must not be greater than 50');
  });
});
