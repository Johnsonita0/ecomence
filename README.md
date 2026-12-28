# ecomence

React storefront for Johnon Ime clothyLine. The backend source is maintained separately in [ecomencebaackend](https://github.com/Johnsonita0/ecomencebaackend).

The landing page stays at `/`; the full catalog and category filters are available at `/shop`.

## Run locally

1. Copy `.env.example` to `.env`.
2. Set `VITE_API_URL` to the backend API origin (locally: `http://localhost:4000`).
3. Run `npm install` and `npm run dev`.

The GitHub repository URL is not the API URL. Production defaults to `https://ecomencebaackend.vercel.app`; set `VITE_API_URL` in Vercel to override it. The API URL should be the backend origin only, without `/api/products`.

## Source layout

- `src/components` — reusable storefront UI
- `src/pages` — page-level composition
- `src/css` — global storefront styles