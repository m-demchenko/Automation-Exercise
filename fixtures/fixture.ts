import { test as base, expect } from '@playwright/test';
import { generateUser, CreateTestUser } from '../utils/userFactory.js';

type Fixtures = {
  user: CreateTestUser;
  blockAds: void;
  contactUsPrivacyGuard: string[];
};

export const test = base.extend<Fixtures>({
  user: async ({}, use) => {
    const user = generateUser();
    await use(user);
  },

  blockAds: [
    async ({ context }, use) => {
      const blockedDomains = [
        'googlesyndication.com',
        'doubleclick.net',
        'googleadservices.com',
        'adtrafficquality.google',
        'fundingchoicesmessages.google.com',
        'csp.withgoogle.com',
      ];

      await context.route('**/*', async route => {
        const hostname = new URL(route.request().url()).hostname;

        const isAd = blockedDomains.some(
          domain =>
            hostname === domain ||
            hostname.endsWith(`.${domain}`)
        );

        if (isAd) {
          await route.abort();
          return;
        }

        await route.continue();
      });

      await use();
    },
    { auto: true },
  ],

  contactUsPrivacyGuard: async ({ context }, use) => {
    const attempts: string[] = [];
    await context.route('**/*', async route => {
      const request = route.request();
      const url = new URL(request.url());
      if ((url.pathname === '/contact_us' && request.method() === 'POST') ||
          /qa47|qa-subject-47|qa-line-47|note\.txt|ada(?:%20|\+)test/i.test(
            request.url() + request.postData()
          )) {
        attempts.push(request.method() + ' ' + url.hostname);
        await route.abort();
        return;
      }
      await route.fallback();
    });
    await use(attempts);
  },
});

export { expect };
