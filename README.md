# Cybersecurity Portfolio

React + Vite + Tailwind + Framer Motion. All content lives in `public/config/profile.json`.

## Run
    npm install
    npm run dev

## Edit your details
Change only `public/config/profile.json`. Replace `public/resume.pdf` and `public/profile.png` to update the resume and photo.
- `github`: your profile URL (enables live stats; falls back to `githubFallback`)
- `formEndpoint`: your Formspree URL, e.g. `https://formspree.io/f/xxxxxxx`
- Skill `level` values and `statistics` are estimates; adjust to match your own numbers.
- Replace `YOUR-USERNAME` in `index.html`, `public/robots.txt` and `public/sitemap.xml` with your GitHub Pages URL.

## Deploy to GitHub Pages
If uploading through GitHub's web interface, extract the ZIP and upload its contents to the repository root; uploading the ZIP itself will not run the deployment workflow. Keep `.github/workflows/deploy.yml` in the repository. Then go to Settings > Pages and set Source to "GitHub Actions". Push the files to `main` to build and deploy.
