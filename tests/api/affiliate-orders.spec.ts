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

test.describe('RESTful API Automation Tests - Affiliate Orders (/affiliate/orders)', () => {
  const orderData = testData.api.affiliateOrders;

  // =========================================================================
  // NHÓM 1: GET /affiliate/orders (Danh sách đơn hàng Affiliate)
  // =========================================================================
  test.describe('GET /affiliate/orders - Danh sách đơn hàng', () => {
    // TC01: Kiểm thử gọi API không truyền tham số (Sử dụng giá trị mặc định default limit = 20)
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

    // TC02: Kiểm thử lọc đơn hàng theo khoảng thời gian (from, to định dạng YYYY-MM-DD) và limit
    test('TC02: GET /affiliate/orders - Lọc đơn hàng theo khoảng thời gian (from, to) và giới hạn limit (200 OK)', async ({
      affiliateOrdersApi,
    }) => {
      const result = await affiliateOrdersApi.getOrders(orderData.dateRangeFilter);

      ApiAssertions.expectStatus(result, 200);
      ApiAssertions.expectJsonContentType(result);
      expect(result.body.respCode).toBe(200);

      const items = extractOrderItems(result.body);
      expect(items.length).toBeLessThanOrEqual(orderData.dateRangeFilter.limit!);
    });

    // TC03: Kiểm thử lọc kết hợp các trường Enum (attributionStatus, orderStatus, commissionState) & Boolean (counted)
    test('TC03: GET /affiliate/orders - Lọc đơn hàng kết hợp theo trạng thái đơn, hoa hồng và ghi nhận (200 OK)', async ({
      affiliateOrdersApi,
    }) => {
      const result = await affiliateOrdersApi.getOrders(orderData.statusFilter);

      ApiAssertions.expectStatus(result, 200);
      ApiAssertions.expectJsonContentType(result);
      expect(result.body.respCode).toBe(200);

      const items = extractOrderItems(result.body);
      // Nếu có dữ liệu trả về, kiểm tra các bản ghi phải khớp với điều kiện lọc đã truyền
      for (const order of items) {
        if (order.attributionStatus !== undefined) {
          expect(order.attributionStatus).toBe(orderData.statusFilter.attributionStatus);
        }
        if (order.counted !== undefined) {
          expect(order.counted).toBe(orderData.statusFilter.counted);
        }
        if (order.orderStatus !== undefined) {
          expect(order.orderStatus).toBe(orderData.statusFilter.orderStatus);
        }
        if (order.commissionState !== undefined) {
          expect(order.commissionState).toBe(orderData.statusFilter.commissionState);
        }
      }
    });

    // TC04: Kiểm thử giá trị biên tối đa (Boundary Value Analysis: limit = 50)
    test('TC04: GET /affiliate/orders - Kiểm thử giá trị biên tối đa với limit=50 (200 OK)', async ({
      affiliateOrdersApi,
    }) => {
      const result = await affiliateOrdersApi.getOrders(orderData.maxBoundaryLimit);

      ApiAssertions.expectStatus(result, 200);
      ApiAssertions.expectJsonContentType(result);
      expect(result.body.respCode).toBe(200);

      const items = extractOrderItems(result.body);
      // Theo đặc tả schema: maximum của limit là 50
      expect(items.length).toBeLessThanOrEqual(50);
    });

    // TC05: Kiểm thử âm tính (Negative Test) khi truyền limit vượt quá 50 (limit=51) và sai giá trị Enum
    test('TC05: GET /affiliate/orders - Trả về lỗi 400 Bad Request khi truyền limit > 50 hoặc sai giá trị Enum (Negative Case)', async ({
      affiliateOrdersApi,
    }) => {
      const result = await affiliateOrdersApi.getOrders(orderData.invalidFilter);

      // Kiểm tra HTTP Status 400 Bad Request và nội dung thông báo lỗi chi tiết từ Backend
      ApiAssertions.expectStatus(result, 400);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(400);
      expect(result.body.respText).toContain('limit must not be greater than 50');
    });

    // TC06: Kiểm thử bảo mật (Authentication) khi không gửi Cookie xác thực
    test('TC06: GET /affiliate/orders - Từ chối truy cập 401 Unauthorized khi không gửi Cookie affi_at (Security Case)', async ({
      affiliateOrdersApi,
    }) => {
      const result = await affiliateOrdersApi.getOrdersWithoutAuth();

      ApiAssertions.expectStatus(result, 401);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(401);
    });

    // TC07: Kiểm thử âm tính khi truyền sai định dạng ngày (không đúng chuẩn YYYY-MM-DD)
    test('TC07: GET /affiliate/orders - Trả về lỗi 400 Bad Request khi truyền sai định dạng ngày from/to (Negative Case)', async ({
      affiliateOrdersApi,
    }) => {
      const result = await affiliateOrdersApi.getOrders(orderData.invalidDateRangeFilter);

      ApiAssertions.expectStatus(result, 400);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(400);
    });

    // TC08: Kiểm thử giá trị biên dưới không hợp lệ (limit = 0)
    test('TC08: GET /affiliate/orders - Trả về lỗi 400 Bad Request khi truyền limit=0 vi phạm biên dưới (Boundary Negative)', async ({
      affiliateOrdersApi,
    }) => {
      const result = await affiliateOrdersApi.getOrders(orderData.invalidLowerLimit);

      ApiAssertions.expectStatus(result, 400);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(400);
    });
  });

  // =========================================================================
  // NHÓM 2: GET /affiliate/orders/{id} (Chi tiết một đơn hàng Affiliate)
  // =========================================================================
  test.describe('GET /affiliate/orders/{id} - Chi tiết đơn hàng', () => {
    // TC09: Kiểm thử liên kết (API Chaining) lấy ID từ danh sách đơn để xem chi tiết
    test('TC09: GET /affiliate/orders/{id} - Lấy chi tiết đơn hàng thành công từ ID thực tế (API Chaining - 200 OK)', async ({
      affiliateOrdersApi,
    }) => {
      const listResult = await affiliateOrdersApi.getOrders({ limit: 1 });
      ApiAssertions.expectStatus(listResult, 200);

      const items = extractOrderItems(listResult.body);
      test.skip(
        items.length === 0 || !items[0].id,
        'Tài khoản test hiện chưa có đơn hàng nào để kiểm thử luồng chi tiết (200 OK)'
      );

      const orderId = items[0].id!;
      const detailResult = await affiliateOrdersApi.getOrderById(orderId);

      ApiAssertions.expectStatus(detailResult, 200);
      ApiAssertions.expectJsonContentType(detailResult);
      expect(detailResult.body.respCode).toBe(200);
      expect(detailResult.body.data).toBeDefined();
      expect(detailResult.body.data?.id).toBe(orderId);
    });

    // TC10: Kiểm thử âm tính khi truyền ID đơn hàng không tồn tại trong hệ thống
    test('TC10: GET /affiliate/orders/{id} - Trả về lỗi 404 Not Found khi ID đơn hàng không tồn tại (Negative Case)', async ({
      affiliateOrdersApi,
    }) => {
      const result = await affiliateOrdersApi.getOrderById(orderData.nonExistentOrderId);

      ApiAssertions.expectStatus(result, 404);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(404);
    });

    // TC11: Kiểm thử bảo mật (Authentication) khi không gửi Cookie xác thực
    test('TC11: GET /affiliate/orders/{id} - Từ chối truy cập 401 Unauthorized khi không gửi Cookie affi_at (Security Case)', async ({
      affiliateOrdersApi,
    }) => {
      const result = await affiliateOrdersApi.getOrderByIdWithoutAuth(
        orderData.nonExistentOrderId
      );

      ApiAssertions.expectStatus(result, 401);
      ApiAssertions.expectJsonContentType(result);
      expect(result.ok).toBeFalsy();
      expect(result.body.respCode).toBe(401);
    });
  });
});
