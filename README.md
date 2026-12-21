# Hirusha Madhushan | Portfolio

React and Vite site for https://madushanhm.github.io/ with local fonts and no backend.

## Local development

Use Node 24 and npm. Run `npm ci`, then `npm run dev` and visit the URL Vite prints. Run `npm test` to build and check the production assets. Use `npm run preview` to serve the built site.

## Editing

- Update the projects array, profile, navigation, skills and contact details in main.jsx. Check the linked public repositories and [GitHub profile](https://github.com/madushanHM/madushanHM) before changing claims. Update index.html for search metadata.
- Edit style.css for theme, breakpoints, motion and print layout. The artwork is public/knot.webp. To regenerate it, install NumPy and Pillow and run `python knot.py`.
- Replace public/Hirusha-Madhushan-CV.pdf with your own CV or regenerate it from the print layout. With Vite running at http://localhost:5173, install Python Playwright and Chromium, check the executable path in verify.py, then run `python verify.py`. This overwrites the CV, checks navigation and overflow at four widths and saves screenshots in /tmp. Review the PDF before publishing.
- Commit package-lock.json after dependency changes. Generated dist and node_modules stay local.

## Free GitHub Pages deployment

In [Pages settings](https://github.com/madushanHM/madushanHM.github.io/settings/pages), choose **GitHub Actions** under Build and deployment → Source. Push to main or run **Portfolio** manually under Actions. The workflow installs locked dependencies, tests the build and deploys dist. Check the deployment URL in the workflow summary. This is a user site, so Vite uses the domain root. No custom domain, paid hosting or additional secrets are needed.

Keep Pages set to GitHub Actions. Publishing the main branch directly serves uncompiled JSX and can overwrite the working Vite deployment. The Portfolio workflow checks the live HTML against dist/index.html after publishing.

The four WebP images in public/projects are captures of ClearSpend with sample transactions, the Java Member6_Demo terminal output, the Tkinter app with sample tasks and the Frontend Labs café exercise. Replace them with real 8:5 captures when the apps change. Edit the projects array in main.jsx and include a demo URL only for a working deployment. The certifications were confirmed by Hirusha. Keep the mobile knot-small.webp variant in sync with knot.webp.
