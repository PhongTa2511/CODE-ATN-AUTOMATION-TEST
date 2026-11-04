# TÀI LIỆU GIẢI THÍCH KIẾN TRÚC & CHI TIẾT MÃ NGUỒN FRAMEWORK
> **Tài liệu phục vụ:** Báo cáo & Bảo vệ Đồ án tốt nghiệp (ĐATN)  
> **Chủ đề:** Automation Testing Framework với Playwright & TypeScript  
> **Phiên bản:** 2.0 (Kiến trúc chuẩn Service Object Model & Page Object Model)  

---

## 📌 PHẦN 1: TỔNG QUAN KIẾN TRÚC THIẾT KẾ (ARCHITECTURE OVERVIEW)

Framework được thiết kế theo tư duy **Clean Architecture** và nguyên lý **Separation of Concerns (Tách biệt mối quan tâm)** nhằm phục vụ mục tiêu kép:
1. **Tập trung sâu vào kiểm thử tự động API (API Automation Testing):** Áp dụng mô hình **Service Object Model (SOM)**.
2. **Sẵn sàng mở rộng sang kiểm thử giao diện (UI E2E Testing):** Áp dụng mô hình **Page Object Model (POM)**.

```
                  ┌──────────────────────────────────────────────┐
                  │          tests/ (Test Suites)                │
                  │  (Chỉ chứa logic kiểm thử & assertions)      │
                  └──────────────────────┬───────────────────────┘
                                         │ gọi qua Fixtures
                                         ▼
                  ┌──────────────────────────────────────────────┐
                  │    core/fixtures/baseTest.ts (Dependency)    │
                  └──────────────┬────────────────┬──────────────┘
                                 │                │
            ┌────────────────────┘                └────────────────────┐
            ▼                                                          ▼
┌───────────────────────────────┐                          ┌───────────────────────────────┐
│     api/ (Service Objects)    │                          │     pages/ (Page Objects)     │
│   (AffiliateOrdersApi.ts)     │                          │        (BasePage.ts)          │
└──────────────┬────────────────┘                          └──────────────┬────────────────┘
               │ kế thừa                                                  │ kế thừa
               ▼                                                          ▼
┌───────────────────────────────┐                          ┌───────────────────────────────┐
│  core/api/BaseApiClient.ts    │                          │    pages/BasePage.ts (Lõi)    │
│  (Gửi HTTP, đo SLA, log JSON) │                          │ (Thao tác Click, Fill, Goto)  │
└──────────────┬────────────────┘                          └──────────────┬────────────────┘
               │                                                          │
               └──────────────────────────┬───────────────────────────────┘
                                          ▼
                      ┌───────────────────────────────────────┐
                      │    Playwright Test Runner Engine      │
                      │ (APIRequestContext / Browser Context) │
                      └───────────────────┬───────────────────┘
                                          │ sinh ra
                                          ▼
                      ┌───────────────────────────────────────┐
                      │    Playwright HTML & Allure Reports   │
                      └───────────────────────────────────────┘
```

### Các ưu điểm kỹ thuật nổi bật để trình bày trong Đồ án:
* **Tính độc lập (Loose Coupling):** Tầng kịch bản kiểm thử (`tests/`) không hề biết API được gọi bằng URL nào, headers ra sao hay cookies gửi thế nào. Tất cả được đóng gói bên trong tầng dịch vụ (`api/`). Khi Backend thay đổi endpoint, chỉ cần sửa đúng 1 chỗ trong `api/`.
* **Khả năng tự động hóa báo cáo (Auto-Logging):** Mọi request gửi đi và response nhận về đều tự động được chụp lại thành file JSON đính kèm vào báo cáo Allure/HTML mà không cần tester phải viết code log thủ công trong từng bài test.
* **Type-Safety (An toàn kiểu dữ liệu):** Sử dụng TypeScript ở mức nghiêm ngặt (`strict: true`). Mọi tham số, body request và body response đều có Type/Interface đối chiếu, hạn chế tối đa lỗi runtime gõ sai tên trường.
* **Tiêm phụ thuộc (Dependency Injection via Fixtures):** Khởi tạo đối tượng tự động, giải phóng bộ nhớ tự động, code test case ngắn gọn và sạch sẽ.

---

## 📌 PHẦN 2: BẢN ĐỒ CÂY THƯ MỤC DỰ ÁN

