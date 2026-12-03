# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s): Gemini
- What I asked for: Help setting up the initial Vite + React project and creating the static UI components (`Header`, `VendorCard`, `MenuItemCard`, `Footer`).
- What I kept, changed or rejected, and why: I kept the component structures but customized the hardcoded data to match my own restaurant, Kafe Joe the Star at Mahallah Joe, Block Star.
- One thing the AI got wrong and how I fixed it: The AI initially provided examples using standard HTML, but I had to ensure I used standard JSX rules like replacing `class` with `className` and ensuring all tags were self-closing to prevent build errors.

## Week 2
- Tool(s): Gemini
- What I asked for: Help passing props to `MenuItemCard`, rendering lists using `.map()`, and setting up the initial state for the app.
- What I kept, changed or rejected, and why: I kept the `.map()` logic to render the menu items dynamically from an array, as it made the `App.jsx` code much cleaner and easier to manage.
- One thing the AI got wrong and how I fixed it: The AI provided the JSON menu data but forgot to include the `available: true` property in the objects. Because my `MenuItemCard` checked for this property, all my items defaulted to saying "Sold out". I fixed this by manually adding `"available": true` to every item in my JSON data.

## Week 3
- Tool(s): Gemini
- What I asked for: Step-by-step guidance to fetch data from `vendors.json`, build the lifted cart state in `App.jsx`, and implement my personal feature (Filter by category).
- What I kept, changed or rejected, and why: I kept the lifted state functions (`handleAddToCart`, `handleChangeQty`, `handlePlaceOrder`) and the array filtering logic, integrating them directly into my `App.jsx` file to make the category buttons work.
- One thing the AI got wrong and how I fixed it: When I updated the `MenuItemCard.jsx` file with the new `onAdd` prop, I ended up with a "multiple default exports" crash. The AI helped me realize the new code was pasted below the old code instead of replacing it. I fixed it by completely replacing the file contents.

## Week 4
- Tool(s): Gemini
- What I asked for: Help creating custom hooks (`useLocalStorage`, `useVendors`), setting up the `CartContext`, configuring React Router, and fixing import errors.
- What I kept, changed or rejected, and why: I kept all the suggested file structures and code for the hooks, context, and pages because they correctly matched the lab requirements. I had to adjust my file locations to fix import errors.
- One thing the AI got wrong and how I fixed it: The AI provided the code, but I initially placed the files in the wrong directories or missed creating `useVendors.js` and `useLocalStorage.js`, causing Vite import crashes. I fixed this by ensuring the files were correctly placed inside the `src/hooks/` folder.

## Week 5
- Tool(s): Gemini
- What I asked for: Guidance setting up AuthContext, AuthProvider, protected routes, and user-persisted category preferences.
- What I kept, changed or rejected, and why: Kept all provider and routing patterns; integrated `ce-category-<uid>` key format for persistent category filtering per user.
- One thing the AI got wrong and how I fixed it: Ensured `ProtectedRoute` handles the initial `loading` state to avoid flashing `/login` on refresh.

## Week 6
- **Tools:** Gemini
- **What I asked:** How to structure Firestore real-time `onSnapshot` listeners for vendors and menu subcollections, batch-write multi-vendor orders in `placeOrders`, implement `changePickupTime` and `cancelOrder` (`updateDoc`/`deleteDoc`), and query menu items by category (`where('category', '==', cat)`) for my Digit 1 personal feature.
- **What I kept or changed:** Kept the service-layer separation in `src/services/vendors.js` and `src/services/orders.js` with `useEffect` unsubscribe cleanup functions, and added null checks (`order.createdAt ? order.createdAt.toDate().toLocaleString('en-MY') : 'just now'`) so newly placed orders render cleanly before `serverTimestamp()` resolves.
- **One thing the AI got wrong:** Initially suggested combining `where('studentUid', '==', uid)` with `orderBy('createdAt', 'desc')` directly in the Firestore query, which threw a missing composite index error; changed it to sort the mapped array in JavaScript instead.

## Week 7
- **Tools:** Gemini
- **What I asked:** How to scaffold and debug role-based route guards (`RoleRoute.jsx`), vendor onboarding (`BecomeVendorPage.jsx`), admin approval (`AdminPage.jsx`), unified multi-stall vendor dashboard management (`DashboardPage.jsx`, `MenuManager.jsx`, `VendorOrders.jsx`), order owner linking (`orders.js`), and Firestore Security Rules.
- **What I kept or changed:** Kept the `writeBatch` atomic approval flow (`approveVendor`), `vendorOwnerUid` denormalization on orders, and server-side security rules restricting menu writes to `vendorOwner(vendorId) == request.auth.uid` or admins.
- **One thing the AI got wrong:** Used `react-router-dom` imports in `RoleRoute.jsx` initially instead of `react-router` (v7), which caused a module resolution error until updated to `react-router`.

## Week 8
- **Tools:** Gemini
- **What I asked:** How to configure Vitest with `jsdom`, optimize re-renders using `React.memo`, `useCallback`, `useMemo`, and `React.lazy`, write unit/component tests for `validateCheckout`, `MenuItemCard`, `ProtectedRoute`, and `filterMenuByCategory` (Digit 1), and deploy to Firebase Hosting.
- **What I kept or changed:** Kept the memoized `MenuItemCard` with `onAdd` passed via props, `useCallback`/`useMemo` in `CartProvider`, lazy-loaded chunks for `DashboardPage`/`AdminPage`/`SeedPage` with `<Suspense>` in `Layout`, and the 4 test suites in `src/__tests__/`.
- **One thing the AI got wrong:** Initially configured `npm run deploy` before creating a local `firestore.rules` file in the repo root, causing `firebase deploy` to fail until `firestore.rules` was saved locally.