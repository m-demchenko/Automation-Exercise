/// <reference lib="dom" />
import { Page, Locator, expect } from '@playwright/test';

export class ContactUsPage {
  readonly page: Page;

  readonly nameField: Locator;
  readonly emailField: Locator;
  readonly subjectField: Locator;
  readonly msgField: Locator;
  readonly selectFileButton: Locator;
  readonly submitButton: Locator;
  readonly successContactUsMessage: Locator;
  
  
  constructor(page: Page) {
    this.page = page;

    this.nameField = page.getByPlaceholder("Name");
    this.emailField = page.locator('#contact-us-form').getByPlaceholder('Email', { exact: true });
    this.subjectField = page.getByPlaceholder("Subject");
    this.msgField = page.getByPlaceholder("Your Message Here");
    this.selectFileButton = page.locator('#contact-us-form input[type="file"]');
    this.submitButton = page.getByRole('button', { name: 'Submit', exact: true });
    this.successContactUsMessage = page.locator('#contact-page').getByText(
      'Success! Your details have been submitted successfully.',
      { exact: true }
    );
  }

  async isSuccessfullyContacted() {
      await expect(this.successContactUsMessage).toBeVisible();
    }

  get clearButton() {
    return this.page.getByRole('button', { name: 'Clear', exact: true });
  }

  get homeButton() {
    return this.page.locator('#form-section').getByRole('link', { name: /Home/ });
  }

  async open() {
    await this.page.goto('/contact_us', { waitUntil: 'domcontentloaded' });
    await expect(this.submitButton).toBeVisible();
  }

  async fillRequired(name = 'Ada Test', email = 'qa47@example.invalid') {
    await this.nameField.fill(name);
    await this.emailField.fill(email);
  }

  async attach(name = 'note.txt', size = 1024) {
    await this.selectFileButton.setInputFiles({
      name,
      mimeType: 'text/plain',
      buffer: Buffer.alloc(size, 120),
    });
  }

  async fileNames() {
    return this.selectFileButton.evaluate(el =>
      Array.from((el as HTMLInputElement).files ?? [], file => file.name)
    );
  }

  async fillDraft(email = 'qa47@example.invalid') {
    await this.fillRequired('Ada Test', email);
    await this.subjectField.fill('QA-Subject-47');
    await this.msgField.fill('QA-Line-47\nQA-End-47');
    await this.attach();
  }

  async submit(outcome: 'cancel' | 'accept' | 'blocked', action = () => this.submitButton.click()) {
    const dialogs: string[] = [];
    const handle = async (dialog: import('@playwright/test').Dialog) => {
      dialogs.push(dialog.type() + ': ' + dialog.message());
      if (outcome === 'accept') await dialog.accept();
      else await dialog.dismiss();
    };
    this.page.on('dialog', handle);
    try {
      await action();
      if (outcome !== 'blocked') await expect.poll(() => dialogs.length).toBe(1);
      expect(dialogs).toEqual(outcome === 'blocked' ? [] : ['confirm: Press OK to proceed!']);
      if (outcome === 'accept') {
        await expect(this.successContactUsMessage).toHaveText('Success! Your details have been submitted successfully.');
        await expect(this.homeButton).toBeVisible();
        await expect(this.submitButton).toHaveCount(0);
      } else {
        await expect(this.successContactUsMessage).toBeHidden();
        await expect(this.submitButton).toBeVisible();
      }
    } finally {
      this.page.off('dialog', handle);
    }
  }
}
