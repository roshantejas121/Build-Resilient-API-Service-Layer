# DevMarket Bug Report

## Bug #1: Products page request loop

The products-loading effect updated `products` and also listed `products` in its dependency array. React reruns an effect whenever a dependency changes. Because the effect writes the same state value that it depends on, each response causes a render, which triggers another request, producing an unbounded request loop and eventually freezing the browser tab.

The fix is to use an empty dependency array because the effect reads no changing value from component scope. A cancellation flag also prevents a late response from updating state after unmount.

## Bug #2: Cart quantity appears stale

The quantity handler mutated an item inside the existing `cart` array and then passed that same array reference to `setCart`. React uses reference equality for state updates; reusing the array reference can make React conclude that no render is required even though an object was mutated in place.

The fix uses `map()` to return a new array and the object spread operator to return a new object for the changed item. React can then detect the new references and render the updated quantity and total.

## Verification

The corrected Products page has a mount-only effect, and the corrected Cart page uses an immutable functional state update. Both pages continue to use the centralized API service, so the UI behavior and endpoint contracts remain unchanged while the production bugs are removed.
