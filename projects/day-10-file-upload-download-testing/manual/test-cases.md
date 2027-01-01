# Manual Test Cases — File Upload & Download

**Application under test:** https://the-internet.herokuapp.com (`/upload`, `/download`)
**Test data:** `automation/fixtures/sample-upload.txt`, plus one file with
spaces in its name and one empty (0-byte) file created locally.

| ID | Priority | Title |
| --- | --- | --- |
| FUD-01 | High | Upload page loads with file chooser and Upload button |
| FUD-02 | High | Upload a text file successfully |
| FUD-03 | High | Uploaded file name is shown after upload |
| FUD-04 | Medium | Upload a file whose name contains spaces |
| FUD-05 | Medium | Upload an empty (0-byte) file |
| FUD-06 | High | Submit the upload form without choosing a file |
| FUD-07 | Medium | Cancel the file picker and submit |
| FUD-08 | High | Download page lists downloadable files |
| FUD-09 | High | Download a file and verify its name |
| FUD-10 | Medium | Downloaded file is not empty |
| FUD-11 | Medium | Download the same file twice |
| FUD-12 | Low | Uploaded file becomes available for download |

---

### FUD-01 — Upload page loads with file chooser and Upload button

- **Priority:** High
- **Steps:**
  1. Open `https://the-internet.herokuapp.com/upload`.
- **Expected result:** The heading "File Uploader" is visible, together with
  a "Choose File" control and an "Upload" button. No file is pre-selected.

### FUD-02 — Upload a text file successfully

- **Priority:** High
- **Steps:**
  1. Open `/upload`.
  2. Click "Choose File" and select `sample-upload.txt`.
  3. Click "Upload".
- **Expected result:** A confirmation page with the heading "File Uploaded!"
  is shown. No error message appears.

### FUD-03 — Uploaded file name is shown after upload

- **Priority:** High
- **Steps:**
  1. Upload `sample-upload.txt` as in FUD-02.
  2. Read the file name shown under the confirmation heading.
- **Expected result:** The displayed name is exactly `sample-upload.txt`,
  matching the selected file.

### FUD-04 — Upload a file whose name contains spaces

- **Priority:** Medium
- **Steps:**
  1. Create a copy of the fixture named `my test file.txt`.
  2. Upload it from `/upload`.
- **Expected result:** The upload succeeds and the confirmation shows the
  full name `my test file.txt` without truncation or encoding artefacts.

### FUD-05 — Upload an empty (0-byte) file

- **Priority:** Medium
- **Steps:**
  1. Create an empty file `empty.txt` (0 bytes).
  2. Upload it from `/upload`.
- **Expected result:** The behaviour is consistent and understandable: either
  the upload succeeds with the file name shown, or a clear validation message
  explains that empty files are not accepted. A server error page is a defect.

### FUD-06 — Submit the upload form without choosing a file

- **Priority:** High
- **Steps:**
  1. Open `/upload`.
  2. Click "Upload" without choosing a file.
- **Expected result:** The user stays on the upload page (or sees a clear
  validation message such as "Please choose a file"). A generic server
  error (HTTP 500) is a defect and should be reported as a bug.

### FUD-07 — Cancel the file picker and submit

- **Priority:** Medium
- **Steps:**
  1. Open `/upload`.
  2. Click "Choose File", then cancel the OS file picker.
  3. Click "Upload".
- **Expected result:** Same as FUD-06 — a clear validation message, no
  server error, and the page remains usable for a new attempt.

### FUD-08 — Download page lists downloadable files

- **Priority:** High
- **Steps:**
  1. Open `https://the-internet.herokuapp.com/download`.
- **Expected result:** The heading "File Downloader" is visible and at
  least one file link is listed.

### FUD-09 — Download a file and verify its name

- **Priority:** High
- **Steps:**
  1. Open `/download` and note the name of the first listed file.
  2. Click that file's link.
  3. Check the name of the file saved by the browser.
- **Expected result:** The saved file name matches the link text exactly.

### FUD-10 — Downloaded file is not empty

- **Priority:** Medium
- **Steps:**
  1. Download a file as in FUD-09.
  2. Check the saved file's size on disk.
- **Expected result:** The file size is greater than 0 bytes.

### FUD-11 — Download the same file twice

- **Priority:** Medium
- **Steps:**
  1. Download the first listed file.
  2. Download the same file again.
- **Expected result:** Both downloads succeed; the browser handles the name
  collision (for example `file (1).txt`) and neither file is corrupted.

### FUD-12 — Uploaded file becomes available for download

- **Priority:** Low
- **Steps:**
  1. Upload a file with a unique name, for example `qa-day10-<timestamp>.txt`.
  2. Open `/download` and look for that name in the list.
- **Expected result:** The uploaded file appears in the download list and
  can be downloaded with its original name.
