import { test, expect } from '@playwright/test';

// ---------------------------------------------------------------------------
// 🔥 CONSTANTES GLOBALES (reutilizables en todos los tests)
// ---------------------------------------------------------------------------

// URL
const URL = 'http://zero.webappsecurity.com/index.html';

// Locators
const SELECTORS = {
  botonSignIn: '#signin_button',
  inputUser: '#user_login',
  inputPassword: '#user_password',
  mensajeError: '.alert-error',
  tooltip: '.tooltip-inner' //
};

// Credenciales
const CREDENTIALS = {
  validUser: 'username',
  validPassword: 'password',
  invalidUser: 'usuario_fake',
  invalidPassword: 'password_fake'
};


// ---------------------------------------------------------------------------
// 🧪 TEST 1 - Login inválido
// ---------------------------------------------------------------------------
test('Flujo básico Login - Zero Bank', async ({ page }) => {

  // Navegar
  await page.goto(URL);

  // Validar URL
  await expect(page).toHaveURL(URL);

  // Click en Sign in
  const botonSignIn = page.locator(SELECTORS.botonSignIn);
  await expect(botonSignIn).toBeVisible();
  await botonSignIn.click();

  // Locators del form
  const inputUser = page.locator(SELECTORS.inputUser);
  const inputPassword = page.locator(SELECTORS.inputPassword);
  const botonSubmit = page.getByRole('button', { name: 'Sign in' });

  // Validar form visible
  await expect(inputUser).toBeVisible();
  await expect(inputPassword).toBeVisible();
  await expect(botonSubmit).toBeVisible();

  // Login inválido
  await inputUser.fill(CREDENTIALS.invalidUser);
  await inputPassword.fill(CREDENTIALS.invalidPassword);

  await botonSubmit.click();

  // Validar error
  const mensajeError = page.locator(SELECTORS.mensajeError);
  await expect(mensajeError).toBeVisible();
  await expect(mensajeError).toContainText('Login and/or password are wrong.');
});


// ---------------------------------------------------------------------------
// 🧪 TEST 2 - Tooltip + Login exitoso
// ---------------------------------------------------------------------------
test('Validación de tooltip y su texto + login exitoso', async ({ page }) => {

  // Navegar a la página principal
  await page.goto(URL);

  // Hacer click en Sign in
  const botonSignIn = page.locator(SELECTORS.botonSignIn);
  await expect(botonSignIn).toBeVisible();
  await botonSignIn.click();

  // Locators del formulario
  const inputUser = page.locator(SELECTORS.inputUser);
  const inputPassword = page.locator(SELECTORS.inputPassword);
  const botonSubmit = page.getByRole('button', { name: 'Sign in' });

  await expect(inputUser).toBeVisible();
  await expect(inputPassword).toBeVisible();

  // ---------------------------------------------------------------------------
  // Hover sobre el elemento que realmente dispara el tooltip
  // ---------------------------------------------------------------------------
  const tooltipTrigger = page.locator('.icon-question-sign');
  await expect(tooltipTrigger).toBeVisible();
  await tooltipTrigger.hover();

  // ---------------------------------------------------------------------------
  // Validar tooltip y su contenido
  // ---------------------------------------------------------------------------
  const tooltip = page.locator(SELECTORS.tooltip);
  await expect(tooltip).toBeVisible();
  await expect(tooltip).toContainText('Login/Password - username/password');

  // ---------------------------------------------------------------------------
  // Login exitoso
  // ---------------------------------------------------------------------------
  await inputUser.fill(CREDENTIALS.validUser);
  await inputPassword.fill(CREDENTIALS.validPassword);
  await botonSubmit.click();

 // await expect(page).toHaveURL('https://zero.webappsecurity.com/auth/accept-certs.html?user_token=baf7b871-8869-49e6-8cc3-8b20728139d2');
});
// Cambios que debo hacer proximamente:
// - Agregar un test para validar el mensaje de error al dejar campos vacíos
// - Agregar un test para validar el mensaje de error al ingresar solo usuario o solo contraseña