import { test, expect } from '@playwright/test';

test('Search for T-shirts and verify Faded short sleeve T-shirts in results', async ({ page }) => {
  // Step 1: Navigate to the e-commerce site
  await page.goto('http://www.automationpractice.pl/index.php');

  // Step 2: Search for "T-shirts"
  // Click on the search input field and type the search query
  await page.fill('input[name="search_query"]', 'T-shirts');
  
  // Press Enter or click the search button to submit
  await page.press('input[name="search_query"]', 'Enter');

  // Wait for the search results to load
  await page.waitForSelector('div.product-container', { timeout: 5000 });

  // Step 3: Verify "Faded short sleeve T-shirts" is in the list
  // Use a more specific locator for the product in the search results
  const fadedTshirt = page.locator('ul.product_list a.product-name', { hasText: 'Faded Short Sleeve T-shirts' });
  await expect(fadedTshirt).toBeVisible();

  // Optional: Print all found products for debugging
  const products = await page.locator('ul.product_list a.product-name').allTextContents();
  console.log('Products found:', products);
});
