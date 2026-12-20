import { test, expect } from '../../fixtures/fixture.js';
import { MainPage } from '../../pages/mainPage.js';
import { ContactUsPage } from '../../pages/contactUsPage.js';

test.describe('Contact Us submission', () => {
  let form: ContactUsPage;
  let home: MainPage;
  let attempts: string[];

  test.beforeEach(async ({ page, contactUsPrivacyGuard }) => {
    home = new MainPage(page);
    form = new ContactUsPage(page);
    attempts = contactUsPrivacyGuard;
    await form.open();
  });

  test.afterEach(() => {
    expect(attempts, 'Contact data must stay local').toEqual([]);
  });

  test('Submit required fields and return Home', async ({ page }) => {
    await form.fillRequired();
    await form.submit('accept');
    await form.homeButton.click();
    await expect(page).toHaveURL('/');
  });

  test('Submit a complete form with a TXT attachment', async () => {
    await form.fillDraft();
    expect(await form.fileNames()).toEqual(['note.txt']);
    await form.submit('accept');
  });

  test('Submit different combinations of optional fields', async () => {
    const variants = [
      { subject: 'T' }, { message: 'M' }, { file: true },
      { subject: 'T', message: 'M' }, { name: 'Q', subject: 'T', message: 'M' },
    ];
    for (const [index, data] of variants.entries()) {
      if (index) await form.open();
      await form.fillRequired(data.name);
      await form.subjectField.fill(data.subject ?? '');
      await form.msgField.fill(data.message ?? '');
      if (data.file) await form.attach();
      await form.submit('cancel');
      await expect(form.subjectField).toHaveValue(data.subject ?? '');
      await expect(form.msgField).toHaveValue(data.message ?? '');
      expect(await form.fileNames()).toEqual(data.file ? ['note.txt'] : []);
      await form.submit('accept');
    }
  });

  test('Preserve edits through repeated cancellations', async () => {
    await form.fillDraft('a@');
    await form.submit('blocked');
    await form.emailField.fill('qa47@example.invalid');
    for (const subject of ['QA-Subject-47', 'QA47-Retry']) {
      await form.subjectField.fill(subject);
      await form.submit('cancel');
      await expect(form.subjectField).toHaveValue(subject);
      await expect(form.submitButton).toBeFocused();
      expect(await form.fileNames()).toEqual(['note.txt']);
    }
    await form.submit('accept');
  });

  test('Distinguish Enter in single-line and multiline fields', async () => {
    await form.fillDraft();
    const fields = [form.nameField, form.emailField, form.subjectField];
    for (const field of fields) {
      await form.submit('cancel', () => field.press('Enter'));
      await expect(field).toBeFocused();
    }
    await form.emailField.fill('a@');
    for (const field of fields) {
      await form.submit('blocked', () => field.press('Enter'));
      await expect(form.emailField).toBeFocused();
    }
    await form.msgField.fill('QA');
    await form.msgField.press('ArrowLeft');
    await form.submit('blocked', () => form.msgField.press('Enter'));
    await expect(form.msgField).toHaveValue('Q\nA');
  });

  test('Confirm only once after a double click', async () => {
    await form.fillDraft();
    await form.submit('accept', () => form.submitButton.dblclick());
    await expect(form.successContactUsMessage).toHaveCount(1);
  });
});
