# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\login.spec.ts >> Validación de tooltip y su texto + login exitoso
- Location: tests\login.spec.ts:70:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://zero.webappsecurity.com/auth/accept-certs.html?user_token=baf7b871-8869-49e6-8cc3-8b20728139d2"
Received: "chrome-error://chromewebdata/"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    8 × unexpected value "chrome-error://chromewebdata/"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e6]:
    - heading "Este sitio no puede proporcionar una conexión segura" [level=1] [ref=e7]
    - paragraph [ref=e8]:
      - strong [ref=e9]: zero.webappsecurity.com
      - text: utiliza un protocolo no compatible.
    - generic [ref=e10]: ERR_SSL_VERSION_OR_CIPHER_MISMATCH
  - button "Detalles" [ref=e12] [cursor=pointer]
```

# Test source

```ts
  9   | 
  10  | // Locators
  11  | const SELECTORS = {
  12  |   botonSignIn: '#signin_button',
  13  |   inputUser: '#user_login',
  14  |   inputPassword: '#user_password',
  15  |   mensajeError: '.alert-error',
  16  |   tooltip: '.tooltip-inner' //
  17  | };
  18  | 
  19  | // Credenciales
  20  | const CREDENTIALS = {
  21  |   validUser: 'username',
  22  |   validPassword: 'password',
  23  |   invalidUser: 'usuario_fake',
  24  |   invalidPassword: 'password_fake'
  25  | };
  26  | 
  27  | 
  28  | // ---------------------------------------------------------------------------
  29  | // 🧪 TEST 1 - Login inválido
  30  | // ---------------------------------------------------------------------------
  31  | test('Flujo básico Login - Zero Bank', async ({ page }) => {
  32  | 
  33  |   // Navegar
  34  |   await page.goto(URL);
  35  | 
  36  |   // Validar URL
  37  |   await expect(page).toHaveURL(URL);
  38  | 
  39  |   // Click en Sign in
  40  |   const botonSignIn = page.locator(SELECTORS.botonSignIn);
  41  |   await expect(botonSignIn).toBeVisible();
  42  |   await botonSignIn.click();
  43  | 
  44  |   // Locators del form
  45  |   const inputUser = page.locator(SELECTORS.inputUser);
  46  |   const inputPassword = page.locator(SELECTORS.inputPassword);
  47  |   const botonSubmit = page.getByRole('button', { name: 'Sign in' });
  48  | 
  49  |   // Validar form visible
  50  |   await expect(inputUser).toBeVisible();
  51  |   await expect(inputPassword).toBeVisible();
  52  |   await expect(botonSubmit).toBeVisible();
  53  | 
  54  |   // Login inválido
  55  |   await inputUser.fill(CREDENTIALS.invalidUser);
  56  |   await inputPassword.fill(CREDENTIALS.invalidPassword);
  57  | 
  58  |   await botonSubmit.click();
  59  | 
  60  |   // Validar error
  61  |   const mensajeError = page.locator(SELECTORS.mensajeError);
  62  |   await expect(mensajeError).toBeVisible();
  63  |   await expect(mensajeError).toContainText('Login and/or password are wrong.');
  64  | });
  65  | 
  66  | 
  67  | // ---------------------------------------------------------------------------
  68  | // 🧪 TEST 2 - Tooltip + Login exitoso
  69  | // ---------------------------------------------------------------------------
  70  | test('Validación de tooltip y su texto + login exitoso', async ({ page }) => {
  71  | 
  72  |   // Navegar a la página principal
  73  |   await page.goto(URL);
  74  | 
  75  |   // Hacer click en Sign in
  76  |   const botonSignIn = page.locator(SELECTORS.botonSignIn);
  77  |   await expect(botonSignIn).toBeVisible();
  78  |   await botonSignIn.click();
  79  | 
  80  |   // Locators del formulario
  81  |   const inputUser = page.locator(SELECTORS.inputUser);
  82  |   const inputPassword = page.locator(SELECTORS.inputPassword);
  83  |   const botonSubmit = page.getByRole('button', { name: 'Sign in' });
  84  | 
  85  |   await expect(inputUser).toBeVisible();
  86  |   await expect(inputPassword).toBeVisible();
  87  | 
  88  |   // ---------------------------------------------------------------------------
  89  |   // Hover sobre el elemento que realmente dispara el tooltip
  90  |   // ---------------------------------------------------------------------------
  91  |   const tooltipTrigger = page.locator('.icon-question-sign');
  92  |   await expect(tooltipTrigger).toBeVisible();
  93  |   await tooltipTrigger.hover();
  94  | 
  95  |   // ---------------------------------------------------------------------------
  96  |   // Validar tooltip y su contenido
  97  |   // ---------------------------------------------------------------------------
  98  |   const tooltip = page.locator(SELECTORS.tooltip);
  99  |   await expect(tooltip).toBeVisible();
  100 |   await expect(tooltip).toContainText('Login/Password - username/password');
  101 | 
  102 |   // ---------------------------------------------------------------------------
  103 |   // Login exitoso
  104 |   // ---------------------------------------------------------------------------
  105 |   await inputUser.fill(CREDENTIALS.validUser);
  106 |   await inputPassword.fill(CREDENTIALS.validPassword);
  107 |   await botonSubmit.click();
  108 | 
> 109 |   await expect(page).toHaveURL('https://zero.webappsecurity.com/auth/accept-certs.html?user_token=baf7b871-8869-49e6-8cc3-8b20728139d2');
      |                      ^ Error: expect(page).toHaveURL(expected) failed
  110 | });
  111 | 
```