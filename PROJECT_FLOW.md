# Recipe & Meal Planner Project Flow

This document explains how the app works end to end, what you need to create manually, what the app creates during normal use, and how to test each feature in the UI.

## 1. What The App Is

Recipe & Meal Planner is a full-stack web app with three workspace packages:

- `shared`: shared TypeScript types and Zod schemas used by both frontend and backend.
- `backend`: Express + MongoDB API.
- `frontend`: React + Vite UI.

The backend exposes all APIs under `/api/v1`, and the frontend talks to those APIs through `VITE_API_BASE_URL`.

## 2. High-Level Runtime Flow

1. The backend connects to MongoDB.
2. The frontend loads and checks whether a user is already authenticated.
3. New users register, verify email, then log in.
4. After login, the app stores the access token in local storage and loads the protected dashboard.
5. From there, the user manages recipes, meal plans, inventory, shopping lists, household membership, and profile data.

## 3. What Must Exist Before You Can Test

### Required infrastructure

- Node.js and npm.
- MongoDB running locally or a MongoDB Atlas connection string.
- A valid `backend/.env` file with token secrets and email settings.

### Required environment values

The backend validates these values at startup:

- `ACCESS_TOKEN_SECRET`
- `REFRESH_TOKEN_SECRET`
- `EMAIL_USER`
- `EMAIL_PASS`

Optional but commonly used values:

- `MONGO_URI`
- `PORT`
- `CORS_ORIGIN`
- `USDA_API_KEY`
- OAuth client IDs and secrets for Google/GitHub

## 4. Startup Sequence

Run these from the repository root:

```powershell
npm install
npm run build -w shared
npm run dev -w backend
npm run dev -w frontend
```

### Why `shared` must be built first

`shared/package.json` points to `dist/index.js`, so the frontend and backend expect the compiled shared package to exist before import resolution works cleanly.

## 5. Backend Route Map

All routes are mounted under `/api/v1`.

### Health

- `GET /api/v1/health`

### Authentication

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/refresh`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/verify-email?token=...`
- `POST /api/v1/auth/forgot-password`
- `POST /api/v1/auth/reset-password`
- `POST /api/v1/auth/change-password`
- `GET /api/v1/auth/google`
- `GET /api/v1/auth/google/callback`
- `GET /api/v1/auth/github`
- `GET /api/v1/auth/github/callback`

### Recipes

- `GET /api/v1/recipes`
- `GET /api/v1/recipes/:id`
- `GET /api/v1/recipes/:id/scale?servings=...`
- `GET /api/v1/recipes/share/:shareId`
- `POST /api/v1/recipes`
- `POST /api/v1/recipes/import`
- `POST /api/v1/recipes/calculate`
- `POST /api/v1/recipes/:id/share`
- `POST /api/v1/recipes/:id/calculate-nutrition`
- `PUT /api/v1/recipes/:id`
- `DELETE /api/v1/recipes/:id`

### Meal planner

- `GET /api/v1/meal-planner?startDate=...&endDate=...`
- `PUT /api/v1/meal-planner/:id`

### Shopping list

- `GET /api/v1/shopping-list/generate?startDate=...&endDate=...`

### Inventory

- `GET /api/v1/inventory`
- `GET /api/v1/inventory/alerts`
- `POST /api/v1/inventory`
- `POST /api/v1/inventory/purchased`
- `PUT /api/v1/inventory/:id`
- `DELETE /api/v1/inventory/:id`

### Household

- `GET /api/v1/household/me`
- `POST /api/v1/household`
- `POST /api/v1/household/join`
- `POST /api/v1/household/leave`

### Uploads

- `POST /api/v1/upload`

### User profile

- `GET /api/v1/users/profile`
- `PATCH /api/v1/users/profile`

## 6. UI Flow

The router starts at `/` and redirects authenticated users to `/dashboard`.

### Public screens

1. `/register`
2. `/login`
3. `/verify-email`
4. `/forgot-password`
5. `/reset-password`
6. `/social-callback`
7. `/recipes/share/:shareId`

### Protected screens

All pages below require a valid access token:

- `/dashboard`
- `/recipes`
- `/meal-planner`
- `/inventory`
- `/shopping-list`
- `/nutrition`
- `/household`
- `/profile`

Protected pages render inside the main shell:

- top header
- collapsible sidebar on mobile
- persistent left navigation on desktop

### Main navigation order

The sidebar sends users through this flow:

1. Dashboard
2. Recipes
3. Meal Planner
4. Inventory
5. Shopping List
6. Nutrition
7. Household

The header also exposes:

- Profile
- Logout

## 7. End-To-End User Flow

### 1) Register

On `/register`, the user enters:

- first name
- last name
- email
- password

What the app creates:

- user record in MongoDB
- password hash
- email verification token
- verification email link

### 2) Verify email

The user clicks the email link and lands on `/verify-email?token=...`.

What happens:

- frontend reads the token from the URL
- frontend calls `GET /api/v1/auth/verify-email`
- backend checks the token against the stored `verificationToken`
- backend marks the user as verified and clears the token

Important note:

- This token is single-use.
- If the page or request runs twice, the first call succeeds and the second call returns `400 Invalid or expired verification token`.

### 3) Login

On `/login`, the user enters:

- email
- password

What the app creates:

- access token stored in frontend state/local storage
- refresh token cookie

What the backend checks:

- password correctness
- email verified flag
- lockout state if there were too many failed logins

### 4) Protected dashboard

