const fs = require('fs');
const os = require('os');
const path = require('path');
const { test, expect } = require('@playwright/test');
const { uploadFile, firstDownloadLink } = require('../helpers/files');

const fixturePath = path.join(__dirname, '..', 'fixtures', 'sample-upload.txt');

test.describe('File upload', () => {
  test('upload page shows the file chooser and Upload button (FUD-01)', async ({ page }) => {
    await page.goto('/upload');

    await expect(page.getByRole('heading', { name: 'File Uploader' })).toBeVisible();
    await expect(page.locator('#file-upload')).toBeVisible();
    await expect(page.locator('#file-submit')).toBeVisible();
  });

  test('uploads a fixture file and confirms its name (FUD-02, FUD-03)', async ({ page }) => {
    await uploadFile(page, fixturePath);

    await expect(page.getByRole('heading', { name: 'File Uploaded!' })).toBeVisible();
    await expect(page.locator('#uploaded-files')).toContainText('sample-upload.txt');
  });

  test('uploads an in-memory file with spaces in its name (FUD-04)', async ({ page }) => {
    await uploadFile(page, {
      name: 'my test file.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('Uploaded from an in-memory buffer.'),
    });

    await expect(page.getByRole('heading', { name: 'File Uploaded!' })).toBeVisible();
    await expect(page.locator('#uploaded-files')).toContainText('my test file.txt');
  });
});

test.describe('File download', () => {
  test('download page lists at least one file (FUD-08)', async ({ page }) => {
    await page.goto('/download');

    await expect(page.getByRole('heading', { name: 'File Downloader' })).toBeVisible();
    await expect(page.locator('a[href^="download/"]').first()).toBeVisible();
  });

  test('downloads the first listed file with the expected name (FUD-09)', async ({ page }) => {
    const link = await firstDownloadLink(page);
    const expectedName = (await link.textContent()).trim();

    const [download] = await Promise.all([
      page.waitForEvent('download'),
      link.click(),
    ]);

    expect(download.suggestedFilename()).toBe(expectedName);
  });

  test('downloaded file is not empty (FUD-10)', async ({ page }) => {
    const link = await firstDownloadLink(page);

    const [download] = await Promise.all([
      page.waitForEvent('download'),
      link.click(),
    ]);

    const savePath = path.join(os.tmpdir(), `qa-day10-${Date.now()}-${download.suggestedFilename()}`);
    await download.saveAs(savePath);
    try {
      const { size } = fs.statSync(savePath);
      expect(size).toBeGreaterThan(0);
    } finally {
      fs.unlinkSync(savePath);
    }
  });
});