```text
CODE FRAMEWORK/
├── api/                          # [TẦNG DỊCH VỤ API - SERVICE OBJECT]
│   └── AffiliateOrdersApi.ts     # Đóng gói các hàm gọi API đơn hàng Affiliate
├── core/                         # [TẦNG LÕI HỆ THỐNG - FRAMEWORK CORE]
│   ├── api/
│   │   └── BaseApiClient.ts      # Client HTTP nền tảng: gửi request, đo SLA, log báo cáo
│   └── fixtures/
│       └── baseTest.ts           # Quản lý vòng đời và tiêm các Service vào bài test
├── models/                       # [TẦNG DỮ LIỆU ĐẶC TẢ - DATA CONTRACTS]
│   └── affiliateOrder.model.ts   # Định nghĩa TypeScript Types, Enums & Response Structures
├── pages/                        # [TẦNG GIAO DIỆN - PAGE OBJECT MODEL]
│   └── BasePage.ts               # Lớp nền tảng chứa các hàm thao tác UI chung
├── tests/                        # [TẦNG KỊCH BẢN KIỂM THỬ - TEST SPECS]
│   ├── api/
│   │   └── affiliate-orders.spec.ts # Bộ 5 test cases API kiểm thử đơn hàng Affiliate
│   └── ui/                       # Thư mục sẵn sàng để viết các kịch bản UI E2E
├── utils/                        # [TẦNG TIỆN ÍCH DÙNG CHUNG - UTILITIES]
│   ├── apiAssertions.ts          # Các hàm xác minh dùng chung (Status, SLA, Content-Type)
│   ├── env.ts                    # Quản lý tập trung Base URL, Token, Timeout môi trường
│   └── testData.ts               # Dữ liệu kiểm thử tập trung (Data-Driven Testing)
├── playwright.config.ts          # Cấu hình trung tâm Playwright (Projects, Reporter, SLA)
├── package.json                  # Quản lý thư viện phụ thuộc và các scripts chạy test
├── tsconfig.json                 # Cấu hình trình biên dịch TypeScript
├── API_TEST_CASES.md             # Bảng quản lý ma trận test case chi tiết
└── FRAMEWORK_EXPLANATION.md      # [File này] Tài liệu giải thích kiến trúc và mã nguồn
```

---

## 📌 PHẦN 3: GIẢI THÍCH CHI TIẾT TỪNG THƯ MỤC VÀ FILE CODE

---

### 1. Thư mục `core/` (Trái tim của Framework)
Thư mục này chứa toàn bộ các lớp nền móng kỹ thuật, độc lập với nghiệp vụ cụ thể.

#### 📄 [core/api/BaseApiClient.ts](file:///d:/DATN/CODE%20FRAMEWORK/core/api/BaseApiClient.ts)
* **Mục đích:** Là lớp trừu tượng (Base Class) bọc lại đối tượng `APIRequestContext` nguyên bản của Playwright, chuẩn hóa cách thức mọi API gửi và nhận dữ liệu.
* **Chức năng chính:**
  1. **Đóng gói 5 phương thức HTTP tiêu chuẩn:** `get()`, `post()`, `put()`, `patch()`, `delete()`.
  2. **Đo lường thời gian phản hồi (Response Time):** Tính toán chính xác thời gian thực thi của từng API tính bằng mili-giây (`duration = Date.now() - startTime`).
  3. **Tự động gắn Step và đính kèm Log vào Báo cáo:** Sử dụng `test.step()` và `test.info().attach()` để tự động chụp lại:
     * Request: Method, Full URL, Request Headers, Query Params, Request Payload.
     * Response: Status Code, Response Headers, Duration (ms), Response Body JSON.
  4. **Chuẩn hóa đầu ra (`ApiResponseResult<T>`):** Trả về một đối tượng đồng nhất gồm `{ response, status, ok, headers, body, duration }` giúp các file spec kiểm tra dữ liệu cực kỳ dễ dàng.

#### 📄 [core/fixtures/baseTest.ts](file:///d:/DATN/CODE%20FRAMEWORK/core/fixtures/baseTest.ts)
* **Mục đích:** Tận dụng tính năng mạnh mẽ nhất của Playwright là **Custom Fixtures** để hiện thực hóa cơ chế **Dependency Injection (Tiêm phụ thuộc)**.
* **Chức năng chính:**
  * Mở rộng hàm `test` mặc định (`base.extend<FrameworkFixtures>`).
  * Tự động khởi tạo `AffiliateOrdersApi` và cung cấp trực tiếp vào tham số của hàm test:
    ```typescript
    test('Tên test', async ({ affiliateOrdersApi }) => { ... });
    ```
  * **Tại sao làm cách này tốt hơn cách thông thường?**
    * Thay vì trong mỗi file test bạn phải tự gõ `const api = new AffiliateOrdersApi(request);`, Fixture sẽ tự tạo khi test bắt đầu và tự hủy khi test kết thúc, giúp code không bị rò rỉ bộ nhớ và hoàn toàn độc lập giữa các luồng chạy song song.

