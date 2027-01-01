// Helpers for the upload/download pages of The Internet practice site.
// Playwright sets the file input directly, so no OS file-picker dialog
// is involved and the tests stay stable in headless runs.

async function uploadFile(page, file) {
  await page.goto('/upload');
  await page.locator('#file-upload').setInputFiles(file);
  await page.locator('#file-submit').click();
}

async function firstDownloadLink(page) {
  await page.goto('/download');
  return page.locator('a[href^="download/"]').first();
}

module.exports = { uploadFile, firstDownloadLink };
