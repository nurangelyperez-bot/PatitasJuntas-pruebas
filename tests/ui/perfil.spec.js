// ===================================================================
// PRUEBAS DE LA PANTALLA "PERFIL DEL CUIDADOR"
// -------------------------------------------------------------------
// Casos del perfil y su formulario de solicitud de servicio.
// ===================================================================

const { test, expect } = require('@playwright/test')
const { PerfilPage } = require('../../pages/PerfilPage')

test.describe('Perfil del cuidador', () => {
  let perfil

  // Abrimos el perfil de Maria antes de cada prueba de este grupo.
  test.beforeEach(async ({ page }) => {
    perfil = new PerfilPage(page)
    await perfil.abrir('maria')
  })

  test('el perfil de Maria muestra el formulario de solicitud', async ({ page }) => {
    await test.step('COMPROBAR: el formulario de solicitud es visible', async () => {
      await expect(perfil.formSolicitud).toBeVisible()
      await expect(perfil.botonSolicitar).toBeVisible()
    })
  })

  test('enviar una solicitud completa muestra confirmacion', async ({ page }) => {
    await test.step('HACER: elegir fechas y enviar la solicitud', async () => {
      // La demo confirma en el navegador. Evitamos crear solicitudes en el servidor.
      await page.context().setOffline(true)
      const hoy = Date.now()
      const fechaEn = dias => new Date(hoy + dias * 86400000).toISOString().slice(0, 10)
      await perfil.solicitar(fechaEn(7), fechaEn(9))
    })
    await test.step('COMPROBAR: aparece el aviso de exito', async () => {
      await expect(perfil.confirmacion).toBeVisible()
    })
  })

})
