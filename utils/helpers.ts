import { Page } from '@playwright/test';

/**
 * Login to the application
 * @param page - Playwright Page object
 */
export async function login(page: Page): Promise<void> {
  await page.goto(process.env.BASE_URL!);
  await page.locator('input[name="username"]').fill(process.env.EMAIL!);
  await page.locator('input[name="password"]').fill(process.env.PASSWORD!);
  await page.locator('button[name="submitLogin"]').click();
  await page.locator('div[class="homepage-welcome-title"]').waitFor({ state: 'visible' });
}

/**
 * Capture authentication token from network requests
 * @param page - Playwright Page object
 * @returns Promise that resolves with the auth token
 */
export function captureAuthToken(page: Page): Promise<string> {
  return new Promise((resolve) => {
    let authToken = '';

    page.on('request', (request) => {
      const headers = request.headers();
      if (headers['x-authorization'] && !authToken) {
        authToken = headers['x-authorization'];
        resolve(authToken);
      } else if (headers['authorization'] && !authToken) {
        authToken = headers['authorization'];
        resolve(authToken);
      }
    });
  });
}

/**
 * Extract authentication token from browser storage
 * @param page - Playwright Page object
 * @returns Auth token or null
 */
export async function getTokenFromStorage(page: Page): Promise<string | null> {
  return await page.evaluate(() => {
    // @ts-ignore - Storage APIs are available in browser context
    const ls = localStorage;
    // @ts-ignore
    const ss = sessionStorage;
    return ls.getItem('X-Authorization') ||
           ls.getItem('authToken') ||
           ls.getItem('token') ||
           ss.getItem('X-Authorization') ||
           ss.getItem('authToken') ||
           ss.getItem('token');
  });
}

/**
 * Generate a unique test instance name
 * @param prefix - Prefix for the instance name
 * @returns Unique instance name with timestamp
 */
export function generateInstanceName(prefix: string = 'Test-Instance'): string {
  return `${prefix}-${Date.now()}`;
}
