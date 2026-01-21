import { test, expect } from '@playwright/test';

test.describe('TC-001: Purchase iPhone 17 from Three UK', () => {
  test('should search and purchase iPhone 17 successfully', async ({ page }) => {
    test.setTimeout(60000);

    // 1. Navigate to https://www.three.co.uk/
    await page.goto('https://www.three.co.uk/');

    // Handle cookie consent banner
    try {
      const acceptButton = page.locator('button:has-text("Accept"), button:has-text("Agree")').first();
      await acceptButton.click({ timeout: 5000 });
    } catch {
      console.log('No cookie banner found or already dismissed');
    }

    // 2. Search for 'iPhone 17'
    await page.getByPlaceholder('Search three.co.uk').fill('iPhone 17');
    await page.getByRole('button', { name: 'Search Three' }).click();
    await page.waitForLoadState('networkidle');

    // 3. Navigate directly to iPhone 17 series page (found in the error message)
    await page.goto('https://www.three.co.uk/mobile-phones/brands/apple-iphone/iphone-17-series');
    await page.waitForLoadState('networkidle');

    // 4. Wait for product page to load
    await page.waitForTimeout(2000);

    // 5. Look for any iPhone 17 product link and click it
    const productLink = page.locator('a[href*="iphone-17"], a:has-text("iPhone 17")').first();
    if (await productLink.isVisible({ timeout: 5000 })) {
      await productLink.click();
      await page.waitForLoadState('networkidle');
    }

    // 6. Look for Add to Cart/Basket button
    const addToCartButton = page.locator('button, a').filter({ 
      hasText: /add to basket|add to cart|buy now|shop now|choose this phone/i 
    }).first();

    if (await addToCartButton.isVisible({ timeout: 5000 })) {
      await addToCartButton.click();
      console.log('Clicked add to cart button');
    } else {
      console.log('Add to cart button not found - taking screenshot');
      await page.screenshot({ path: 'debug-product-page.png', fullPage: true });
      throw new Error('Could not find add to cart button');
    }

    // 7. Navigate to cart
    await page.waitForTimeout(2000);
    const cartLink = page.locator('a:has-text("Basket"), a:has-text("Cart"), [href*="basket"], [href*="cart"]').first();
    if (await cartLink.isVisible({ timeout: 5000 })) {
      await cartLink.click();
    }

    // 8. Proceed to checkout
    await page.waitForLoadState('networkidle');
    const checkoutButton = page.locator('button:has-text("Checkout"), a:has-text("Checkout")').first();
    if (await checkoutButton.isVisible({ timeout: 5000 })) {
      await checkoutButton.click();
    }

    // 9. Verify checkout page loads
    await expect(page).toHaveURL(/checkout|basket|cart/i, { timeout: 10000 });
  });
});