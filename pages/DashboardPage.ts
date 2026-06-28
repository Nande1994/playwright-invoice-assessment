import { Page } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async openMenu() {
    await this.page.getByRole('button', { name: /Menu/i }).click();
  }

  async clickAdminPanel() {
    await this.page.getByText('Admin Panel').first().click();
  }
}