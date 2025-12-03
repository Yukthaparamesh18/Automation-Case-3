import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export default defineConfig({
  testDir: './tests',
  
  // Maximum time one test can run (10 minutes)
  timeout: 600000,
  
  // Test execution settings
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : 1,
  
  // Reporter configuration
  reporter: [
    ['list'],
    ['html', { open: 'always', outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results/results.json' }]
  ],
  
  // Shared settings for all projects
  use: {
    baseURL: process.env.BASE_URL,
    
    // Screenshot and trace settings
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    
    // Browser settings
    headless: true,
    viewport: { width: 1920, height: 1080 },
    
    // Action timeout
    actionTimeout: 30000,
  },

  // Configure projects for different browsers if needed
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  
  // Output folder for artifacts
  outputDir: 'test-results/',
});
