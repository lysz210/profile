// scripts/generate-pdf.ts
import { createRsbuild, loadConfig } from '@rsbuild/core';
import puppeteer from 'puppeteer';
import { SUPPORTED_LOCALES } from '../src/i18n/types';
import { messages } from '../src/i18n/locales/personal_data';

async function generatePdf() {
  const { content } = await loadConfig({
    path: './rsbuild.pdf.config.ts',
  });

  const rsbuild = await createRsbuild({ rsbuildConfig: content });

  await rsbuild.build();
  const { server, urls } = await rsbuild.preview();

  const baseUrl = urls[0];

  try {
    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
    const page = await browser.newPage();

    for (const locale of SUPPORTED_LOCALES) {
      const personalData = messages[locale];
      await page.goto(`${baseUrl}/${locale}`, { waitUntil: 'networkidle0' });
      await page.pdf({
        path: `public/${personalData.cvFilename}`,
        format: 'A4',
        margin: {
          top: '1.5in',
          right: '0.5in',
          bottom: '0.5in',
          left: '0.5in',
        },
        printBackground: true,
      });
    }

    await browser.close();
  } finally {
    await server.close();
  }
}

generatePdf();
