import { test, expect } from '@playwright/test';

test('verify seasalt functionality', async ({  page }) => {

 await page.goto ("https://www.seasaltcornwall.com/"); 
await page.getByRole('link', name= 'signin/account/login').click(); 
await page. Locator('#email').fill('TestUser2000@sesaltcornwell.co.uk'); 
await page. Locator('#pass').fill('User@1234');  
await page.keyboard.press('Enter'); 
await page.getByRole('search').fill('dress'); 
await page.keyboard.press('Enter'); 
await page.locator('#list-item-309551 > div > div.product-photo-wrapper > a > span > span > img').click();
 await expect (page.toHaveUrl('https://www.seasaltcornwall.com/veronica-short-sleeve-midi-jersey-dress')); 
 await page. Locator('#option-label-color-277').click(); 
 await page.locator('#option-label-size-574-item-16342').click(); 
 await page.locator('#option-label-fit_clothing-595-item-16579').click(); 
 await page.getByRole('button', name='submit').click(); 
 await getByRole('link', name='My Cart').click(); 
 await page.getByRole('button', name='View shopping bag').click(); 
 await page.getByRole('button', name='Continue to checkout').click();
  await page.locator('h3').filter({hastext:'DELIVERY'}).click(); 
await page.getByRole('button', name='Review and Pay').click();


});