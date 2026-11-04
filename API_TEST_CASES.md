# TÀI LIỆU DANH SÁCH TEST CASES KIỂM THỬ API
> **Dự án:** Kiểm thử tự động hệ thống Affiliate (Đồ án tốt nghiệp)  
> **Framework:** Playwright Test + TypeScript (Kiến trúc Service Object Model)  
> **Cập nhật lần cuối:** 04/11/2026  

---

## 📌 BẢNG TỔNG HỢP CÁC API ĐÃ ĐƯỢC KIỂM THỬ

| STT | Phương thức | API Endpoint | Chức năng nghiệp vụ | Số lượng Test Cases | Trạng thái | File Kịch bản (Spec) |
| :---: | :---: | :--- | :--- | :---: | :---: | :--- |
| 1 | `GET` | `/affiliate/orders` | Danh sách đơn hàng từ link tài khoản | 5 | ✅ Passed (5/5) | [affiliate-orders.spec.ts](file:///d:/DATN/CODE%20FRAMEWORK/tests/api/affiliate-orders.spec.ts) |

---

## 📋 CHI TIẾT KỊCH BẢN KIỂM THỬ TỪNG API

### 1. API: `GET /affiliate/orders`
* **Mô tả chức năng:** Lấy danh sách các đơn hàng phát sinh từ link tiếp thị liên kết (Affiliate) của tài khoản, sắp xếp mới nhất trước (hỗ trợ phân trang Cursor-based).
* **Operation ID:** `AffiliateOrderController_list`
* **Cơ chế xác thực (Auth):** Bắt buộc truyền Cookie `affi_at=<JWT_Token>`.
* **Mã nguồn liên quan:**
  * **Test Spec:** [tests/api/affiliate-orders.spec.ts](file:///d:/DATN/CODE%20FRAMEWORK/tests/api/affiliate-orders.spec.ts)
  * **Service Object:** [api/AffiliateOrdersApi.ts](file:///d:/DATN/CODE%20FRAMEWORK/api/AffiliateOrdersApi.ts)
  * **Data Model:** [models/affiliateOrder.model.ts](file:///d:/DATN/CODE%20FRAMEWORK/models/affiliateOrder.model.ts)
  * **Test Data:** [utils/testData.ts](file:///d:/DATN/CODE%20FRAMEWORK/utils/testData.ts)

#### Danh sách Test Cases:

| Mã TC | Tên kịch bản kiểm thử | Kỹ thuật kiểm thử | Dữ liệu đầu vào (Input Params) | Kết quả mong đợi (Expected Result) | Trạng thái |
| :---: | :--- | :--- | :--- | :--- | :---: |
| **TC01** | Lấy danh sách đơn hàng mặc định thành công | **Happy Path / Default Testing** | Không truyền Query Parameters (dùng cấu hình mặc định). | • HTTP Status: `200 OK`<br>• Content-Type: `application/json`<br>• `respCode: 200`<br>• Mảng `data.items` có số lượng `<= 20` (default limit = 20)<br>• Thuộc tính `hasMore` có kiểu boolean. | ✅ Passed |
| **TC02** | Lọc đơn hàng theo khoảng thời gian và giới hạn limit | **Equivalence Partitioning** | • `from`: `2026-09-01`<br>• `to`: `2026-09-25`<br>• `limit`: `10` | • HTTP Status: `200 OK`<br>• `respCode: 200`<br>• Mảng `data.items` trả về có số lượng `<= 10`. | ✅ Passed |
| **TC03** | Lọc kết hợp theo trạng thái đơn, hoa hồng và ghi nhận | **Multi-condition Testing** | • `attributionStatus`: `ATTRIBUTED`<br>• `counted`: `true`<br>• `orderStatus`: `DELIVERED`<br>• `commissionState`: `SETTLED` | • HTTP Status: `200 OK`<br>• `respCode: 200`<br>• Mọi bản ghi trong `data.items` trả về phải khớp chính xác các trạng thái đã lọc. | ✅ Passed |
| **TC04** | Kiểm thử giá trị biên tối đa của limit (limit=50) | **Boundary Value Analysis (BVA)** | • `limit`: `50` (Ngưỡng tối đa theo đặc tả OpenAPI) | • HTTP Status: `200 OK`<br>• `respCode: 200`<br>• Mảng `data.items` trả về có số lượng `<= 50`. | ✅ Passed |
| **TC05** | Báo lỗi khi truyền limit vượt biên (>50) hoặc sai Enum | **Negative Testing** | • `limit`: `51` (vượt ngưỡng max 50)<br>• `orderStatus`: `INVALID_ORDER_STATUS`<br>• `commissionState`: `UNKNOWN_STATE` | • HTTP Status: `400 Bad Request`<br>• `respCode: 400`<br>• `respText` chứa thông báo lỗi validation chi tiết từ Backend: *"limit must not be greater than 50..."*. | ✅ Passed |

---

## 📌 QUY ƯỚC ĐẶT TÊN & THIẾT KẾ TEST CASE CHO CÁC API MỚI TIẾP THEO

Mỗi khi bổ sung kịch bản cho API mới vào dự án, cần đảm bảo tối thiểu các nhóm test case sau:
1. **Happy Path (Default):** Gọi thành công với tham số mặc định / payload hợp lệ cơ bản (`200 OK` / `201 Created`).
2. **Filter / Search:** Kiểm tra lọc theo các tiêu chí nghiệp vụ (ngày tháng, từ khóa, trạng thái, phân trang).
3. **Boundary Value Analysis (BVA):** Kiểm tra giá trị biên nhỏ nhất và lớn nhất cho phép của các trường số (ví dụ: `limit`, `page`, độ dài ký tự).
4. **Data Verification:** Kiểm tra cấu trúc JSON (Schema) và tính toàn vẹn của dữ liệu trả về (`id`, kiểu dữ liệu, các trường bắt buộc).
5. **Negative Testing:** Kiểm thử các trường hợp dữ liệu sai lệch, thiếu trường bắt buộc, vượt biên, không có quyền truy cập (`400 Bad Request`, `401 Unauthorized`, `404 Not Found`).

