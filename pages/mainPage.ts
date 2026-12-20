import { Page, Locator, expect } from '@playwright/test';

export class MainPage {
  readonly page: Page;

  readonly logo: Locator;
  readonly header: Locator;
  readonly productsCategory: Locator;
  readonly cartCategory: Locator;
  readonly deleteAccountButton: Locator;
  readonly testCasesCategory: Locator;
  readonly contactUsCategory: Locator;
  readonly sliderCarouselBlock: Locator;
  readonly categoryBlock: Locator;
  readonly brandsBlock: Locator;
  readonly featuredItems: Locator;
  readonly firstFeaturedItem: Locator;
  readonly viewfirstFeaturedItem: Locator;
  readonly secondFeaturedItem: Locator;
  readonly firstItemAddToCartBtnFromOverlay: Locator;
  readonly secondItemAddToCartBtnFromOverlay: Locator;
  readonly viewCartButtonModalWindow: Locator;
  readonly continueShoppingButton: Locator;
  readonly productAddedMessage: Locator;
  readonly recommendedItemCarousel: Locator;
  readonly addToCartVisibleRecommendedItemsFromCarousel: Locator;
  readonly subscriptionField: Locator;
  readonly subscribeButton: Locator;
  readonly scrollUpArrowButton: Locator;
  readonly successfulSubscribeAlert: Locator;
  
  

  constructor(page: Page) {
    this.page = page;

    this.logo = page.getByRole('img', { name: 'Website for automation practice' });
    this.header = page.getByRole('banner');
    this.productsCategory = this.header.getByRole('link', { name: /Products/ });
    this.cartCategory = this.header.getByRole('link', { name: /Cart$/ });
    this.deleteAccountButton = page.getByRole('link', { name: /Delete Account$/ });
    this.testCasesCategory = this.header.getByRole('link', { name: /Test Cases$/ });
    this.contactUsCategory = this.header.getByRole('link', { name: /Contact us$/ });
    this.sliderCarouselBlock = page.locator("//div[@id='slider-carousel']");
    this.categoryBlock = page.locator("//div[@class='panel-group category-products']");
    this.brandsBlock = page.locator("//div[@class='brands_products']");
    this.featuredItems = page.locator("//div[@class='features_items']");
    this.firstFeaturedItem = page.locator('.features_items .product-image-wrapper').first();
    this.viewfirstFeaturedItem = this.firstFeaturedItem.getByRole('link', { name: /View Product$/ });
    this.secondFeaturedItem = page.locator('.features_items .product-image-wrapper').nth(1);
    this.firstItemAddToCartBtnFromOverlay =
      this.firstFeaturedItem.locator('.product-overlay a[data-product-id="1"]');
    this.secondItemAddToCartBtnFromOverlay =
      this.secondFeaturedItem.locator('.product-overlay a[data-product-id="2"]');
    this.viewCartButtonModalWindow = page
      .locator('#cartModal')
      .getByRole('link', { name: 'View Cart', exact: true });
    this.continueShoppingButton = page
      .locator('#cartModal')
      .getByRole('button', { name: 'Continue Shopping', exact: true });
    this.productAddedMessage = page
      .locator('#cartModal')
      .getByText('Your product has been added to cart.', { exact: true });
    this.recommendedItemCarousel = page.locator("//div[@class='recommended_items']");
    this.addToCartVisibleRecommendedItemsFromCarousel = this.recommendedItemCarousel.locator(
      '.item.active a.add-to-cart:visible',
    );
    this.subscriptionField = page.getByPlaceholder('Your email address');
    this.subscribeButton = page.locator('#subscribe');
    this.scrollUpArrowButton = page.locator("//a[@id='scrollUp']");
    this.successfulSubscribeAlert = page.locator("//div[@class='alert-success alert']");
        
  }

  async open() {
    const response = await this.page.goto('/');
    expect(response?.ok(), 'Homepage should return a successful response').toBe(true);
    await expect(this.logo).toBeVisible();
  }

  async logoVisible() {
    await expect(this.logo).toBeVisible();
  }

  async headerVisible() {
    await expect(this.header).toBeVisible();
  }

  async productsCategoryVisible() {
    await expect(this.productsCategory).toBeVisible();
  }

  async testCasesCategoryVisible() {
    await expect(this.testCasesCategory).toBeVisible();
  }

  async sliderCarouselBlockVisible() {
    await expect(this.sliderCarouselBlock).toBeVisible();
  }

  async categoryBlockVisible() {
    await expect(this.categoryBlock).toBeVisible();
  }

  async brandsBlockVisible() {
    await expect(this.brandsBlock).toBeVisible();
  }

  async featuredItemsVisible() {
    await expect(this.featuredItems).toBeVisible();
  }

  async recommendedItemCarouselVisible() {
    await expect(this.recommendedItemCarousel).toBeVisible();
  }

  async subscriptionFieldVisible() {
    await expect(this.subscriptionField).toBeVisible();
  }
}
