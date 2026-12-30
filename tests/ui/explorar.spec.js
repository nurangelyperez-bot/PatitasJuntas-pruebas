// ===================================================================
// PRUEBAS DE LA PANTALLA "EXPLORAR CUIDADORES"
// -------------------------------------------------------------------
// Casos del catalogo: llegar desde el menu, ver a Maria con su tarifa
// en pesos, y filtrar por comuna.
//
// BUENA PRACTICA: cada caso sigue el patron PREPARAR -> HACER -> COMPROBAR,
// y cada fase lleva su nombre con test.step para leerlo facil en el reporte.
// ===================================================================

const { test, expect } = require('@playwright/test')
const { PortadaPage } = require('../../pages/PortadaPage')
const { ExplorarPage } = require('../../pages/ExplorarPage')

test.describe('Catalogo de cuidadores', () => {
  let portada
  let explorar

  test.beforeEach(async ({ page }) => {
    portada = new PortadaPage(page)
    explorar = new ExplorarPage(page)
  })

  test('desde el menu de la portada se llega al catalogo con Maria y su tarifa', async ({ page }) => {
    await test.step('PREPARAR: abrir la portada', async () => {
      await portada.abrir()
    })
    await test.step('HACER: clic en "Explorar cuidadores"', async () => {
      await portada.explorarCuidadores()
    })
    await test.step('COMPROBAR: Maria y su tarifa en pesos', async () => {
      await expect(page).toHaveURL(/\/explorar$/)
      const tarjeta = explorar.tarjetaDe('María')
      await expect(tarjeta).toBeVisible()
      await expect(tarjeta).toContainText('$25.000 / día')
    })
  })

  test('el buscador filtra cuidadores por comuna', async ({ page }) => {
    await test.step('PREPARAR: abrir el catalogo', async () => {
      await explorar.abrir()
    })
    await test.step('HACER: buscar "Providencia"', async () => {
      await explorar.buscar('Providencia')
    })
    await test.step('COMPROBAR: queda 1 cuidador', async () => {
      await expect(explorar.tarjetasCuidador).toHaveCount(1)
      await expect(explorar.tarjetasCuidador).toContainText('Providencia')
      await expect(explorar.contador).toHaveText('1 cuidadores encontrados')
    })
  })

  test('una búsqueda sin coincidencias muestra el estado vacío', async ({ page }) => {
    await test.step('PREPARAR: abrir el catálogo', async () => {
      await explorar.abrir()
    })
    await test.step('HACER: buscar un nombre inexistente', async () => {
      await explorar.buscar('sin-coincidencias-qa-123')
    })
    await test.step('COMPROBAR: no hay cuidadores y aparece el aviso', async () => {
      await expect(explorar.tarjetasCuidador).toHaveCount(0)
      await expect(explorar.sinResultados).toBeVisible()
    })
  })

  test('limpiar una búsqueda sin resultados restaura el catálogo', async () => {
    await explorar.abrir()
    await expect(explorar.tarjetasCuidador).not.toHaveCount(0)
    const total = await explorar.tarjetasCuidador.count()
    await explorar.buscar('sin-coincidencias-qa-123')
    await expect(explorar.sinResultados).toBeVisible()
    await explorar.buscar('')
    await expect(explorar.tarjetasCuidador).toHaveCount(total)
    await expect(explorar.sinResultados).toBeHidden()
  })
})
