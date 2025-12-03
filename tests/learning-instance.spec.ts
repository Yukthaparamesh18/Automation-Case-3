import { test, expect, Page } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

//Helper function to capture authentication token from network requests
function setupAuthTokenCapture(page: Page): Promise<string> {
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

 //Helper function to login to the application
async function login(page: Page): Promise<void> {
  await page.goto(process.env.BASE_URL!);
  await page.locator('input[name="username"]').fill(process.env.EMAIL!);
  await page.locator('input[name="password"]').fill(process.env.PASSWORD!);
  await page.locator('button[name="submitLogin"]').click();
  await page.locator('div[class="homepage-welcome-title"]').waitFor({ state: 'visible' });
}

 //Helper function to extract auth token from storage
async function getTokenFromStorage(page: Page): Promise<string | null> {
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

test.describe('Learning Instance API Tests', () => {
  
  test('should create and validate learning instance', async ({ page }) => {
    // Step 1: Setup authentication token capture
    const tokenPromise = setupAuthTokenCapture(page);

    // Step 2: Login via UI
    await login(page);
    console.log('Login successful');

    // Step 3: Navigate to AI tab to trigger API calls
    await page.click('text=AI');
    await page.waitForTimeout(2000);

    // Step 4: Get authentication token
    let authToken = await Promise.race([
      tokenPromise,
      new Promise<string>((resolve) => setTimeout(() => resolve(''), 3000))
    ]);

    // Fallback: Try to get token from storage
    if (!authToken) {
      authToken = await getTokenFromStorage(page) || '';
    }

    if (!authToken) {
      throw new Error('Failed to capture authentication token');
    }

    console.log('Authentication token captured');

    // Step 5: Prepare payload for creating learning instance
    const timestamp = Date.now();
    const payload = {
      name: `Test-Instance-${timestamp}`,
      description: 'Automated test instance created by Playwright',
      domainId: process.env.DOMAIN_ID!,
      domainLanguageId: process.env.DOMAIN_LANGUAGE_ID!,
      domainLanguageProviderId: process.env.DOMAIN_LANGUAGE_PROVIDER_ID!,
      fields: [
        {
          name: "invoice_number",
          displayName: "Invoice Number",
          dataType: "TEXT",
          featureType: "KEY_VALUE",
          confidenceThreshold: 0,
          isMandatory: false,
          isCustom: true
        },
        {
          name: "invoice_date",
          displayName: "Invoice Date",
          dataType: "DATE",
          featureType: "KEY_VALUE",
          confidenceThreshold: 0,
          isMandatory: false,
          isCustom: true
        },
        {
          name: "total_amount",
          displayName: "Total Amount",
          dataType: "NUMBER",
          featureType: "KEY_VALUE",
          confidenceThreshold: 0,
          isMandatory: false,
          isCustom: true
        }
      ],
      genaiFeature: {
        tableFieldSupported: true
      },
      genaiProvider: "Open_AI",
      isCloudExtraction: false,
      isDefault: true,
      isGenAIEnabled: true,
      isHeuristicFeedbackEnabled: true,
      locale: "en-US",
      rules: [],
      tables: [{
        name: "table",
        description: ""
      }],
      useGenai: true
    };

    // Step 6: Create learning instance via API
    const startTime = Date.now();
    const response = await page.request.post(
      `${process.env.BASE_URL}/cognitive/v3/learninginstances`,
      {
        headers: {
          'X-Authorization': authToken,
          'Content-Type': 'application/json'
        },
        data: payload
      }
    );
    const responseTime = Date.now() - startTime;

    // Step 7: Parse and validate response
    const responseBody = await response.json();

    // Step 8: Assertions
    expect(response.status(), 'Status code should be 200').toBe(200);
    expect(responseBody, 'Response should have id property').toHaveProperty('id');
    expect(responseBody.name, 'Instance name should match').toBe(payload.name);
    expect(responseBody, 'Response should have status property').toHaveProperty('status');
    expect(responseTime, 'Response time should be under 10 seconds').toBeLessThan(10000);

    // Step 9: Log results
    console.log('   Test Passed');
    console.log(`   Instance ID: ${responseBody.id}`);
    console.log(`   Instance Name: ${responseBody.name}`);
    console.log(`   Status: ${responseBody.status}`);
    console.log(`   Response Time: ${responseTime}ms`);
  });
});
