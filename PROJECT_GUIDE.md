# CẨM NANG TOÀN TẬP: QUY TRÌNH, CẤU TRÚC MÃ NGUỒN & HƯỚNG DẪN SỬA CODE
> **Dự án:** Framework Kiểm thử Tự động (Playwright + TypeScript) cho Hệ thống Tiếp thị liên kết (Affiliate)  
> **Mục đích tài liệu:** Giúp bạn nắm rõ **100% dự án từ A–Z**, hiểu chính xác từng thư mục/file chứa cái gì, luồng chạy code ra sao và **cách tự sửa code khi cần** (khi test fail, khi đổi token, hoặc khi thêm API mới).

---

## 1. QUY TRÌNH HOẠT ĐỘNG TỔNG THỂ CỦA FRAMEWORK

Khi bạn gõ lệnh `npm run test:api` trong terminal, hệ thống sẽ chạy theo đúng **7 bước** sau:

```text
[1] Bạn gõ lệnh: npm run test:api
         │
         ▼
[2] Playwright đọc cấu hình trong `playwright.config.ts`
    → Chọn project `api` (chỉ quét thư mục `tests/api/`, KHÔNG mở trình duyệt)
    → Chạy song song nhiều worker (`fullyParallel: true`)
         │
         ▼
[3] Playwright khởi tạo Custom Fixtures trong `core/fixtures/baseTest.ts`
    → Tự động tạo sẵn 5 đối tượng Service:
      affiliateOrdersApi, affiliateAccountApi, affiliateProductsApi,
      affiliateLinksApi, affiliateReportsApi
         │
         ▼
[4] Mỗi Service kế thừa `AffiliateApiClient` (đọc URL + Token từ `utils/env.ts`)
    → Tự động gắn Header: `Cookie: affi_at=<JWT_Token>`
         │
         ▼
[5] File kịch bản `tests/api/*.spec.ts` lấy dữ liệu đầu vào từ `utils/testData.ts`
    và gọi hàm trong Service (VD: `affiliateOrdersApi.getOrders(...)`)
         │
         ▼
[6] `BaseApiClient` thực hiện gửi HTTP Request lên Server `https://api-test.cpc1hnshop.com`
    → Đo thời gian phản hồi (`duration` tính bằng ms)
    → Tự động đính kèm toàn bộ Request & Response JSON vào báo cáo
         │
         ▼
[7] File `.spec.ts` dùng `ApiAssertions` và `expect(...)` để kiểm tra kết quả
    → Xuất kết quả ra Terminal, tự động mở **Playwright HTML Report** trên trình duyệt
    → Lưu dữ liệu cho **Allure Report** trong `allure-results/`
```

---

## 2. SƠ ĐỒ THƯ MỤC & GIẢI THÍCH TỪNG FILE CHỨA CÁI GÌ

```text
CODE FRAMEWORK/
├── core/                             # TẦNG LÕI (Dùng chung cho toàn bộ dự án, ít khi phải sửa)
│   ├── api/
│   │   ├── BaseApiClient.ts          # Lõi gửi HTTP (GET/POST/PUT/PATCH/DELETE), đo SLA, đính kèm JSON log
│   │   └── AffiliateApiClient.ts     # Kế thừa BaseApiClient, tự động gắn Cookie `affi_at` cho mọi API Affiliate
│   └── fixtures/
│       └── baseTest.ts               # Tiêm tự động 5 API Service vào các bài test (Dependency Injection)
│
├── api/                              # TẦNG DỊCH VỤ API (Mỗi file = 1 nhóm nghiệp vụ trên Swagger)
│   ├── AffiliateOrdersApi.ts         # Gọi: GET /affiliate/orders, GET /affiliate/orders/{id}
│   ├── AffiliateAccountApi.ts        # Gọi: GET /affiliate/me, GET /affiliate/banks
│   ├── AffiliateProductsApi.ts       # Gọi: GET /affiliate/products, GET /affiliate/products/{productId}
│   ├── AffiliateLinksApi.ts          # Gọi: GET/POST /affiliate/links, GET /links/{id}, PATCH /links/{id}/status
│   └── AffiliateReportsApi.ts        # Gọi: GET /commissions/summary, /statements, /reports/summary, /reports/links
│
├── models/                           # TẦNG ĐỊNH NGHĨA KIỂU DỮ LIỆU (TypeScript Types & Enums)
│   ├── affiliateOrder.model.ts       # Kiểu dữ liệu tham số & response của nhóm Đơn hàng
│   ├── affiliateAccount.model.ts     # Kiểu dữ liệu của Tài khoản & Ngân hàng
│   ├── affiliateProduct.model.ts     # Kiểu dữ liệu của Sản phẩm Affiliate
│   ├── affiliateLink.model.ts        # Kiểu dữ liệu của Link tiếp thị (CreateDto, UpdateStatusDto...)
│   └── affiliateReport.model.ts      # Kiểu dữ liệu của Hoa hồng & Báo cáo thống kê
│
├── utils/                            # TẦNG CẤU HÌNH, TIỆN ÍCH & DỮ LIỆU TEST
│   ├── env.ts                        # Nơi chứa URL Server, Cookie Token `affi_at` và ngưỡng thời gian SLA
│   ├── apiAssertions.ts              # Các hàm kiểm tra dùng chung: expectStatus(), expectJsonContentType()
│   └── testData.ts                   # Toàn bộ dữ liệu đầu vào (ngày tháng, limit, payload sai...) của 5 nhóm API
│
├── tests/                            # TẦNG KỊCH BẢN KIỂM THỬ (Nơi chứa 49 Test Cases)
│   ├── api/
│   │   ├── affiliate-orders.spec.ts  # 11 Test Cases cho nhóm Đơn hàng
│   │   ├── affiliate-account.spec.ts # 5 Test Cases cho nhóm Tài khoản & Ngân hàng
│   │   ├── affiliate-products.spec.ts# 9 Test Cases cho nhóm Sản phẩm
│   │   ├── affiliate-links.spec.ts   # 11 Test Cases cho nhóm Link tiếp thị (gồm POST, PATCH, API Chaining)
│   │   └── affiliate-reports.spec.ts # 13 Test Cases cho nhóm Hoa hồng & Báo cáo
│   └── ui/                           # Thư mục sẵn sàng để viết các bài test giao diện (UI E2E) sau này
│
├── pages/                            # TẦNG PAGE OBJECT MODEL (Cho UI)
│   └── BasePage.ts                   # Lớp cơ sở chứa các thao tác UI cơ bản (navigateTo, fillInput, clickElement)
│
├── playwright.config.ts              # Cấu hình Playwright: tách project `api` & `ui-*`, bật tự mở HTML Report
├── package.json                      # Danh sách thư viện và các lệnh chạy tắt (`npm run test:...`)
├── tsconfig.json                     # Cấu hình TypeScript chế độ kiểm tra kiểu chặt chẽ (`strict: true`)
├── API_TEST_CASES.md                 # Bảng danh sách chi tiết toàn bộ 49 Test Cases
├── FRAMEWORK_EXPLANATION.md          # Tài liệu kiến trúc & Câu hỏi phản biện bảo vệ ĐATN
└── PROJECT_GUIDE.md                  # [File này] Cẩm nang quy trình & Hướng dẫn tự sửa code
```

---

## 3. HƯỚNG DẪN TỰ SỬA CODE TRONG CÁC TÌNH HUỐNG THỰC TẾ

### Tình huống 1: Test báo lỗi `401 Unauthorized (SESSION_INVALID)` — Cần thay Token mới
Do hệ thống cài đặt Cookie `affi_at` hết hạn sau **10 phút**, trước khi chạy test bạn làm như sau:
1. Mở file **[utils/env.ts](file:///d:/DATN/CODE%20FRAMEWORK/utils/env.ts)**.
2. Tìm dòng `AFFILIATE_ACCESS_TOKEN` (dòng 8–10) và dán chuỗi token mới lấy từ trình duyệt / Hoppscotch vào trong dấu nháy đơn:
   ```typescript
   AFFILIATE_ACCESS_TOKEN:
     process.env.AFFILIATE_ACCESS_TOKEN ||
     'DÁN_CHUỖI_TOKEN_MỚI_VÀO_ĐÂY',
   ```
   *(Bạn dán mỗi chuỗi `eyJhbG...` hay dán cả `affi_at=eyJhbG...` đều được, vì [`AffiliateApiClient.ts`](file:///d:/DATN/CODE%20FRAMEWORK/core/api/AffiliateApiClient.ts) đã có code tự lọc).*
3. Lưu file (`Ctrl + S`) và chạy lại lệnh test.

---

### Tình huống 2: Một test case Negative báo lỗi vì Backend trả mã HTTP khác dự kiến
Ví dụ: Trong `TC08` ta kỳ vọng `400 Bad Request`, nhưng Backend thực tế trả về `422` hoặc `200`.
1. Xem báo cáo Playwright HTML (tự bật sau khi chạy) → bấm vào test case bị đỏ → mở mục **Attachments → API Log** để xem **chính xác JSON mà Server trả về**.
2. Mở file `.spec.ts` tương ứng trong `tests/api/`.
3. Tìm đến đúng mã `TC` bị lỗi và sửa số mã trạng thái trong hàm `ApiAssertions.expectStatus`:
   ```typescript
   // Ví dụ đổi từ 400 sang 422 (hoặc chấp nhận cả 2 mã):
   ApiAssertions.expectStatus(result, 422);
   // Hoặc:
   expect([400, 422]).toContain(result.status);
   ```

---

### Tình huống 3: Test báo lỗi `Thời gian phản hồi API (...) vượt quá ngưỡng cho phép`
Khi mạng chậm, request có thể tốn hơn 15 giây (`15000ms`):
1. Mở file **[utils/env.ts](file:///d:/DATN/CODE%20FRAMEWORK/utils/env.ts)**.
2. Tăng giá trị ở dòng cuối cùng:
   ```typescript
   MAX_API_RESPONSE_TIME_MS: Number(process.env.MAX_API_RESPONSE_TIME_MS) || 30000, // 30 giây
   ```

---

### Tình huống 4: Muốn sửa dữ liệu đầu vào (ngày `from`/`to`, `limit`, từ khóa tìm kiếm `q`...)
Bạn **KHÔNG cần sửa** trong file `.spec.ts`:
1. Mở duy nhất file **[utils/testData.ts](file:///d:/DATN/CODE%20FRAMEWORK/utils/testData.ts)**.
2. Tìm đúng nhóm (`affiliateOrders`, `affiliateProducts`, `affiliateLinks`, `affiliateReports`) và đổi giá trị (ví dụ đổi ngày `from: '2026-10-01'`).

---

### Tình huống 5: Muốn viết thêm 1 Test Case mới cho API đã có sẵn
Ví dụ: Muốn thêm `TC12` cho `GET /affiliate/orders`:
1. Mở file [tests/api/affiliate-orders.spec.ts](file:///d:/DATN/CODE%20FRAMEWORK/tests/api/affiliate-orders.spec.ts).
2. Copy một khối `test('...', async ({ affiliateOrdersApi }) => { ... });` và chỉnh lại tên + tham số truyền vào.
3. Ghi bổ sung dòng mô tả `TC12` vào file [API_TEST_CASES.md](file:///d:/DATN/CODE%20FRAMEWORK/API_TEST_CASES.md) để tài liệu luôn khớp với code.

---

### Tình huống 6: Muốn thêm một nhóm API hoàn toàn mới (Quy trình 4 bước chuẩn)
Ví dụ thêm nhóm **Điều khoản (`/affiliate/terms/*`)**:
1. **Bước 1 (`models/`):** Tạo file `models/affiliateTerms.model.ts` khai báo kiểu dữ liệu đầu vào/ra.
2. **Bước 2 (`api/`):** Tạo file `api/AffiliateTermsApi.ts` kế thừa `AffiliateApiClient` (tự có sẵn Cookie `affi_at`).
3. **Bước 3 (`core/fixtures/baseTest.ts`):** Khai báo thêm `affiliateTermsApi: AffiliateTermsApi;` vào `FrameworkFixtures` và `base.extend`.
4. **Bước 4 (`tests/api/`):** Tạo file `tests/api/affiliate-terms.spec.ts` viết các test case bằng `async ({ affiliateTermsApi }) => { ... }`.

---

## 4. BẢNG TRA CỨU NHANH CÁC LỆNH CHẠY TEST

| Lệnh chạy trong Terminal | Tác dụng |
| :--- | :--- |
| `npm run test:api` | Chạy **TOÀN BỘ 49 Test Cases API** (cả 5 nhóm) và tự mở Playwright HTML Report. |
| `npm run test:orders` | Chỉ chạy nhóm **Đơn hàng** (`11 TC`). |
| `npm run test:account` | Chỉ chạy nhóm **Tài khoản & Ngân hàng** (`5 TC`). |
| `npm run test:products` | Chỉ chạy nhóm **Sản phẩm** (`9 TC`). |
| `npm run test:links` | Chỉ chạy nhóm **Link tiếp thị** (`11 TC`). |
| `npm run test:reports` | Chỉ chạy nhóm **Hoa hồng & Báo cáo** (`13 TC`). |
| `npm run report` | Sinh và mở giao diện biểu đồ **Allure Report**. |
| `npm run report:html` | Mở lại báo cáo **Playwright HTML Report** gần nhất. |
| `npx tsc --noEmit` | Kiểm tra nhanh xem toàn bộ code TypeScript có bị lỗi cú pháp/kiểu dữ liệu không. |

