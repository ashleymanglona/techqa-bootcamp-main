import { test, expect } from '@playwright/test';
import { HomePage } from './pages/HomePage';
import { GameDetailPage } from './pages/GameDetailPage';
import { BasketPage } from './pages/BasketPage';

test.use({ launchOptions: { slowMo: 500 } });

test('Searching for Valdren and adding 2 copies to the basket', async ({ page }) => {

  const homePage = new HomePage(page);
  const gameDetailPage = new GameDetailPage(page);
  const basketPage = new BasketPage(page);
  /*
   * TODO: Replace the five statements below with the equivalent code using the HomePage class.
   * This class has been provided for you in the pages directory,
   * and all of its methods have been implemented for you already.
   */

                // await page.goto('/'); //1

                // await expect(page.getByTestId('basket-count')).toHaveText('0'); //2
                // await page.getByLabel('Search').fill('Valdren'); //3
                // await page.getByRole('button', { name: 'Go' }).click(); //3

                // await page.getByRole('link', { name: 'Ashes of Valdren', exact: true }).click(); //4
 
  await homePage.goto();  //1
  await expect(homePage.basketCount).toHaveText('0'); //2
  await homePage.searchFor('Valdren'); //3
  await homePage.openGame('Ashes of Valdren'); //4



  /*
   * TODO: Replace the four statements below with the equivalent code using the GameDetailPage class.
   * This class has been provided for you in the pages directory.
   * You will need to implement one method in the GameDetailPage class yourself to complete this task.
   */

    /* answer below */
  
  await gameDetailPage.addToBasket(2); //1b
  await gameDetailPage.goToBasket();

                /* original code */
              // await page.getByLabel('Quantity').selectOption('2'); //1b
              // await page.getByRole('button', { name: 'Add to basket' }).click(); //1b
              // await expect(page.getByTestId('basket-count')).toHaveText('2'); //1b

              //3  await page.getByRole('link', { name: 'View basket' }).click(); //1b



  /*
   * TODO: Replace the five statements below with the equivalent code using the BasketPage class.
   * You will need to implement the BasketPage class yourself to complete this task.
   * Since we're only reading values from the page, you will only need to implement
   * a constructor and the five properties below for this class, no methods are required.
   */

   /* my answer */
  await expect(basketPage.lines).toHaveCount(1);
  await expect(basketPage.lineTitle).toHaveText('Ashes of Valdren');
  await expect(basketPage.lineQuantity).toHaveValue('2');
  await expect(basketPage.lineTotal).toHaveText('$119.98');
  await expect(basketPage.total).toHaveText('$119.98'); 

  /* original */
 /* await expect(page.getByTestId('basket-line')).toHaveCount(1);
  await expect(page.getByTestId('line-title')).toHaveText('Ashes of Valdren');
  await expect(page.getByTestId('line-quantity')).toHaveValue('2');
  await expect(page.getByTestId('line-total')).toHaveText('$119.98');
  await expect(page.getByTestId('basket-total')).toHaveText('$119.98'); */
});
