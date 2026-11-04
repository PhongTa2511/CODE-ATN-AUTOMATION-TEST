import { test as base, expect } from '@playwright/test';
import { AffiliateOrdersApi } from '../../api/AffiliateOrdersApi';

/**
 * Khai báo danh sách các Fixtures dùng chung trong Framework
 */
type FrameworkFixtures = {
  // API Services
  affiliateOrdersApi: AffiliateOrdersApi;
};

/**
 * Mở rộng đối tượng test của Playwright với Dependency Injection (Custom Fixtures)
 * Giúp các kịch bản kiểm thử gọi trực tiếp { affiliateOrdersApi }
 */
export const test = base.extend<FrameworkFixtures>({
  affiliateOrdersApi: async ({ request }, use) => {
    const affiliateOrdersApi = new AffiliateOrdersApi(request);
    await use(affiliateOrdersApi);
  },
});

export { expect };
