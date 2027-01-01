# Day 10 — File Upload & Download Testing

## Goal

Verify the file upload and file download flows of a public practice site:
choosing a file, submitting it, confirming the uploaded file name, and
downloading a file with the expected name and non-empty content.

## Scope

- **Application under test:** [The Internet](https://the-internet.herokuapp.com)
  — a public practice site built for test automation.
  - Upload page: `/upload`
  - Download page: `/download`
- **In scope:** upload happy path (fixture file and in-memory buffer),
  uploaded-file confirmation, download link listing, download file name and
  content size, empty-submit behaviour.
- **Out of scope:** drag-and-drop upload, very large files, virus scanning,
  and server-side storage — the practice site does not expose these.

## Project Structure

```text
day-10-file-upload-download-testing/
  manual/
    test-cases.md        # 12 manual test cases (FUD-01 … FUD-12)
  automation/
    package.json
    playwright.config.js
    fixtures/
      sample-upload.txt  # small text file used as upload test data
    helpers/
      files.js           # upload/download helper functions
    tests/
      file-upload-download.spec.js
```

## How to Run the Automated Tests

```bash
cd automation
npm install
npx playwright install chromium   # first run only
npm test
```

Useful variations:

```bash
npm run test:headed   # watch the browser while tests run
npm run report        # open the HTML report of the last run
```

## Testing Notes

- Playwright sets the file input directly with `setInputFiles()`, so no OS
  file-picker dialog is involved; this keeps the tests stable in headless CI.
- The download tests do not hard-code a file name: the practice site's file
  list changes over time, so the tests read the first listed file name from
  the page and then verify the downloaded file matches it.
- Downloads are saved to a temporary folder and checked for a size greater
  than zero bytes, which catches empty or truncated downloads.
- No real credentials or personal data are used; the upload fixture is a
  plain text file created only for this project.
