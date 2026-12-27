# ecomence

React storefront for the Wearwell clothing store. The backend source is maintained separately in [ecomencebaackend](https://github.com/Johnsonita0/ecomencebaackend).

## Run locally

1. Copy `.env.example` to `.env`.
2. Set `VITE_API_URL` to the backend API origin (locally: `http://localhost:4000`).
3. Run `npm install` and `npm run dev`.

The GitHub repository URL is not the API URL. For deployment, set `VITE_API_URL` to the deployed backend's HTTPS origin before building.

## Source layout

- `src/components` — reusable storefront UI
- `src/pages` — page-level composition
- `src/css` — global storefront styles