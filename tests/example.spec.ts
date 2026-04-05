import {test, expect} from '@playwright/test';

test('Simple basic test', async ({ page }) => {
  await page.goto('https://www.example.com');
  const pageTitle = await page.locator('h1');
  await expect(pageTitle).toContainText('Example Domain');
});

test('Click on Elements', async ({ page }) => {
  await page.goto('http://zero.webappsecurity.com/index.html');
  await page.click('#signin_button');
  await page.click('text=Sign in');

  const errorMessage = await page.locator('.alert-error');
  await expect(errorMessage).toContainText('Login and/or password are wrong.');
});

// Ahora los inputs se deben de completar con await page.fill('#email', 'usuario@example.com');
// En el curso se enseña con type 

test('Fill inputs', async ({ page }) => {
  await page.goto('http://zero.webappsecurity.com/index.html');
  await page.click('#signin_button');
  await page.fill('#user_login', 'username');
  await page.fill('#user_password', 'password');
  await page.click('text=Sign in');
});

test('assertions', async ({ page }) => {
  await page.goto('https://example.com/');

  // Comprueba que la URL actual es la que esperamos
  await expect(page).toHaveURL('https://example.com/');

  // Comprueba que el título de la página es correcto
  await expect(page).toHaveTitle('Example Domain');

  const element = page.locator('h1');

  // Verifica que el encabezado principal se muestre en la página
  await expect(element).toBeVisible();

  // Verifica que el encabezado tenga el texto esperado
  await expect(element).toHaveText('Example Domain');

  // Verifica que solo haya un elemento <h1>
  await expect(element).toHaveCount(1);

  const nonExistingElement = page.locator('h5');

  // Verifica que un elemento que no existe no sea visible
  await expect(nonExistingElement).not.toBeVisible();

  const moreInfoLink = page.locator('a');

  // Verifica que el enlace de información adicional esté presente
  await expect(moreInfoLink).toBeVisible();
  await expect(moreInfoLink).toHaveAttribute('href', 'https://www.iana.org/domains/example');
});
