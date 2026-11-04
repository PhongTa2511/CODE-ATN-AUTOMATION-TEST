import { expect } from '@playwright/test';
import { ApiResponseResult } from '../core/api/BaseApiClient';
import { ENV } from './env';

/**
 * Bộ hàm kiểm tra (Assertions) dùng chung cho kiểm thử tự động RESTful API
 */
export class ApiAssertions {
  /**
   * Kiểm tra HTTP Status Code và thời gian phản hồi (Response Time SLA)
   */
  static expectStatus<T>(
    result: ApiResponseResult<T>,
    expectedStatus: number,
    maxDurationMs: number = ENV.MAX_API_RESPONSE_TIME_MS
  ): void {
    expect(
      result.status,
      `Kỳ vọng HTTP status ${expectedStatus} nhưng nhận được ${result.status}`
    ).toBe(expectedStatus);

    expect(
      result.duration,
      `Thời gian phản hồi API (${result.duration}ms) vượt quá ngưỡng cho phép (${maxDurationMs}ms)`
    ).toBeLessThanOrEqual(maxDurationMs);
  }

  /**
   * Kiểm tra Header Content-Type phải là định dạng JSON
   */
  static expectJsonContentType<T>(result: ApiResponseResult<T>): void {
    const contentType = result.headers['content-type'] || '';
    expect(
      contentType,
      `Kỳ vọng Content-Type chứa 'application/json' nhưng nhận được '${contentType}'`
    ).toContain('application/json');
  }
}
