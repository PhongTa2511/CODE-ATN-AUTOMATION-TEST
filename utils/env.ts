/**
 * Quản lý tập trung cấu hình môi trường (Environment Configuration)
 * Hỗ trợ đọc từ biến môi trường (process.env) hoặc dùng giá trị mặc định.
 */
export const ENV = {
  // Cấu hình cho hệ thống Affiliate API thực tế
  AFFILIATE_BASE_URL: process.env.AFFILIATE_BASE_URL || 'https://api-test.cpc1hnshop.com',
  AFFILIATE_ACCESS_TOKEN:
    process.env.AFFILIATE_ACCESS_TOKEN ||
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI5ZmNhZjFlMy1mNjNlLTQ5MmEtOTliMi01OTlkMDQ0MGI3NjkiLCJzaWQiOiI1YTZiNjY0OS0xZDI2LTRmYjQtODk1Yi0wZDM5MDRiMDY1NzciLCJhdiI6MCwiaWF0IjoxNzkzNzc5ODU1LCJleHAiOjE3OTM3ODA0NTUsImF1ZCI6ImFmZmlsaWF0ZSIsImlzcyI6ImMtb25saW5lLWFmZmlsaWF0ZSJ9.hS5FuACIhAwh4w--obzVggmOUGWi4dObBh0bvV8CYXw',

  // Base URL cho UI Testing (Sẵn sàng mở rộng sau)
  UI_BASE_URL: process.env.UI_BASE_URL || 'https://affiliate-test.cpc1hnshop.com',

  // Ngưỡng thời gian phản hồi tối đa cho phép của API (SLA - tính bằng ms)
  MAX_API_RESPONSE_TIME_MS: Number(process.env.MAX_API_RESPONSE_TIME_MS) || 15000,
};