---

### 2. Thư mục `api/` (Tầng Service Object Model)
Thư mục này đại diện cho các dịch vụ nghiệp vụ (Backend Services). Mỗi nhóm chức năng hoặc controller trên Swagger sẽ là một class tương ứng trong thư mục này.

#### 📄 [api/AffiliateOrdersApi.ts](file:///d:/DATN/CODE%20FRAMEWORK/api/AffiliateOrdersApi.ts)
* **Mục đích:** Đóng gói toàn bộ các thao tác nghiệp vụ liên quan đến tài nguyên `/affiliate/orders`.
* **Chức năng chính:**
  1. **Kế thừa từ `BaseApiClient`:** Kế thừa toàn bộ khả năng đo SLA, ghi log Allure và gửi HTTP.
  2. **Xử lý xác thực tự động (Authentication / Cookie Handling):**
     * Đọc token từ [utils/env.ts](file:///d:/DATN/CODE%20FRAMEWORK/utils/env.ts).
     * Tự động lọc bỏ các tiền tố thừa (`Bearer `, `affi_at=`) để trích xuất đúng chuỗi JWT thuần túy.
     * Gắn đồng thời vào header `Cookie: affi_at=<token>` (đáp ứng đúng cơ chế Backend của hệ thống) và `Authorization: Bearer <token>` dự phòng.
  3. **Hàm nghiệp vụ `getOrders(params)`:**
     * Nhận vào đối tượng tham số `AffiliateOrderQueryParams`.
     * Tự động làm sạch các tham số bị `undefined` trước khi gửi lên server để tránh làm biến dạng Query String.

---

### 3. Thư mục `models/` (Tầng Kiểu Dữ liệu / Data Contract)
Chứa các định nghĩa TypeScript Interfaces và Types phản ánh đúng đặc tả OpenAPI/Swagger.

#### 📄 [models/affiliateOrder.model.ts](file:///d:/DATN/CODE%20FRAMEWORK/models/affiliateOrder.model.ts)
* **Mục đích:** Đảm bảo tính an toàn dữ liệu và gợi ý code (IntelliSense) khi lập trình.
* **Chức năng chính:**
  * **Định nghĩa các Enums trạng thái:**
    * `AttributionStatus`: `'ATTRIBUTED' | 'EXCLUDED'`
    * `OrderStatus`: 6 trạng thái giao vận (`WAITING_CONFIRMATION`, `DELIVERED`, `CANCELLED`...)
    * `CommissionState`: 7 trạng thái hoa hồng (`SETTLED`, `NOT_ELIGIBLE`, `ON_HOLD`...)
  * **Định nghĩa `AffiliateOrderQueryParams`:** Ràng buộc chặt chẽ kiểu dữ liệu của các tham số tìm kiếm (`cursor`, `limit: number`, `from: string`, `to: string`...).
  * **Định nghĩa cấu trúc Response chuẩn của Backend:** Phản ánh đúng JSON trả về gồm `respCode`, `respText`, và `data: { items: [], nextCursor, hasMore }`.

---

### 4. Thư mục `pages/` (Tầng UI Page Object Model)

#### 📄 [pages/BasePage.ts](file:///d:/DATN/CODE%20FRAMEWORK/pages/BasePage.ts)
* **Mục đích:** Khung nền tảng dùng chung cho kiểm thử giao diện người dùng (UI Testing).
* **Chức năng chính:**
  * Nhận đối tượng `Page` của Playwright và `baseURL` cấu hình từ `ENV`.
  * Đóng gói các hàm thao tác giao diện cơ bản: `navigateTo(path)`, `fillInput(locator, value)`, `clickElement(locator)`.
  * **Ý nghĩa cho Đồ án:** Chứng minh tính toàn diện của Framework: dù đồ án đang tập trung vào API, bộ khung này đã sẵn sàng 100% để mở rộng viết các bài test UI (E2E) trong tương lai chỉ bằng việc tạo thêm các trang kế thừa từ `BasePage`.

---

### 5. Thư mục `utils/` (Tầng Tiện ích & Cấu hình Dữ liệu)

#### 📄 [utils/env.ts](file:///d:/DATN/CODE%20FRAMEWORK/utils/env.ts)
* **Mục đích:** Quản lý tập trung các biến môi trường và thiết lập hệ thống.
* **Chức năng chính:**
  * Đọc linh hoạt từ biến môi trường của hệ điều hành (`process.env.AFFILIATE_BASE_URL`) hoặc sử dụng giá trị mặc định được định nghĩa sẵn.
  * Giúp framework dễ dàng chuyển đổi qua lại giữa các môi trường kiểm thử: **Local**, **Dev**, **Staging**, **Production** mà không cần sửa code kiểm thử.
  * Thiết lập ngưỡng trần thời gian phản hồi API (`MAX_API_RESPONSE_TIME_MS: 15000ms`).

#### 📄 [utils/apiAssertions.ts](file:///d:/DATN/CODE%20FRAMEWORK/utils/apiAssertions.ts)
* **Mục đích:** Cung cấp bộ hàm kiểm tra (Custom Assertions) chuyên dụng cho API, tránh lặp code trong các file spec.
* **Chức năng chính:**
  * `expectStatus(result, expectedStatus, maxDurationMs)`: Kiểm tra đồng thời 2 yếu tố trong 1 lệnh duy nhất:
    1. Mã trạng thái HTTP có đúng kỳ vọng hay không (VD: `200`, `400`).
    2. Thời gian phản hồi (`result.duration`) có đạt thỏa thuận mức dịch vụ (SLA) hay không.
  * `expectJsonContentType(result)`: Đảm bảo header `content-type` trả về có chứa `application/json`.

#### 📄 [utils/testData.ts](file:///d:/DATN/CODE%20FRAMEWORK/utils/testData.ts)
* **Mục đích:** Hiện thực hóa phương pháp **Data-Driven Testing (Kiểm thử hướng dữ liệu)**.
* **Chức năng chính:** Tách toàn bộ dữ liệu đầu vào (Input payloads, tham số ngày tháng, giá trị biên, dữ liệu không hợp lệ) ra khỏi file kiểm thử, gồm:
  * `dateRangeFilter`: Dữ liệu lọc ngày giờ chuẩn Việt Nam.
  * `statusFilter`: Dữ liệu lọc trạng thái kết hợp.
  * `maxBoundaryLimit`: Dữ liệu kiểm thử giá trị biên (`limit = 50`).
  * `invalidFilter`: Dữ liệu lỗi cố tình vượt biên (`limit = 51`) phục vụ Negative Test.

---

### 6. Thư mục `tests/` (Tầng Kịch bản Kiểm thử)

#### 📄 [tests/api/affiliate-orders.spec.ts](file:///d:/DATN/CODE%20FRAMEWORK/tests/api/affiliate-orders.spec.ts)
* **Mục đích:** Chứa các ca kiểm thử tự động thực tế cho API `/affiliate/orders`.
* **Cấu trúc 5 Test Cases:**
  1. `TC01`: Kiểm thử gọi mặc định (Default Parameters, limit = 20, 200 OK).
  2. `TC02`: Kiểm thử lọc theo khoảng ngày giờ VN (`from`, `to`) và `limit`.
  3. `TC03`: Kiểm thử lọc kết hợp nhiều điều kiện trạng thái Enum & Boolean.
  4. `TC04`: Kiểm thử giá trị biên tối đa (`limit = 50`).
  5. `TC05`: Kiểm thử âm tính (Negative Test: `limit = 51`, sai Enum, kỳ vọng `400 Bad Request`).
* **Đặc điểm kiến trúc:** Code trong file này cực kỳ trong sáng và ngắn gọn. Không hề chứa code cấu hình mạng hay URL, chỉ thuần túy gọi service và kiểm tra kết quả kỳ vọng.

---

### 7. Các File Cấu hình Gốc (Root Configuration)

#### 📄 [playwright.config.ts](file:///d:/DATN/CODE%20FRAMEWORK/playwright.config.ts)
* **Mục đích:** Là file điều khiển trung tâm toàn bộ hoạt động của Playwright Test Runner.
* **Các cấu hình quan trọng:**
  * `fullyParallel: true`: Chạy song song các bài test trên nhiều workers để tối đa hóa tốc độ.
  * `reporter`: Xuất đồng thời 3 định dạng: Console List, Allure Report và **Playwright HTML với tính năng `open: 'always'`** (tự động bật trình duyệt ngay khi test xong).
  * `projects`: Phân tách rành mạch:
    * Project `api`: Chỉ quét thư mục `tests/api`, chạy chế độ headless siêu nhanh, không bật trình duyệt ảo.
    * Các Projects `ui-chromium`, `ui-firefox`, `ui-webkit`: Quét thư mục `tests/ui`, cấu hình viewport và môi trường giả lập trình duyệt.

#### 📄 [package.json](file:///d:/DATN/CODE%20FRAMEWORK/package.json)
* **Mục đích:** Khai báo thông tin dự án, thư viện phụ thuộc và các câu lệnh chạy nhanh (Scripts):
  * `npm run test:api`: Chạy toàn bộ các test case API trong project `api`.
  * `npm run test:affiliate`: Chạy riêng kịch bản kiểm thử Affiliate Orders.
  * `npm run report`: Biên dịch và mở giao diện báo cáo Allure Report đồ họa trực quan.
  * `npm run report:html`: Mở lại báo cáo Playwright HTML.

#### 📄 [tsconfig.json](file:///d:/DATN/CODE%20FRAMEWORK/tsconfig.json)
* **Mục đích:** Cấu hình trình biên dịch TypeScript với các cờ nghiêm ngặt:
  * `"target": "ES2022"`, `"module": "commonjs"`.
  * `"types": ["node"]`: Nhận diện các biến hệ thống như `process.env`.
  * `"strict": true`: Bắt buộc kiểm tra kiểu chặt chẽ, không cho phép gán sai kiểu ngầm định.

#### 📄 [API_TEST_CASES.md](file:///d:/DATN/CODE%20FRAMEWORK/API_TEST_CASES.md)
* **Mục đích:** Bảng ma trận quản lý chi tiết từng kịch bản kiểm thử, phương pháp áp dụng, dữ liệu đầu vào và trạng thái thực thi để đưa trực tiếp vào phụ lục báo cáo Đồ án.

---

## 📌 PHẦN 4: HƯỚNG DẪN TRẢ LỜI CÂU HỎI PHẢN BIỆN KHI BẢO VỆ ĐỒ ÁN

> **Câu hỏi 1: Tại sao bạn lại chọn Playwright để kiểm thử API thay vì dùng Postman hoặc RestAssured?**
> * **Trả lời:**
>   1. **Tích hợp đồng nhất (All-in-One):** Playwright hỗ trợ kiểm thử cả API và UI trong cùng một dự án, dùng chung một ngôn ngữ TypeScript và cùng một hệ thống báo cáo (Allure/HTML).
>   2. **Tốc độ thực thi và Chạy song song:** Playwright hỗ trợ đa tiến trình (Multi-workers/Parallel execution) ở mức lõi, nhanh hơn đáng kể so với Newman/Postman.
>   3. **Tự động hóa hoàn toàn trong CI/CD:** Code viết bằng TypeScript thuần, quản lý qua Git, dễ dàng tích hợp vào GitHub Actions hoặc Jenkins hơn so với file JSON xuất từ Postman.

> **Câu hỏi 2: Service Object Model (SOM) mang lại lợi ích gì trong dự án này?**
> * **Trả lời:**
>   Tương tự như Page Object Model bên UI, Service Object Model bên API giúp tách biệt hoàn toàn **"Cách thức gọi API"** (endpoint, headers, cookie, query params) ra khỏi **"Mục đích kiểm thử"** (test logic, assertions). Khi Backend đổi URL endpoint hoặc đổi cơ chế xác thực từ Bearer sang Cookie, em chỉ cần chỉnh sửa tại file `AffiliateOrdersApi.ts`, toàn bộ các bài test trong `tests/` vẫn được giữ nguyên không bị ảnh hưởng.

> **Câu hỏi 3: Framework của bạn kiểm soát chất lượng phản hồi của API theo những tiêu chí nào?**
> * **Trả lời:**
>   Trong mỗi bài test, framework kiểm tra toàn diện 4 tầng tiêu chí:
>   1. **HTTP Status Code:** Kiểm tra mã trạng thái trả về (`200 OK`, `400 Bad Request`...).
>   2. **Hiệu năng & SLA (Duration):** Kiểm tra thời gian phản hồi thực tế không vượt ngưỡng cho phép (tự động tính bằng ms).
>   3. **Định dạng dữ liệu (Headers & Content-Type):** Đảm bảo phản hồi luôn là JSON chuẩn.
>   4. **Tính toàn vẹn dữ liệu (Data & Schema Validation):** Đối chiếu các trường dữ liệu, kiểu dữ liệu và tính chính xác của bộ lọc theo đúng kịch bản nghiệp vụ.

