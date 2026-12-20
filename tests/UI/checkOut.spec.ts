import { MainPage } from '../../pages/mainPage.js';
import {test, expect} from '../../fixtures/fixture.js';
import { CartPage } from '../../pages/cartPage.js';
import { ProductPage } from '../../pages/productPage.js';
import { SignupLoginPage } from '../../pages/signupLoginPage.js';
import { paymentData } from '../../data/users.js';

test.describe('Check out items', () => {

    let mainPage: MainPage;
    let cartPage: CartPage;
    let productPage: ProductPage;
    let signupLoginPage: SignupLoginPage;

    test.beforeEach(async ({page}) => {
            mainPage = new MainPage(page);
            cartPage = new CartPage(page);
            productPage = new ProductPage(page);
            signupLoginPage = new SignupLoginPage(page);
      
    });

    test('Verify login when checking out', async ({page, registeredUser}) => {
        await mainPage.open();
        await mainPage.firstFeaturedItem.hover();
        await mainPage.firstItemAddToCartBtnFromOverlay.click();
        await expect(mainPage.productAddedMessage).toBeVisible();
        await mainPage.viewCartButtonModalWindow.click();
        await expect(page).toHaveTitle('Automation Exercise - Checkout');
        await expect(cartPage.product1).toBeVisible();
        await cartPage.proceedToCheckoutButton.click();
        await expect(page.getByText('Register / Login account to proceed on checkout.')).toBeVisible();
        await cartPage.registerOrLoginCheckoutButton.click();
        await expect(signupLoginPage.loginEmailField).toBeVisible();
        await signupLoginPage.loginEmailField.fill(registeredUser.email);
        await signupLoginPage.loginPasswordField.fill(registeredUser.password);
        await signupLoginPage.loginButton.click();
        await expect(signupLoginPage.logoutLink).toBeVisible();
        await mainPage.cartCategory.click();
        await expect(page).toHaveTitle('Automation Exercise - Checkout');
        await expect(cartPage.product1).toBeVisible();
        await cartPage.proceedToCheckoutButton.click();
        await expect(page.getByRole('heading', { name: 'Review Your Order', exact: true })).toBeVisible();
        await page.getByRole('link', { name: 'Place Order', exact: true }).click();
        await expect(page).toHaveURL(/\/payment\/?$/);
        const nameOnCard = page.locator('#payment-form [data-qa="name-on-card"]');
        await expect(nameOnCard).toBeVisible();
        await expect(nameOnCard).toBeEditable();
        await nameOnCard.fill(paymentData.name);
        await page.locator('#payment-form').locator('[data-qa="card-number"]').fill(paymentData.cardNumber);
        await page.getByPlaceholder('ex. 311').fill(paymentData.cvc);
        await page.getByPlaceholder('MM').fill(paymentData.expiryMM);
        await page.getByPlaceholder('YYYY').fill(paymentData.expiryYYYY);
        await page.getByRole('button', { name: 'Pay and Confirm Order', exact: true }).click();
        await expect(page.getByText('Congratulations! Your order has been confirmed!')).toBeVisible();
    });

    test('Verify register when checking out', async ({page, user}) => {
        await mainPage.open();
        await mainPage.firstFeaturedItem.hover();
        await mainPage.firstItemAddToCartBtnFromOverlay.click();
        await mainPage.viewCartButtonModalWindow.click();
        await expect(page).toHaveTitle('Automation Exercise - Checkout');
        await cartPage.proceedToCheckoutButton.click();
        await expect(page.getByText('Register / Login account to proceed on checkout.')).toBeVisible();
        await cartPage.registerOrLoginCheckoutButton.click();
        await signupLoginPage.fillRegistrationFields(user);
        await signupLoginPage.enterMaleAccountInfo(user);
        await signupLoginPage.submitRegistrationForm();
        await expect(page.getByText('Account Created!')).toBeVisible();
        await mainPage.cartCategory.click();
        await cartPage.proceedToCheckoutButton.click();
        await expect(page.getByRole('heading', { name: 'Review Your Order', exact: true })).toBeVisible();
        await page.getByRole('link', { name: /Place Order$/ }).click();
        await page.locator('#payment-form').locator('[data-qa="name-on-card"]').fill(paymentData.name);
        await page.locator('#payment-form').locator('[data-qa="card-number"]').fill(paymentData.cardNumber);
        await page.getByPlaceholder('ex. 311').fill(paymentData.cvc);
        await page.getByPlaceholder('MM').fill(paymentData.expiryMM);
        await page.getByPlaceholder('YYYY').fill(paymentData.expiryYYYY);
        await page.getByRole('button', { name: 'Pay and Confirm Order', exact: true }).click();
        await expect(page.getByText('Congratulations! Your order has been confirmed!')).toBeVisible();
        await mainPage.deleteAccountButton.click();
        await expect(page.getByText('Account Deleted!')).toBeVisible();
    });
});
