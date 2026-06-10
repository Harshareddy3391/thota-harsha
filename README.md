# Frontend Developer Portfolio

A modern, responsive React portfolio website with Bootstrap, theme switching, animations, contact form, GitHub stats, and Docker support.

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run locally:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production build locally:
   ```bash
   npm run preview
   ```
5. Run with Docker:
   ```bash
   docker build -t portfolio-app .
   docker run -p 3000:80 portfolio-app
   ```
6. Run with docker-compose:
   ```bash
   docker-compose up --build
   ```

## Docker

- `Dockerfile` uses a multi-stage build and Nginx to serve the app.
- `docker-compose.yml` exposes the app on port `3000`.
- `nginx.conf` configures static asset serving and redirects.

## EmailJS & Environment

Create a `.env` file (copy from `.env.example`) and set these Vite-style variables:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_GITHUB_USERNAME=your_github_username
```

Restart the dev server after changing `.env` so Vite picks up the values.
"# thota-harsha" 