After login, the user lands on `/dashboard`.

What the dashboard reads:

- current user profile
- current week meal plan
- inventory items

What it shows:

- welcome banner
- active household summary if one exists
- stock status
- today's meals
- upcoming schedule
- quick action links

### 5) Manage recipes

From `/recipes`, the user can:

- create a recipe
- edit a recipe
- delete a recipe
- import a recipe from a URL
- share a recipe
- scale serving size
- calculate nutrition

What the app needs from you:

- title
- description
- ingredients
- instructions
- servings
- prep time
- cook time
- dietary tags
- nutrition values

### 6) Build a meal plan

From `/meal-planner`, the user assigns recipes to dates and meal slots.

The planner uses:

- recipe IDs
- date ranges
- meal type: breakfast, lunch, dinner, snack
- servings per slot

### 7) Inventory

From `/inventory`, the user tracks items already at home.

What the app needs:

- item name
- amount
- unit
- optional expiry date
- optional category

### 8) Shopping list

From `/shopping-list`, the app generates a list from the meal plan and inventory state.

This is mostly derived data, not something you type from scratch.

### 9) Household

From `/household`, the user can create or join a shared household.

What the app needs:

- household name when creating one
- invite code when joining one

### 10) Profile

From `/profile`, the user can update:

- first name
- last name

## 8. What Data You Need To Add Manually

There is now a demo seed script in `backend/src/scripts/seed-demo.ts` that creates a full demo dataset for local testing.

### Data you must enter during the flow

- user account details during registration
- password and email verification link
- recipes
- meal plan slots
- inventory items
- household name or invite code
- profile name updates

### Data that is generated automatically

- user IDs
- password hashes
- verification token
- access token
- refresh token
- recipe share IDs / links
- shopping list results
- meal-plan summaries
- household invite code if it does not already exist

### Demo seed script

Run this from the repository root after setting `backend/.env` and starting MongoDB:

```powershell
npm run seed:demo -w backend
```

By default, the script clears the main demo collections and recreates:

- 2 verified users
- 1 household with a join code
- 7 recipes
- 12 inventory items
- 1 weekly meal plan

Seeded demo credentials:

- `anna@recipeplanner.demo` / `Demo@1234`
- `marcus@recipeplanner.demo` / `Demo@1234`

Invite code:

- `DEMOJOIN01`

### Data you may preload manually if you want easier testing

You do not need these to launch the app, but they help testing:

- 1 test user in MongoDB Atlas or locally
- 1 household record
- 3 to 5 sample recipes
- 5 to 10 inventory items
- 1 week of meal plan records

If you want to simulate a realistic demo dataset, create those documents after the first login, or insert them through a MongoDB script.

## 9. Field Reference For Testing

### Register payload

- `firstName`
- `lastName`
- `email`
- `password`

### Recipe payload

- `title`
- `description`
- `ingredients[]`
- `instructions[]`
- `imageUrl` optional
- `servings`
- `prepTime`
- `cookTime`
- `dietaryTags[]`
- `nutrition`
- `sourceUrl` optional

### Ingredient object

- `id` must be a UUID
- `name`
- `amount`
- `unit`

Allowed units include:

- `g`, `kg`, `ml`, `l`, `tsp`, `tbsp`, `cup`, `pcs`, `oz`, `lb`
- `piece`, `slice`, `clove`, `whole`, `pinch`, `dash`, `to taste`
- `unit`, `each`, `can`, `box`, `bottle`, `pkg`, `packet`, `bag`
- `head`, `bunch`, `sprig`, `leaf`, `gallon`, `quart`, `pint`, `fl oz`

### Inventory item

- `name`
- `amount`
- `unit`
- `expiryDate` optional
- `category` optional

Categories include:

- Produce
- Dairy
- Pantry
- Meat
- Frozen
- Spices
- Other

### Household

- create: `name`
- join: `inviteCode` (10 characters)

### Meal plan slot

- `id`
- `recipeId`
- `mealType`
- `servings`
- `isCooked` optional

### Date query shapes

- meal planner and shopping list use `startDate` and `endDate`
- recipe scaling uses `servings`

## 10. Recommended Test Order

Use this order so each feature has the data it depends on:

1. Start MongoDB.
2. Start the backend.
3. Start the frontend.
4. Register a new user.
5. Verify the email link.
6. Log in.
7. Create a household or join one.
8. Create 1 or 2 recipes.
9. Add inventory items.
10. Build a meal plan.
11. Generate the shopping list.
12. Open dashboard and confirm all counts update.

## 11. Common Issues

### `Failed to resolve entry for package "@recipe-planner/shared"`

This means the `shared` workspace has not been built yet.

Fix:

```powershell
npm run build -w shared
```

### Email verification returns `400` after a `200`

That usually means the token was already consumed once. The verification link is single-use.

### Backend refuses to start

Check `backend/.env` for valid:

- `ACCESS_TOKEN_SECRET`
- `REFRESH_TOKEN_SECRET`
- `EMAIL_USER`
- `EMAIL_PASS`

### Frontend cannot talk to backend

Confirm the frontend points to the correct API URL:

- `VITE_API_URL`
- `VITE_API_BASE_URL`

## 12. Quick Summary

- Create a user first.
- Verify email before login.
- Log in to unlock all protected pages.
- Recipes and inventory are user-entered.
- Shopping list is derived.
- Meal planner is built from recipes.
- Household data can be created or joined during the flow.
- No seed script is present in the repo, so initial data is either created through the UI or inserted manually.