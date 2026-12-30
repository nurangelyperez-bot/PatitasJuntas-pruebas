const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  timeout: 30000,

  testDir: './tests',
  outputDir: 'evidencias',
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'reportes/html' }],
    ['./reporters/resumen-reporter.js', { outputFile: 'reportes/resumen.txt' }],
  ],

  use: {
    // LA URL de nuestra aplicacion. Por eso los tests solo usan "/".
    baseURL: 'https://v0-patitasjuntas.vercel.app',
    // Nuestras etiquetas son data-test (sin "id"). Se lo decimos aqui.
    testIdAttribute: 'data-test',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chrome',
      // Usa TU Google Chrome instalado (no descarga navegadores).
      use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    },
  ],
});
