# Pixora website starter

A responsive static website template built with HTML, CSS and vanilla JavaScript.

## Files
- `index.html` — homepage and product detail dialog
- `styles.css` — colors, layout and responsive styling
- `script.js` — search, category filters, detail dialogs and download links
- `privacy.html` — starter privacy page

## Preview on an iPad
1. Download and unzip `pixora-website.zip` in the Files app.
2. To publish, use GitHub Pages (instructions below). A local HTML preview app can also open `index.html`, but publishing is more reliable.

## Add real downloads
Open `script.js` and find the `downloads` object.
For each item, replace `file: ""` with a path to a file you upload, for example:
`file: "downloads/my-file.pdf"`
Upload that file into the `downloads` folder. You can also use a direct HTTPS URL to a file you own or are authorized to distribute.

The current cards are demo previews. Their download buttons intentionally do not pretend to download a real file until you add a valid file path.

## Add products
1. Duplicate one `<article class="product-card">...</article>` in `index.html`.
2. Change its `data-category`, `data-title`, title, category label, and preview design.
3. Add a matching entry in the `downloads` object in `script.js`.
4. Use a unique key in `data-open` and the downloads object.

## Ad placements
There is one clearly marked ad placeholder in `index.html`.
Only insert the ad network's official code after your account and website are approved and you have checked that the host allows the code. Never ask visitors to click ads. Do not place ads so they imitate download buttons or obstruct the content.

## Publish free with GitHub Pages from an iPad
1. In Safari, open https://github.com and create a free account or sign in.
2. Tap **+** → **New repository**.
3. Name it `pixora`, choose **Public**, and create the repository.
4. Open the repository, choose **Add file** → **Upload files**.
5. Upload the contents of this folder (not the ZIP file itself): `index.html`, `styles.css`, `script.js`, `privacy.html`, plus the `downloads` folder and any files you add.
6. Commit the upload.
7. Open **Settings** → **Pages**.
8. Under **Build and deployment**, choose **Deploy from a branch**.
9. Choose branch **main** and folder **/(root)**, then Save.
10. Wait for GitHub Pages to publish. Your free address will look like `https://YOUR-USERNAME.github.io/pixora/`.

GitHub Pages is static hosting. It does not run server-side code or provide a built-in ad approval. Check each ad provider's current policies and whether it accepts your traffic and hosting setup before relying on ad revenue.

## Important
- Replace the sample contact email.
- Publish only files you created, own, or have permission to distribute.
- For Quran text/audio, use a reliable verified source and check its distribution permissions.
- Add accurate privacy, terms, and contact information before applying to ad networks.
- Free hosting and free subdomains can change their terms and availability.
