import { test, expect } from '@playwright/test';

test('Flujo completo Add/Remove Elements - Validación integral', async ({ page }) => {

  // ---------------------------------------------------------------------------
  // 1. Navegar a la página bajo prueba
  // ---------------------------------------------------------------------------
  // Siempre iniciamos llevando el navegador al ambiente correcto.
  // Esto asegura que todas las pruebas partan desde el mismo punto.
  await page.goto('https://the-internet.herokuapp.com/add_remove_elements/');

  // ---------------------------------------------------------------------------
  // 2. Definir locators (elementos clave de la pantalla)
  // ---------------------------------------------------------------------------
  // Un QA senior evita repetir selectores "crudos" y define referencias reutilizables.
  const titulo = page.getByRole('heading', { name: 'Add/Remove Elements' });
  const botonAdd = page.getByRole('button', { name: 'Add Element' });
  const contenedor = page.locator('#elements');
  const botonesDelete = contenedor.getByRole('button', { name: 'Delete' });
  const footer = page.getByText('Powered by Elemental Selenium');

  // ---------------------------------------------------------------------------
  // 3. Validar estado inicial de la pantalla
  // ---------------------------------------------------------------------------
  // Antes de probar cualquier funcionalidad, confirmamos que la UI carga correctamente.

  // Validar que el título esté visible
  await expect(titulo).toBeVisible();

  // Validar que el botón principal exista y esté habilitado
  await expect(botonAdd).toBeVisible();
  await expect(botonAdd).toBeEnabled();

  // Validar que el contenedor dinámico exista
await expect(contenedor).toHaveCount(1);

  // Validar que al inicio NO existan botones Delete
  await expect(botonesDelete).toHaveCount(0);

  // Validar que el footer esté visible (elemento estático de referencia)
  await expect(footer).toBeVisible();

  // ---------------------------------------------------------------------------
  // 4. Validar que al hacer clic en Add se agrega un botón Delete
  // ---------------------------------------------------------------------------
  await botonAdd.click();

  // Se espera que ahora exista exactamente 1 botón Delete
  await expect(botonesDelete).toHaveCount(1);

  // Validar que el botón sea visible
  await expect(botonesDelete.first()).toBeVisible();

  // Validar que el texto sea correcto
  await expect(botonesDelete.first()).toHaveText('Delete');

  // Validar que tenga la clase esperada del HTML
  await expect(botonesDelete.first()).toHaveClass(/added-manually/);

  // ---------------------------------------------------------------------------
  // 5. Validar múltiples clics en Add Element
  // ---------------------------------------------------------------------------
  // Se agregan más botones para validar comportamiento acumulativo
  await botonAdd.click();
  await botonAdd.click();

  // Ahora deberían existir 3 botones Delete en total
  await expect(botonesDelete).toHaveCount(3);

  // Validar que todos los botones sean visibles y correctos
  for (let i = 0; i < 3; i++) {
    await expect(botonesDelete.nth(i)).toBeVisible();
    await expect(botonesDelete.nth(i)).toHaveText('Delete');
  }

  // ---------------------------------------------------------------------------
  // 6. Validar eliminación de un solo botón Delete
  // ---------------------------------------------------------------------------
  // Se elimina el primer botón (según la lógica del HTML)
  await botonesDelete.first().click();

  // Se espera que ahora haya 2 botones restantes
  await expect(botonesDelete).toHaveCount(2);

  // ---------------------------------------------------------------------------
  // 7. Validar eliminación uno a uno hasta vaciar el contenedor
  // ---------------------------------------------------------------------------
  // Se eliminan los botones restantes de forma secuencial
  await botonesDelete.first().click();
  await expect(botonesDelete).toHaveCount(1);

  await botonesDelete.first().click();
  await expect(botonesDelete).toHaveCount(0);

  // ---------------------------------------------------------------------------
  // 8. Validar que el flujo puede repetirse después de limpiar
  // ---------------------------------------------------------------------------
  // Esto asegura que la pantalla no queda en estado inconsistente
  await botonAdd.click();
  await expect(botonesDelete).toHaveCount(1);

  // ---------------------------------------------------------------------------
  // 9. Validación adicional: integridad del DOM
  // ---------------------------------------------------------------------------
  // Verificamos que todos los botones Delete estén dentro del contenedor correcto
  const todosLosDeleteEnPagina = page.getByRole('button', { name: 'Delete' });

  // Ambos conteos deben coincidir (no deben existir fuera del contenedor)
  await expect(todosLosDeleteEnPagina).toHaveCount(1);
  await expect(botonesDelete).toHaveCount(1);

  // ---------------------------------------------------------------------------
  // 10. Validación final: el botón Add sigue funcionando
  // ---------------------------------------------------------------------------
  // Esto detecta errores donde el DOM se rompe después de múltiples acciones
  await expect(botonAdd).toBeVisible();
  await expect(botonAdd).toBeEnabled();

  await botonAdd.click();
  await expect(botonesDelete).toHaveCount(2);

});