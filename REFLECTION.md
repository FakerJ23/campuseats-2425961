# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
    Imperative is like giving step-by-step instructions on how to change the DOM manually with plain JavaScript. Declarative (like React) is just describing what you want the final UI to look like, and React figures out how to actually update the DOM behind the scenes.

2. Why must a component name start with a capital letter?
    It tells React the difference between standard HTML and your custom code. Lowercase tags like <h1> or <div> are treated as normal HTML, but starting with a capital letter tells React that it is a custom component you built.

3. What does a fragment <>...</> do, and why not just use a <div>?
    React forces you to return only one parent element. If you wrap everything in a <div> just to follow that rule, it adds extra useless tags to the webpage that can mess up your CSS layouts. A fragment <>...</> lets you group the elements together for React without actually adding any invisible boxes to the real DOM.

4. Name one benefit of splitting the UI into small components.
    Reusability. Instead of writing the same long chunk of code over and over, you can build a small piece (like a button or a product card) once and just plug it in wherever you need it in the app. It makes the code much cleaner and easier to fix if something breaks.

    ## Week 7

1. **Client-Side Route Guards vs. Firestore Security Rules:**
   Client-side route guards (`RoleRoute`) improve user experience by redirecting unauthorized users away from pages like `/dashboard` and `/admin`, while Firestore Security Rules enforce actual backend authorization on the database so unauthorized reads or writes are blocked even if someone bypasses the UI.

2. **Atomic Batch Updates in `approveVendor`:**
   `approveVendor` uses `writeBatch` to set `approved: true` on the vendor document and `role: 'vendor'` on the user's profile together. This ensures both updates succeed or fail atomically, preventing inconsistent states where a shop is approved without granting its owner vendor access.

3. **Category Filter and Write Protection (Digit 1 Feature):**
   Menu category filtering uses a server-side Firestore `where('category', '==', category)` query, while the `/vendors/{vendorId}/menu/{itemId}` security rule restricts writes to the shop owner (`vendorOwner(vendorId) == request.auth.uid`) or an admin, preventing students from modifying item categories or prices.

   ## Week 8

1. **Tests Written and Bugs Caught:**
   - `validation.test.js` verifies valid checkout inputs, missing fields, and rejects out-of-hours pickup times like `23:15` (catching boundary bugs where orders could be placed after closing).
   - `MenuItemCard.test.jsx` checks price formatting (`RM 7.50`), `onAdd` click callbacks, and ensures sold-out items disable the button (catching regressions where unavailable food could still be added to the cart).
   - `ProtectedRoute.test.jsx` mocks `useAuth` to verify unauthenticated guests redirect to `/login` while signed-in users reach `/orders` (catching broken route protection).
   - `features.test.js` tests `filterMenuByCategory` (Digit 1) across specific categories, `"All"`, and unknown categories (catching edge-case crashes or broken reset behavior).

2. **Deployment Steps, Live URL, and Issue Resolved:**
   I installed `firebase-tools`, authenticated with `firebase login`, initialized Hosting (`public: "dist"`, single-page app rewrite enabled) via `firebase init hosting`, and deployed using `npm run deploy` (`vite build && firebase deploy`). The live app is hosted at `https://campuseats-2425961.web.app`. During deployment, `firebase deploy` failed because `firestore.rules` was missing locally in the project root; creating `firestore.rules` with our Week 7 rules allowed both Hosting and Firestore rules to deploy cleanly.

3. **One Decision from Weeks 5–8 I Would Make Differently:**
   I would extract pure validation and filtering helpers (`validateCheckout` and `filterMenuByCategory`) into standalone modules (`src/validation.js` and `src/features.js`) and pass callbacks like `onAdd` as props from the start, rather than keeping validation inside `CheckoutForm` and reading `useCart()` directly inside `MenuItemCard`. Separating pure logic and keeping presentational cards stateless makes memoization (`React.memo`) effective immediately and allows unit and component tests to run without extra context wrappers.