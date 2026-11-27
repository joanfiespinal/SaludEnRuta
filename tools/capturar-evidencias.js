const { chromium } = require('playwright');
const path = require('node:path');

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  await page.goto('http://127.0.0.1:5190', { waitUntil: 'domcontentloaded' });
  await page.getByText(/resultados?/).waitFor();
  await page.screenshot({ path: path.join(__dirname, '../docs/evidencias/01-listado.png'), fullPage: true });
  await page.getByRole('button', { name: /Ver detalles de Hospital Regional/i }).click();
  await page.locator('#titulo-detalle').waitFor();
  await page.screenshot({ path: path.join(__dirname, '../docs/evidencias/02-detalle.png'), fullPage: true });
  await page.getByRole('button', { name: 'Acceso administrativo' }).click();
  await page.screenshot({ path: path.join(__dirname, '../docs/evidencias/03-acceso.png'), fullPage: true });
  await page.locator('#login-clave').fill('Ruta2026*');
  await page.getByRole('button', { name: 'Entrar' }).click();
  await page.locator('.sesion').waitFor();
  await page.getByRole('button', { name: 'Editar' }).click();
  await page.getByRole('heading', { name: 'Editar establecimiento' }).waitFor();
  await page.screenshot({ path: path.join(__dirname, '../docs/evidencias/04-edicion.png'), fullPage: true });
  console.log('Evidencias creadas');
  await browser.close();
})().catch((error) => { console.error(error); process.exit(1); });
