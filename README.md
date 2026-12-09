# UniVault — University PDF Library

A responsive, static PDF library that can be hosted free on **Netlify through GitHub**. Browse resources by course, university, and document type; search, preview, and download PDFs.

## Test Link - https://univaultbysagar.netlify.app/

## Included courses

- Undergraduate: BA, BBA, B.Com, BCA
- Postgraduate: MA, MBA, M.Com, MCA

## Add your PDFs

1. Open the repository on GitHub.
2. Create folders under `assets/pdfs/` using this structure:

```text
assets/
  pdfs/
    BA/
      Manipal University/
        BA syllabus.pdf
    BBA/
      Amity University/
        BBA programme guide.pdf
    B.Com/
      LPU/
        BCom fee structure.pdf
    BCA/
      Manipal University Jaipur/
        BCA syllabus.pdf
    MA/
    MBA/
    M.Com/
    MCA/
```

3. Upload your PDF files into the correct university folder.
4. Open `app.js` and add one entry inside the `documents` array for every PDF:

```js
{
  title: "BCA Programme Guide",
  course: "BCA",
  university: "Manipal University Jaipur",
  type: "Programme Guide",
  date: "2026-11-20",
  file: "assets/pdfs/BCA/Manipal University Jaipur/BCA Programme Guide.pdf"
}
```

Use one of these exact course names: `BA`, `BBA`, `B.Com`, `BCA`, `MA`, `MBA`, `M.Com`, `MCA`.

Suggested document types: `Syllabus`, `Fee Structure`, `Programme Guide`, `Exam Pattern`, `Sample Paper`, `Admission`, `Other`.

**Important:** The sample entry in `app.js` is commented out, so the website starts with an empty library. Replace it with your real PDF entries. `pdfs.json` is an example reference only; the website currently reads the `documents` array in `app.js`.

## Deploy on Netlify

1. Create a new GitHub repository, for example `university-pdf-library`.
2. Upload all files and folders from this project to the repository root.
3. Sign in to Netlify and choose **Add new site → Import an existing project**.
4. Connect GitHub and select your repository.
5. Build command: leave blank.
6. Publish directory: `.` (a single dot).
7. Click **Deploy site**.

Whenever you add PDFs and update `app.js` in GitHub, Netlify automatically redeploys the site.

## Notes

- This is a static website: PDFs are stored in your GitHub repository and served by Netlify. There is no upload dashboard or private login.
- Anyone with the website link can view and download files. Do not upload confidential or restricted documents.
- Keep PDFs reasonably sized; GitHub has file-size limits. For a large collection, use external object storage and update each `file` path.
