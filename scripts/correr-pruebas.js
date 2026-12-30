const fs = require('node:fs')
const { spawnSync } = require('node:child_process')

// Conserva el HTML y las capturas anteriores antes de ejecutar otra prueba.
if (fs.existsSync('reportes/html') || fs.existsSync('evidencias')) {
  const destino = 'reportes/historial/' + new Date().toISOString().replaceAll(':', '-')
  fs.mkdirSync(destino, { recursive: true })
  for (const ruta of ['reportes/html', 'evidencias']) {
    if (fs.existsSync(ruta)) fs.renameSync(ruta, destino + '/' + ruta.split('/').pop())
  }
}

const resultado = spawnSync(process.execPath, [
  require.resolve('@playwright/test/cli'), 'test', ...process.argv.slice(2)
], { stdio: 'inherit' })
if (resultado.error) throw resultado.error
process.exitCode = resultado.status ?? 1
