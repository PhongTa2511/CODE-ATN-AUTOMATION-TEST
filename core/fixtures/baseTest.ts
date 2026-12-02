import { test as base, expect } from '@playwright/test';
import { AffiliateOrdersApi } from '../../api/AffiliateOrdersApi';
import { AffiliateAccountApi } from '../../api/AffiliateAccountApi';
import { AffiliateProductsApi } from '../../api/AffiliateProductsApi';
import { AffiliateLinksApi } from '../../api/AffiliateLinksApi';
import { AffiliateReportsApi } from '../../api/AffiliateReportsApi';

/**
 * Khai báo danh sách các Fixtures dùng chung trong toàn bộ Framework
 */
type FrameworkFixtures = {
  affiliateOrdersApi: AffiliateOrdersApi;
  affiliateAccountApi: AffiliateAccountApi;
  affiliateProductsApi: AffiliateProductsApi;
  affiliateLinksApi: AffiliateLinksApi;
  affiliateReportsApi: AffiliateReportsApi;
};

/**
 * Mở rộng đối tượng test của Playwright với Dependency Injection (Custom Fixtures)
 * Giúp các kịch bản kiểm thử gọi trực tiếp từng Service API mà không cần khởi tạo thủ công.
 */
export const test = base.extend<FrameworkFixtures>({
  affiliateOrdersApi: async ({ request }, use) => {
    await use(new AffiliateOrdersApi(request));
  },

  affiliateAccountApi: async ({ request }, use) => {
    await use(new AffiliateAccountApi(request));
  },

  affiliateProductsApi: async ({ request }, use) => {
    await use(new AffiliateProductsApi(request));
  },

  affiliateLinksApi: async ({ request }, use) => {
    await use(new AffiliateLinksApi(request));
  },

  affiliateReportsApi: async ({ request }, use) => {
    await use(new AffiliateReportsApi(request));
  },
});

export { expect };
