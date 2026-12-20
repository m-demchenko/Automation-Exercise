import { test, expect } from '../../fixtures/fixture.js';
import { MainPage } from '../../pages/mainPage.js';
import { ContactUsPage } from '../../pages/contactUsPage.js';

test.describe('Contact Us Form Tests', () => {

  let mainPage: MainPage;
  let contactUsPage: ContactUsPage;

  test.beforeEach(async ({ page }) => {
    mainPage = new MainPage(page);
    contactUsPage = new ContactUsPage(page);
  });

  test('Submit form all required info provided', async ({ page, contactUsPrivacyGuard }) => {
    await mainPage.open();
    await mainPage.contactUsCategory.click();
    await page.waitForURL('**/contact_us', { waitUntil: 'domcontentloaded' });
    await contactUsPage.nameField.fill('Name');
    await contactUsPage.emailField.fill('qa47@example.invalid');
    await contactUsPage.subjectField.fill('Some subject');
    await contactUsPage.msgField.fill('Some Message');
    await contactUsPage.selectFileButton.setInputFiles('data/testImage.png');

    try {
      await contactUsPage.submit('accept');
    } finally {
      expect(contactUsPrivacyGuard, 'The contact form must not send data').toEqual([]);
    }
  });
});
