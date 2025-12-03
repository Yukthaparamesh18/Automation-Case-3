# Learning Instance API Testing Framework

A professional Playwright-based API testing framework for Learning Instance endpoints with TypeScript, featuring UI login authentication and comprehensive API validation.

## Features

- ✅ **UI-based Authentication** - Login via browser UI and capture auth tokens
- ✅ **API Testing** - Create and validate Learning Instances via REST API
- ✅ **Comprehensive Validations** - Status codes, response time, field validation
- ✅ **Type Safety** - Full TypeScript support with proper interfaces
- ✅ **Environment Configuration** - Secure credential management with dotenv
- ✅ **Detailed Reporting** - HTML reports with screenshots and traces on failure

---

## Tech Stack

- **Playwright** - End-to-end testing framework
- **TypeScript** - Type-safe JavaScript
- **dotenv** - Environment variable management
- **Node.js** - Runtime environment

---

## Prerequisites

- Node.js v16 or higher
- npm or yarn
- Access to Automation Anywhere Community Cloud

---

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Create a `.env` file (copy from `.env.example`):

```env
BASE_URL=https://community.cloud.automationanywhere.digital
EMAIL=your-email@example.com
PASSWORD=your-password
DOMAIN_ID=33DED827-3DC4-4201-B478-7C15B94AF522
DOMAIN_LANGUAGE_ID=B62EFA19-3592-4D2B-910A-E9C1C7DAE1A9
DOMAIN_LANGUAGE_PROVIDER_ID=D6CCA488-207A-4FCA-94E0-74E2FCA38B40
```

** Important:** Never commit the `.env` file with actual credentials!

### 3. Run Tests

```bash
# Run all tests
npm test

# Run with headed browser
npm run test:headed

# Run in debug mode
npm run test:debug

# Run with UI mode (interactive)
npm run test:ui
```

### 4. View Reports

```bash
npm run report
```

---

## Project Structure

```
├── tests/
│   └── learning-instance.spec.ts   # Main test file
├── utils/
│   ├── helpers.ts                  # Helper functions (login, token capture)
│   └── types.ts                    # TypeScript type definitions
├── playwright.config.ts            # Playwright configuration
├── tsconfig.json                   # TypeScript configuration
├── .env                            # Environment variables (gitignored)
├── .env.example                    # Example environment template
├── .gitignore                      # Git ignore rules
├── package.json                    # Dependencies and scripts
└── README.md                       # This file
```

---

## Test Coverage

### The test validates:

1. **Authentication Flow**
   - UI login with credentials
   - Auth token capture from network requests
   - Token extraction from storage (fallback)

2. **API Request**
   - Create Learning Instance via POST API
   - Proper headers and authentication
   - Correct payload structure

3. **Response Validation**
   - HTTP status code (200 OK)
   - Response time (< 5 seconds)
   - Response body structure
   - Required fields (id, name, status)
   - Field values match payload

---

## Test Execution Flow

```
1. Setup auth token capture listener
   ↓
2. Login via UI
   ↓
3. Navigate to AI tab (triggers API calls)
   ↓
4. Capture authentication token
   ↓
5. Create Learning Instance via API
   ↓
6. Validate response
   ↓
7. Assert all expectations
```

---

## Configuration

### Playwright Config

Key configurations in `playwright.config.ts`:

- **Timeout:** 10 minutes per test
- **Workers:** 1 (sequential execution)
- **Retries:** 2 on CI, 0 locally
- **Screenshots:** On failure
- **Video:** On failure
- **Trace:** On failure

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `BASE_URL` | Base URL for the application | ✅ |
| `EMAIL` | Login email | ✅ |
| `PASSWORD` | Login password | ✅ |
| `DOMAIN_ID` | Domain ID for learning instance | ✅ |
| `DOMAIN_LANGUAGE_ID` | Domain language ID | ✅ |
| `DOMAIN_LANGUAGE_PROVIDER_ID` | Domain language provider ID | ✅ |

---

## Available Scripts

```bash
npm test              # Run all tests
npm run test:headed   # Run tests in headed mode (visible browser)
npm run test:debug    # Run tests in debug mode
npm run test:ui       # Run tests with Playwright UI
npm run report        # Open HTML test report
npm run lint          # Type check TypeScript files
```

---

## Adding New Tests

Example test structure:

```typescript
import { test, expect } from '@playwright/test';
import { login, captureAuthToken } from '../utils/helpers';

test.describe('My Test Suite', () => {
  
  test('should perform action', async ({ page }) => {
    // Setup
    const tokenPromise = captureAuthToken(page);
    await login(page);
    const authToken = await tokenPromise;
    
    // Execute
    const response = await page.request.post('/api/endpoint', {
      headers: { 'X-Authorization': authToken },
      data: { /* payload */ }
    });
    
    // Assert
    expect(response.status()).toBe(200);
  });
});
```

---

## Troubleshooting

### Common Issues

**1. "Failed to capture authentication token"**
- Ensure you're navigating to a page that makes API calls
- Check if the token header name matches ('X-Authorization' or 'Authorization')
- Verify token is stored in localStorage/sessionStorage

**2. "401 Unauthorized"**
- Verify credentials in `.env` file
- Check if login was successful
- Ensure token is being passed in request headers

**3. "400 Bad Request"**
- Validate payload structure matches API expectations
- Check required fields are present
- Verify field data types

---

## License

ISC

---

## Contributing

1. Follow existing code patterns
2. Add TypeScript types for all new interfaces
3. Include proper error handling
4. Write descriptive test names
5. Update documentation as needed

---

## Support

For issues or questions, please check:
- Network tab for API request/response details
- Console logs for error messages
- Test reports for failure screenshots

---

**Happy Testing!**
