// ===================================================================
// PRUEBAS DE LA PANTALLA "PORTADA"
// -------------------------------------------------------------------
// Aqui van TODOS los casos de prueba de la portada.
// Las pruebas NO escriben selectores: usan la ficha PortadaPage.
//
// BUENA PRACTICA: con test.beforeEach ya no repetimos "crear la ficha
// y abrir la pagina" en cada caso. Se hace UNA vez, antes de cada prueba.
// ===================================================================

const { test, expect } = require('@playwright/test')
const { PortadaPage } = require('../../pages/PortadaPage')

test.describe('Portada de Patitas Juntas', () => {
  let portada

  // Se ejecuta ANTES de cada prueba del grupo.
  test.beforeEach(async ({ page }) => {
    portada = new PortadaPage(page)
    await portada.abrir()
  })

  test('la portada carga y muestra el titulo en la pestana', async ({ page }) => {
    await test.step('COMPROBAR: el titulo de la pestana', async () => {
      await expect(page).toHaveTitle('Patitas Juntas | Cuidado que se siente como hogar')
      await expect(portada.tituloPrincipal).toBeVisible()
      await expect(portada.tituloPrincipal).toHaveText('El puente entre tu mascota y su cuidador ideal.')
    })
  })

  test('el boton principal "Buscar cuidador" es visible', async ({ page }) => {
    await test.step('COMPROBAR: el boton principal se ve', async () => {
      await expect(portada.botonBuscar).toBeVisible()
    })
  })

  test('el aviso legal de intermediaria esta visible', async ({ page }) => {
    await test.step('COMPROBAR: el aviso legal', async () => {
      await expect(portada.avisoLegal).toBeVisible()
    })
  })

  test('se muestran cuidadores destacados en la portada', async ({ page }) => {
    await test.step('COMPROBAR: las tarjetas destacadas', async () => {
      await expect(portada.tarjetasDestacadas).not.toHaveCount(0)
      for (const tarjeta of await portada.tarjetasDestacadas.all()) {
        await expect(tarjeta).toBeVisible()
      }
    })
  })

})
