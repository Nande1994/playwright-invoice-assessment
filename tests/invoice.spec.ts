import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { AdminPanelPage } from '../pages/AdminPanelPage';
import { InvoicePage } from '../pages/InvoicePage';
import { invoiceData } from '../test-data/invoiceData';

test('Create invoice to myself', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const adminPanelPage = new AdminPanelPage(page);
  const invoicePage = new InvoicePage(page);

  await loginPage.navigate();
  await loginPage.login(
    invoiceData.email,
    invoiceData.password
  );

  await dashboardPage.openMenu();
  await dashboardPage.clickAdminPanel();

  await adminPanelPage.openInvoices();

  await page.waitForLoadState('networkidle');

  await invoicePage.clickNewInvoice();

  await invoicePage.enterClientDetails(
    invoiceData.clientName,
    invoiceData.clientAddress
  );

  await invoicePage.addCourses();

  await invoicePage.selectCourses();

  await invoicePage.enterDescriptions();

  await invoicePage.verifyTotalAmount();

  await invoicePage.selectDueDateLastDayOfJune();

  await invoicePage.selectStatusPaid();

  await invoicePage.clickCreateInvoice();

  await invoicePage.verifyInvoiceCreated(
    invoiceData.clientName
  );
});