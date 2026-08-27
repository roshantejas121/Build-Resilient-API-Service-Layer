# DevMarket API and React State Audit

## Scope

The supplied starter repository URL was unavailable during implementation, so this working copy reconstructs the assignment’s documented DevMarket page structure and preserves the required endpoints and user flows. The refactor is intentionally limited to API access and React state correctness.

## Pre-refactor findings

| Area | Finding | Maintainability impact |
|---|---|---|
| API access | Requests were described as being scattered across Products, Product Detail, Cart, and Profile pages. | Endpoint changes required editing multiple components and made the request contract difficult to discover. |
| Base URL | `https://fakestoreapi.com` was described as hardcoded in page components. | A backend URL change could require a multi-file edit and risk inconsistent environments. |
| Authentication | Components manually retrieved `localStorage.getItem('auth_token')`. | Authentication behavior was duplicated and easy to omit or implement inconsistently. |
| Error handling | 401 responses were described as silently swallowed, logged, or shown through `alert()` depending on the page. | Users received inconsistent feedback and response policy could not be changed centrally. |
| Async style | The brief identifies mixed `.then()` and `async/await` patterns, including nested chains. | Error paths were harder to follow and service behavior was inconsistent. |
| Products state | The injected bug placed `products` in the dependency array of an effect that calls `setProducts`. | Each response changed the dependency, triggering another request and creating an infinite request loop. |
| Cart state | The injected bug mutated an item and called `setCart(cart)` with the same array reference. | React could not detect a new state reference, leaving the rendered quantity stale. |

## Refactor implemented

All API calls now pass through `src/services/api.js`. The Axios instance reads `import.meta.env.VITE_API_BASE_URL` with the documented Fake Store API fallback. A request interceptor adds `Authorization: Bearer <token>` when `auth_token` exists. A response interceptor applies one shared policy for 401, 403, and 5xx responses before rethrowing the error for page-level loading states.

`ProductsPage.jsx` now loads products with a mount-only effect (`[]`) and a cancellation guard. `ProductDetailPage.jsx`, `CartPage.jsx`, and `ProfilePage.jsx` use named service functions rather than making direct requests. The Cart quantity handler returns a new array and a new object for the changed item, preserving immutable React state updates.

## Endpoint inventory

| Service function | Method | Endpoint |
|---|---:|---|
| `getProducts` | GET | `/products` |
| `getProduct` | GET | `/products/:id` |
| `getCart` | GET | `/carts/user/:userId` |
| `addToCart` | POST | `/carts` |
| `deleteCart` | DELETE | `/carts/:id` |
| `getUser` | GET | `/users/:id` |
| `updateUser` | PUT | `/users/:id` |

## Live validation URL

The locally validated build was exposed temporarily at https://5173-i38izww8g0m8ir0kxm0ya-8d603df6.sg1.manus.computer. This URL is temporary and may expire with the sandbox.

## Verification checklist

The production build must complete with `npm run build`. The Products page must issue one request on mount rather than an unbounded sequence. A configured token must appear as an Authorization request header. Cart quantity controls must update the displayed quantity and total immediately because state updates are immutable. The service interceptor must log the shared policy for 401, 403, and 5xx responses while preserving rejected promises for the pages to handle.
