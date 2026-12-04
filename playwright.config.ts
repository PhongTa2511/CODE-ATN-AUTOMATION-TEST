import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  /* Chạy song song các bài test để tối ưu tốc độ */
  fullyParallel: true,
  /* Cấm sử dụng test.only trên môi trường CI */
  forbidOnly: !!process.env.CI,
  /* Tự động chạy lại (Retry) khi chạy trên CI */
  retries: process.env.CI ? 2 : 0,
  /* Số lượng worker chạy song song */
  workers: process.env.CI ? 1 : undefined,
  /* Cấu hình hệ thống báo cáo: Playwright HTML (tự mở trình duyệt ở local, tắt trên CI) & Allure Report */
  reporter: [['list'], ['html', { open: process.env.CI ? 'never' : 'always' }], ['allure-playwright']],

  /* Cấu hình mặc định dùng chung */
  use: {
    /* Thu thập trace khi chạy lại bài test bị lỗi */
    trace: 'on-first-retry',
    /* Chỉ chụp màn hình khi bài test UI bị lỗi */
    screenshot: 'only-on-failure',
    /* Chỉ giữ lại video khi bài test UI bị lỗi */
    video: 'retain-on-failure',
  },

  /* Phân tách độc lập Project kiểm thử API và các Project kiểm thử UI đa trình duyệt */
  projects: [
    // 1. Project chuyên biệt cho kiểm thử tự động RESTful API (Không cần khởi tạo trình duyệt)
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        trace: 'retain-on-failure',
      },
    },

    // 2. Các Projects kiểm thử giao diện (UI) trên 3 trình duyệt phổ biến
    {
      name: 'ui-chromium',
      testDir: './tests/ui',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'ui-firefox',
      testDir: './tests/ui',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'ui-webkit',
      testDir: './tests/ui',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
