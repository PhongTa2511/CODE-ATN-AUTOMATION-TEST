import { Page, Locator } from '@playwright/test';
import { ENV } from '../utils/env';

/**
 * Lớp cơ sở (Base Page) chứa các phương thức thao tác UI dùng chung cho mọi Page Object
 */
export class BasePage {
  readonly page: Page;
  protected readonly baseURL: string;

  constructor(page: Page, baseURL: string = ENV.UI_BASE_URL) {
    this.page = page;
    this.baseURL = baseURL.replace(/\/$/, '');
  }

  /**
   * Điều hướng tới đường dẫn cụ thể
   */
  async navigateTo(path: string = ''): Promise<void> {
    const targetUrl = path.startsWith('http')
      ? path
      : `${this.baseURL}${path.startsWith('/') ? path : `/${path}`}`;
    await this.page.goto(targetUrl);
  }

  /**
   * Điền văn bản vào ô input
   */
  async fillInput(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  /**
   * Nhấn vào phần tử giao diện
   */
  async clickElement(locator: Locator): Promise<void> {
    await locator.click();
  }
}

