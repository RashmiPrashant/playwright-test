const { test, expect } = require('@playwright/test');


test('product page has add to cart button', async ({page}) => {
    await page.goto('http://localhost:2221/');
  
   const addToCartButton = page.getByRole('button', { name: 'Add to Basket' }).first();
   await addToCartButton.click();

   //expect(addToCartButton).toHaveText('Remove from Basket');
   //Remove from Basket

  console.log("Count of button" + await page.getByRole('button', { name: 'Add to Basket' }).count());

});

