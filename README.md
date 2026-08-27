# Build Resilient API Service Layer

DevMarket is a small React marketplace demonstrating a centralized API service layer and correct React state management.

## Run locally

```bash
npm install
npm run dev
```

The app uses `https://fakestoreapi.com` by default. To configure another API, create `.env` with:

```bash
VITE_API_BASE_URL=https://fakestoreapi.com
```

Set an optional browser token with `localStorage.setItem('auth_token', 'your-token')` to verify the request interceptor in DevTools.

## Validate

```bash
npm run build
```

See [`AUDIT_REPORT.md`](./AUDIT_REPORT.md) for the pre-refactor audit, endpoint inventory, and explanation of the React bugs fixed in this submission.
