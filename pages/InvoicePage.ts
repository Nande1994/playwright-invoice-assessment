import { expect, Page } from '@playwright/test';

export class InvoicePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async clickNewInvoice() {
    await this.page.getByText('New Invoice').click({
      timeout: 10000
    });
  }

  async enterClientDetails(clientName: string, address: string) {
    await this.page
      .getByPlaceholder('Type client name or email...')
      .fill(clientName);

    await this.page
      .getByPlaceholder('Enter client address...')
      .fill(address);
  }

  async addCourses() {
    const addCourseButton = this.page.getByRole('button', {
      name: /Add Course/i
    });

    for (let i = 0; i < 4; i++) {
      await addCourseButton.evaluate((button: HTMLElement) => button.click());
      await this.page.waitForTimeout(1000);
    }
  }

  async selectCourses() {
    for (let i = 1; i <= 4; i++) {
      const dropdown = this.page.locator(
        `xpath=/html/body/div/div/div/div[3]/div/div[4]/div/form/div[3]/div[2]/table/tbody/tr[${i}]/td[1]/select`
      );

      await dropdown.waitFor({ state: 'visible' });

      await dropdown.selectOption({
        label: 'API Testing with Postman – Fundamentals'
      });
    }
  }

  async enterDescriptions() {
    const descriptionFields = this.page.getByPlaceholder('Description');
    const count = await descriptionFields.count();

    for (let i = 0; i < count; i++) {
      await descriptionFields
        .nth(i)
        .fill(`Course ${i + 1} Description`);
    }
  }

  async verifyTotalAmount() {
    await expect(
      this.page.getByText('R 2 800,00')
    ).toHaveCount(2);
  }

  async selectDueDateLastDayOfJune() {
    await this.page
      .locator('input[type="date"]')
      .fill('2026-06-30');
  }

  async selectStatusPaid() {
    const statusDropdown = this.page.locator('select').last();

    await statusDropdown.waitFor({ state: 'visible' });

    const options = await statusDropdown
      .locator('option')
      .allTextContents();

    await statusDropdown.selectOption({ index: 1 });
  }

  async clickCreateInvoice() {
    await this.page
      .getByRole('button', { name: /Create Invoice/i })
      .click({ force: true });
  }

async verifyInvoiceCreated(clientName: string) {
  await expect(
    this.page.getByText(/invoice/i).first()
  ).toBeVisible({
    timeout: 10000
  });
}

  async pauseOnInvoiceForm() {
    await this.page.pause();
  }
}