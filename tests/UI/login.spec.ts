import { test, expect } from '../../fixtures/fixture.js';
import { SignupLoginPage } from '../../pages/signupLoginPage.js';
import { validUser, invalidPasswordUser } from '../../data/users.js';


test.describe('Login Tests', () => {

  let loginPage: SignupLoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new SignupLoginPage(page);
  });

  test('Login with valid credentials', async ({ page }) => {
    await loginPage.openSignUpLoginPage();
    await loginPage.enterLoginValidCredentials(validUser);
    await loginPage.clickLoginButton();
    await expect(loginPage.logoutLink).toBeVisible();
  });


  test('Login with invalid email format', async ({}) => {
    await loginPage.openSignUpLoginPage();
    const invalidUser = { ...validUser, email: 'invalid-email' };
    await loginPage.enterLoginValidCredentials(invalidUser);
    await loginPage.clickLoginButton();
    const validationMessage = await loginPage.loginEmailField.evaluate(
      (element: HTMLInputElement) => element.validationMessage
    );
    expect(validationMessage).not.toBe('');
  });

  test('Login with invalid password', async ({}) => {
    await loginPage.openSignUpLoginPage();
    await loginPage.enterLoginValidCredentials(invalidPasswordUser);
    await loginPage.clickLoginButton();
    await expect(loginPage.page.getByText('Your email or password is incorrect!', { exact: true }))
      .toBeVisible();
  });

  test('Logout user', async ({ page }) => {  
    await loginPage.openSignUpLoginPage();
    await loginPage.enterLoginValidCredentials(validUser);
    await loginPage.clickLoginButton();
    await expect(loginPage.logoutLink).toBeVisible();
    await loginPage.logoutLink.click();
    await expect(page.getByRole('link', { name: /Signup \/ Login$/ })).toBeVisible();
  });
});

