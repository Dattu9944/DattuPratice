import { Page, expect } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('http://www.automationpractice.pl/index.php');
  }

  async searchFor(query: string) {
    await this.page.fill('input[name="search_query"]', query);
    await this.page.press('input[name="search_query"]', 'Enter');
  }
}

export class SearchResultsPage {
  constructor(private page: Page) {}

  async waitForResults() {
    await this.page.waitForSelector('div.product-container', { timeout: 5000 });
  }

  async expectProductVisible(productName: string) {
    const fadedTshirt = this.page.locator('ul.product_list a.product-name', { hasText: productName });
    await expect(fadedTshirt).toBeVisible();
  }

  async getAllProductNames() {
    return await this.page.locator('ul.product_list a.product-name').allTextContents();
  }
}
