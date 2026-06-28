import { Page } from '@playwright/test';

export class AdminPanelPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async openInvoices() {
    await this.page.getByText('Invoices').click();
  }
}