# TÀI LIỆU DANH SÁCH TEST CASES KIỂM THỬ API
> **Dự án:** Ứng dụng Playwright trong kiểm thử tự động cho hệ thống Tiếp thị liên kết (Đồ án tốt nghiệp)  
> **Framework:** Playwright Test + TypeScript (Kiến trúc Service Object Model)  
> **Cập nhật lần cuối:** 02/12/2026  

---

## 📌 BẢNG TỔNG HỢP CÁC API ĐÃ ĐƯỢC KIỂM THỬ

| STT | Nhóm nghiệp vụ | Phương thức | API Endpoint | Số lượng TC | File Kịch bản (Spec) |
| :---: | :--- | :---: | :--- | :---: | :--- |
| 1 | **Đơn hàng** | `GET` | `/affiliate/orders` | 8 | [affiliate-orders.spec.ts](file:///d:/DATN/CODE%20FRAMEWORK/tests/api/affiliate-orders.spec.ts) |
| 2 | **Đơn hàng** | `GET` | `/affiliate/orders/{id}` | 3 | [affiliate-orders.spec.ts](file:///d:/DATN/CODE%20FRAMEWORK/tests/api/affiliate-orders.spec.ts) |
| 3 | **Tài khoản & Ngân hàng** | `GET` | `/affiliate/me` | 3 | [affiliate-account.spec.ts](file:///d:/DATN/CODE%20FRAMEWORK/tests/api/affiliate-account.spec.ts) |
| 4 | **Tài khoản & Ngân hàng** | `GET` | `/affiliate/banks` | 2 | [affiliate-account.spec.ts](file:///d:/DATN/CODE%20FRAMEWORK/tests/api/affiliate-account.spec.ts) |
| 5 | **Sản phẩm** | `GET` | `/affiliate/products` | 6 | [affiliate-products.spec.ts](file:///d:/DATN/CODE%20FRAMEWORK/tests/api/affiliate-products.spec.ts) |
| 6 | **Sản phẩm** | `GET` | `/affiliate/products/{productId}` | 3 | [affiliate-products.spec.ts](file:///d:/DATN/CODE%20FRAMEWORK/tests/api/affiliate-products.spec.ts) |
| 7 | **Link tiếp thị** | `GET` | `/affiliate/links` | 5 | [affiliate-links.spec.ts](file:///d:/DATN/CODE%20FRAMEWORK/tests/api/affiliate-links.spec.ts) |
| 8 | **Link tiếp thị** | `POST` | `/affiliate/links` | 3 | [affiliate-links.spec.ts](file:///d:/DATN/CODE%20FRAMEWORK/tests/api/affiliate-links.spec.ts) |
| 9 | **Link tiếp thị** | `GET` | `/affiliate/links/{id}` | 2 | [affiliate-links.spec.ts](file:///d:/DATN/CODE%20FRAMEWORK/tests/api/affiliate-links.spec.ts) |
| 10 | **Link tiếp thị** | `PATCH` | `/affiliate/links/{id}/status` | 1 | [affiliate-links.spec.ts](file:///d:/DATN/CODE%20FRAMEWORK/tests/api/affiliate-links.spec.ts) |
| 11 | **Hoa hồng** | `GET` | `/affiliate/commissions/summary` | 4 | [affiliate-reports.spec.ts](file:///d:/DATN/CODE%20FRAMEWORK/tests/api/affiliate-reports.spec.ts) |
| 12 | **Hoa hồng** | `GET` | `/affiliate/commissions/statements` | 3 | [affiliate-reports.spec.ts](file:///d:/DATN/CODE%20FRAMEWORK/tests/api/affiliate-reports.spec.ts) |
| 13 | **Báo cáo thống kê** | `GET` | `/affiliate/reports/summary` & `/affiliate/reports/links` | 6 | [affiliate-reports.spec.ts](file:///d:/DATN/CODE%20FRAMEWORK/tests/api/affiliate-reports.spec.ts) |

> **Tổng cộng toàn bộ tầng API:** **14 Endpoints** thuộc **5 nhóm nghiệp vụ cốt lõi** / **49 Test Cases**

---

## 📋 CHI TIẾT KỊCH BẢN KIỂM THỬ TỪNG NHÓM API

### NHÓM 1: ĐƠN HÀNG AFFILIATE (`tests/api/affiliate-orders.spec.ts` — 11 TC)
* **Service:** [api/AffiliateOrdersApi.ts](file:///d:/DATN/CODE%20FRAMEWORK/api/AffiliateOrdersApi.ts) | **Model:** [models/affiliateOrder.model.ts](file:///d:/DATN/CODE%20FRAMEWORK/models/affiliateOrder.model.ts)

#### 1.1. `GET /affiliate/orders` (`AffiliateOrderController_list`)
| Mã TC | Tên kịch bản kiểm thử | Kỹ thuật kiểm thử | Dữ liệu đầu vào (Input) | Kết quả mong đợi (Expected) |
| :---: | :--- | :--- | :--- | :--- |
| **TC01** | Lấy danh sách đơn hàng mặc định thành công | Happy Path / Default | Không truyền Query Params | `200 OK`, JSON, `respCode: 200`, `items.length <= 20`, `typeof hasMore === 'boolean'`. |
| **TC02** | Lọc đơn hàng theo khoảng ngày và giới hạn `limit` | Equivalence Partitioning | `from=2026-09-01`, `to=2026-09-25`, `limit=10` | `200 OK`, `respCode: 200`, `items.length <= 10`. |
| **TC03** | Lọc kết hợp theo trạng thái đơn, hoa hồng và ghi nhận | Multi-condition Testing | `attributionStatus=ATTRIBUTED`, `counted=true`, `orderStatus=DELIVERED`, `commissionState=SETTLED` | `200 OK`, mọi đơn trả về khớp chính xác các trạng thái đã lọc. |
| **TC04** | Kiểm thử giá trị biên tối đa `limit=50` | Boundary Value Analysis | `limit=50` | `200 OK`, `items.length <= 50`. |
| **TC05** | Báo lỗi khi `limit > 50` hoặc sai Enum | Negative Testing | `limit=51`, `orderStatus=INVALID_ORDER_STATUS`, `commissionState=UNKNOWN_STATE` | `400 Bad Request`, `respText` chứa `"limit must not be greater than 50"`. |
| **TC06** | Từ chối truy cập khi không gửi Cookie `affi_at` | Security / Auth Testing | Không gửi header `Cookie` / `Authorization` | `401 Unauthorized`, `respCode: 401`. |
| **TC07** | Báo lỗi khi truyền sai định dạng ngày `from`/`to` | Negative Format | `from=01-09-2026`, `to=25-09-2026` | `400 Bad Request`, `respCode: 400`. |
| **TC08** | Báo lỗi khi truyền `limit=0` vi phạm biên dưới | Boundary Negative | `limit=0` | `400 Bad Request`, `respCode: 400`. |

#### 1.2. `GET /affiliate/orders/{id}` (`AffiliateOrderController_get`)
| Mã TC | Tên kịch bản kiểm thử | Kỹ thuật kiểm thử | Dữ liệu đầu vào (Input) | Kết quả mong đợi (Expected) |
| :---: | :--- | :--- | :--- | :--- |
| **TC09** | Lấy chi tiết đơn hàng từ ID thực tế | API Chaining | Lấy `id` từ `GET /affiliate/orders?limit=1` → gọi chi tiết *(tự skip nếu chưa có đơn)* | `200 OK`, `respCode: 200`, `data.id === orderId`. |
| **TC10** | Báo lỗi khi truy vấn ID đơn hàng không tồn tại | Negative Testing | `id=00000000-0000-0000-0000-000000000000` | `404 Not Found`, `respCode: 404`. |
| **TC11** | Từ chối truy cập khi không gửi Cookie `affi_at` | Security / Auth Testing | Không gửi Cookie xác thực | `401 Unauthorized`, `respCode: 401`. |

---

### NHÓM 2: TÀI KHOẢN & NGÂN HÀNG (`tests/api/affiliate-account.spec.ts` — 5 TC)
* **Service:** [api/AffiliateAccountApi.ts](file:///d:/DATN/CODE%20FRAMEWORK/api/AffiliateAccountApi.ts) | **Model:** [models/affiliateAccount.model.ts](file:///d:/DATN/CODE%20FRAMEWORK/models/affiliateAccount.model.ts)

| Mã TC | API | Tên kịch bản kiểm thử | Kỹ thuật kiểm thử | Dữ liệu đầu vào (Input) | Kết quả mong đợi (Expected) |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **TC01** | `GET /affiliate/me` | Lấy thông tin tài khoản hợp lệ thành công | Happy Path | Cookie `affi_at` hợp lệ | `200 OK`, `respCode: 200`, `data` tồn tại. |
| **TC02** | `GET /affiliate/me` | Từ chối truy cập khi không gửi Cookie `affi_at` | Security / Auth | Không gửi Cookie | `401 Unauthorized`, `respCode: 401`. |
| **TC03** | `GET /affiliate/me` | Từ chối truy cập khi Cookie `affi_at` sai/giả mạo | Security / Auth | `Cookie: affi_at=invalid.jwt.token.123` | `401 Unauthorized`, `respCode: 401`. |
| **TC04** | `GET /affiliate/banks` | Lấy danh mục ngân hàng nhận hoa hồng thành công | Happy Path | Cookie `affi_at` hợp lệ | `200 OK`, danh sách ngân hàng `length > 0`. |
| **TC05** | `GET /affiliate/banks` | Từ chối truy cập khi không gửi Cookie `affi_at` | Security / Auth | Không gửi Cookie | `401 Unauthorized`, `respCode: 401`. |

---

### NHÓM 3: SẢN PHẨM AFFILIATE (`tests/api/affiliate-products.spec.ts` — 9 TC)
* **Service:** [api/AffiliateProductsApi.ts](file:///d:/DATN/CODE%20FRAMEWORK/api/AffiliateProductsApi.ts) | **Model:** [models/affiliateProduct.model.ts](file:///d:/DATN/CODE%20FRAMEWORK/models/affiliateProduct.model.ts)

| Mã TC | API | Tên kịch bản kiểm thử | Kỹ thuật kiểm thử | Dữ liệu đầu vào (Input) | Kết quả mong đợi (Expected) |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **TC01** | `GET /affiliate/products` | Lấy danh sách sản phẩm mặc định | Happy Path | Không truyền Query Params | `200 OK`, `items.length <= 20`. |
| **TC02** | `GET /affiliate/products` | Lọc theo khoảng % hoa hồng & sắp xếp `rate_desc` | Filter & Sort | `sort=rate_desc`, `minRatePercent=0`, `maxRatePercent=100`, `limit=10` | `200 OK`, `items.length <= 10`. |
| **TC03** | `GET /affiliate/products` | Tìm kiếm sản phẩm theo từ khóa `q` | Search Testing | `q=a`, `limit=5` | `200 OK`, `items.length <= 5`. |
| **TC04** | `GET /affiliate/products` | Kiểm thử biên tối đa `limit=50` | Boundary Value | `limit=50` | `200 OK`, `items.length <= 50`. |
| **TC05** | `GET /affiliate/products` | Báo lỗi khi `limit > 50`, sai `sort`, % hoa hồng ngoài `[0..100]` | Negative Testing | `limit=51`, `sort=INVALID_SORT`, `minRatePercent=-5`, `maxRatePercent=150` | `400 Bad Request`, `respCode: 400`. |
| **TC06** | `GET /affiliate/products` | Từ chối truy cập khi không gửi Cookie `affi_at` | Security / Auth | Không gửi Cookie | `401 Unauthorized`, `respCode: 401`. |
| **TC07** | `GET /affiliate/products/{productId}` | Lấy chi tiết sản phẩm từ ID thực tế | API Chaining | Lấy `productId` từ danh sách → gọi chi tiết | `200 OK`, `data` chứa thông tin chi tiết sản phẩm. |
| **TC08** | `GET /affiliate/products/{productId}` | Báo lỗi khi `productId` không tồn tại | Negative Testing | `productId=999999999` | `404 Not Found`, `respCode: 404`. |
| **TC09** | `GET /affiliate/products/{productId}` | Báo lỗi khi `productId` không phải kiểu số | Negative Format | `productId=abc-invalid-id` | `400 Bad Request`, `respCode: 400`. |

---

### NHÓM 4: LINK TIẾP THỊ (`tests/api/affiliate-links.spec.ts` — 11 TC)
* **Service:** [api/AffiliateLinksApi.ts](file:///d:/DATN/CODE%20FRAMEWORK/api/AffiliateLinksApi.ts) | **Model:** [models/affiliateLink.model.ts](file:///d:/DATN/CODE%20FRAMEWORK/models/affiliateLink.model.ts)

| Mã TC | API | Tên kịch bản kiểm thử | Kỹ thuật kiểm thử | Dữ liệu đầu vào (Input) | Kết quả mong đợi (Expected) |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **TC01** | `GET /affiliate/links` | Lấy danh sách link mặc định | Happy Path | Không truyền Query Params | `200 OK`, `items.length <= 20`. |
| **TC02** | `GET /affiliate/links` | Lọc danh sách link theo trạng thái `ACTIVE` | Filter Testing | `status=ACTIVE`, `limit=10` | `200 OK`, mọi link trả về có `status === 'ACTIVE'`. |
| **TC03** | `GET /affiliate/links` | Kiểm thử giá trị biên tối đa `limit=50` | Boundary Value | `limit=50` | `200 OK`, `items.length <= 50`. |
| **TC04** | `GET /affiliate/links` | Báo lỗi khi `limit > 50` hoặc sai Enum `status` | Negative Testing | `limit=51`, `status=INVALID_LINK_STATUS` | `400 Bad Request`, `respCode: 400`. |
| **TC05** | `GET /affiliate/links` | Từ chối truy cập khi không gửi Cookie `affi_at` | Security / Auth | Không gửi Cookie | `401 Unauthorized`, `respCode: 401`. |
| **TC06** | `POST /affiliate/links` | Báo lỗi khi thiếu header bắt buộc `Idempotency-Key` | Negative Header | Không gửi `Idempotency-Key` | `400 Bad Request`. |
| **TC07** | `POST /affiliate/links` | Báo lỗi khi thiếu trường bắt buộc trong Payload | Negative Body | `{ productId: -1, unitId: -1 }` (thiếu version) | `400 Bad Request`, `respCode: 400`. |
| **TC08** | `POST /affiliate/links` | Tạo (hoặc lấy lại) link tiếp thị từ sản phẩm thực tế | **API Chaining (3 bước)** | `GET /me` → `GET /products/{id}` → `POST /links` kèm `Idempotency-Key` | `200 OK` hoặc `201 Created`, trả về `data` link hợp lệ. |
| **TC09** | `GET /affiliate/links/{id}` | Lấy chi tiết link từ ID thực tế | API Chaining | Lấy `id` từ `GET /affiliate/links?limit=1` → gọi chi tiết | `200 OK`, `data.id === linkId`. |
| **TC10** | `GET /affiliate/links/{id}` | Báo lỗi khi ID link không tồn tại | Negative Testing | `id=00000000-0000-0000-0000-000000000000` | `404 Not Found`, `respCode: 404`. |
| **TC11** | `PATCH /affiliate/links/{id}/status` | Báo lỗi khi truyền sai Enum `status` | Negative Testing | `{ status: 'DELETED_INVALID', expectedVersion: 1, expectedAccountVersion: 0 }` | `400 Bad Request`, `respCode: 400`. |

---

### NHÓM 5: HOA HỒNG & BÁO CÁO THỐNG KÊ (`tests/api/affiliate-reports.spec.ts` — 13 TC)
* **Service:** [api/AffiliateReportsApi.ts](file:///d:/DATN/CODE%20FRAMEWORK/api/AffiliateReportsApi.ts) | **Model:** [models/affiliateReport.model.ts](file:///d:/DATN/CODE%20FRAMEWORK/models/affiliateReport.model.ts)

| Mã TC | API | Tên kịch bản kiểm thử | Kỹ thuật kiểm thử | Dữ liệu đầu vào (Input) | Kết quả mong đợi (Expected) |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **TC01** | `GET /affiliate/commissions/summary` | Lấy tổng quan hoa hồng tháng hiện tại mặc định | Happy Path | Không truyền Query Params | `200 OK`, `respCode: 200`, `data` tồn tại. |
| **TC02** | `GET /affiliate/commissions/summary` | Lọc tổng quan hoa hồng theo tháng `YYYY-MM` | Filter Testing | `month=2026-10` | `200 OK`, `respCode: 200`. |
| **TC03** | `GET /affiliate/commissions/summary` | Báo lỗi khi truyền sai định dạng tháng `month` | Negative Format | `month=10-2026` | `400 Bad Request`, `respCode: 400`. |
| **TC04** | `GET /affiliate/commissions/summary` | Từ chối truy cập khi không gửi Cookie `affi_at` | Security / Auth | Không gửi Cookie | `401 Unauthorized`, `respCode: 401`. |
| **TC05** | `GET /affiliate/commissions/statements` | Lấy bảng sao kê hoa hồng mặc định | Happy Path | Không truyền Query Params | `200 OK`, `items.length <= 20`. |
| **TC06** | `GET /affiliate/commissions/statements` | Kiểm thử biên tối đa `limit=50` | Boundary Value | `limit=50` | `200 OK`, `items.length <= 50`. |
| **TC07** | `GET /affiliate/commissions/statements` | Báo lỗi khi truyền `limit > 50` | Boundary Negative | `limit=51` | `400 Bad Request`, `respCode: 400`. |
| **TC08** | `GET /affiliate/reports/summary` | Lấy báo cáo tổng quan theo khoảng ngày (chuỗi theo ngày) | Happy Path | `from=2026-09-01`, `to=2026-09-25` | `200 OK`, `respCode: 200`, `data` tồn tại. |
| **TC09** | `GET /affiliate/reports/summary` | Lấy báo cáo trong cùng 1 ngày `from=to` (chuỗi theo giờ) | Special Business Case | `from=2026-09-25`, `to=2026-09-25` | `200 OK`, `respCode: 200`, `data` tồn tại. |
| **TC10** | `GET /affiliate/reports/summary` | Báo lỗi khi thiếu tham số bắt buộc `from` và `to` | Negative Required | Không truyền `from`, `to` | `400 Bad Request`, `respCode: 400`. |
| **TC11** | `GET /affiliate/reports/summary` | Từ chối truy cập khi không gửi Cookie `affi_at` | Security / Auth | Không gửi Cookie | `401 Unauthorized`, `respCode: 401`. |
| **TC12** | `GET /affiliate/reports/links` | Lấy báo cáo hiệu quả từng link sắp xếp theo `clicks` | Filter & Sort | `from=2026-09-01`, `to=2026-09-25`, `sort=clicks`, `page=1`, `limit=10` | `200 OK`, `respCode: 200`. |
| **TC13** | `GET /affiliate/reports/links` | Báo lỗi khi sai Enum `sort` và `limit > 50` | Negative Testing | `sort=invalid_sort_field`, `limit=51` | `400 Bad Request`, `respCode: 400`. |
