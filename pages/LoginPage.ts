import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto(
      'https://ndosisimplifiedautomation.vercel.app/#practice'
    );
  }

  async login(email: string, password: string) {
    await this.page.getByRole('textbox').first().fill(email);
    await this.page.getByRole('textbox').nth(1).fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }
}