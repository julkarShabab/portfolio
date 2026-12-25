# Julkar Niene Shabab — Portfolio V2

This is the complete, independent source code for the updated portfolio. It includes the pixel-art day and night themes, interactive terminal, project gallery with AI Secretary, skill panels with mouse-hover and touch support, certificates, and contact and résumé links.

Built with React 19 and Vite. All artwork, fonts, architecture diagrams and the résumé are included under `public/`. The website is static and needs no backend, database, API keys, or paid application services.

## Local development

Use Node.js 22.12+ or a newer supported LTS release (Node.js 24 LTS recommended). From this directory:

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. Normally this is http://localhost:5173.

## Option 1 — Deploy as a separate Vercel website

1. Create a **new, empty GitHub repository** with a new name, for example `portfolio-v2`. Do not initialize it with a README if you are following the commands below.
2. From the extracted project folder run:

   ```bash
   git init -b main
   git add .
   git commit -m "Initial standalone portfolio"
   git remote add origin https://github.com/YOUR_USERNAME/portfolio-v2.git
   git push -u origin main
   ```

   Replace the remote URL with the actual URL of the new repository. This archive has no Git history or configured remote.
3. In Vercel, create a new project by importing the new repository. Use Vite as the framework preset and the repository root (`./`) as the root directory.
4. The included `vercel.json` specifies the install command `npm ci`, build command `npm run build`, and output folder `dist`.
5. Deploy and use the newly assigned website URL. Leave the existing portfolio project and domain alone.

Optional after your first deployment: set the environment variable `VITE_SITE_URL` to the new website origin (for example `https://your-new-portfolio.vercel.app`) in the new project's build environment and redeploy. This sets canonical and social sharing URLs. Without it, the site still works.

## Option 2 — Host the static build without GitHub

Build the production files:

```bash
npm ci
npm run build
npm run preview
```

Open the local preview URL to verify the build. The `dist/` directory is the complete website. Serve its contents at the root of a new domain or subdomain using any static web host (Nginx, Apache, or static file hosting). You can also use the separately supplied `portfolio-v2-static.zip` to skip the build entirely.

For example, Nginx can serve the contents of `dist/` from a dedicated document root such as `/var/www/portfolio-v2`. Use a separate server block for your new hostname and configure HTTPS when publishing on the internet. All asset paths assume deployment at a domain's root, rather than a subdirectory.

For a local test with Python installed, extract the static ZIP into its own folder, open a terminal in that folder, then run:

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

Open http://127.0.0.1:8080. Opening index.html directly with a file:// URL will not work reliably because the site uses JavaScript modules.

## Edit the website

| Location | Purpose |
| --- | --- |
| `src/components/About.jsx` | About Me |
| `src/components/Experience.jsx` | Work history |
| `src/components/Skills.jsx` | Technical skills |
| `src/projects.js` | Project descriptions, technologies and links |
| `src/components/Contact.jsx`, `src/components/Links.jsx` | Contact details and social profiles |
| `public/Julkar_niene.pdf` | Downloadable résumé |
| `public/scene/` | Day and night illustration assets |
| `src/components/Terminal.jsx` | Interactive portfolio terminal |
| `src/index.css`, `src/App.css` | Styling and responsive layouts |

The résumé is retained from the original website. Check whether you want to update its portfolio URL once your new site has its own address. Font license files are included in `public/fonts/`.

## Build with your custom domain locally

Copy `.env.example` to `.env.local` and provide `VITE_SITE_URL` with the complete HTTPS origin of your new website. Run `npm run build` again. This setting is optional.
