# Report Content – Recipe & Meal Planner (Part 1: Ch 1–3)

---

## TITLE PAGE

- **Project Title:** Recipe & Meal Planner
- **Student Name:** Harry [YOUR LAST NAME]
- **Roll No:** [YOUR ROLL NO]
- **Degree:** B.Tech (Information Technology)
- **Organization:** Winnovation Education Services Pvt. Ltd.
- **Department:** Department of Information Technology
- **College:** Guru Nanak Dev Engineering College, Ludhiana, India

---

## ABSTRACT

The Recipe & Meal Planner is a full-stack web application designed to simplify home cooking, meal planning, and grocery management. Modern households face challenges in organising weekly meals, tracking pantry inventory, and generating shopping lists efficiently. This project addresses these challenges by providing a comprehensive digital platform that integrates recipe management, meal scheduling, inventory tracking, and automated shopping list generation in a single cohesive system.

The system is built using a three-tier architecture: a React and Vite-based frontend, an Express.js and MongoDB-based backend, and a shared TypeScript workspace for type safety across layers. Users can register with email or social OAuth (Google/GitHub), create and manage personal recipes with nutritional information fetched via the USDA FoodData Central API, plan weekly meals across configurable slots (Breakfast, Lunch, Dinner, Snacks), track pantry inventory, and auto-generate shopping lists by reconciling meal plan requirements against available stock.

Household collaboration features allow multiple users to share recipes, meal plans, and inventory under a common household. Experimental results confirm that the platform delivers a seamless user experience, real-time data synchronisation, and accurate nutrition information, making it a practical and scalable solution for everyday meal management.

---

## STUDENT DECLARATION

I hereby certify that the work which is being presented in this Six Months Industrial Training report entitled **"Recipe & Meal Planner"** is an authentic record of my own work carried out at **Winnovation Education Services Pvt. Ltd.**, in partial fulfillment of the requirements for the award of the degree of **B.Tech. (Information Technology)**.

The matter presented in this report has not been submitted by me for the award of any other degree or diploma at any University or Institute.

---

## ACKNOWLEDGEMENT

I am highly grateful to **Dr. Sehijpal Singh**, Principal, Guru Nanak Dev Engineering College (GNDEC), Ludhiana, for providing me with the opportunity to carry out Six Months Industrial Training at **Winnovation Education Services Pvt. Ltd.**

The constant guidance and encouragement received from **Dr. K. S. Mann**, Head of the Department, Department of Information Technology, GNDEC Ludhiana, has been of immense help during the training and project work and is sincerely acknowledged with reverential thanks.

I express my deep sense of gratitude and sincere thanks to the Director/CEO of the Company, for valuable guidance and continuous support throughout the training period.

I also express my sincere gratitude to other faculty members of the Department of Information Technology, GNDEC, for their intellectual support and encouragement throughout the course of this work.

Finally, I am thankful to all those who directly or indirectly contributed to the successful completion of this training report.

---

## CHAPTER 1: INTRODUCTION

### 1.1 Introduction to Organisation

Winnovation Education Services Pvt. Ltd. is a leading education and technology solutions company in India, focused on bridging the gap between academic learning and industry requirements. Established with the vision of creating industry-ready professionals, Winnovation operates as a Train-to-Hire organisation, offering comprehensive skill development programmes in emerging technologies and management domains. The company works closely with universities, engineering colleges, polytechnics, and training institutes to enhance student employability through structured learning pathways and hands-on industry exposure.

Winnovation provides a wide range of services that include corporate training, academic partnerships, curriculum design, internship programmes, and placement assistance. Its core offerings span across cutting-edge domains such as Data Science, Artificial Intelligence, Machine Learning, Cybersecurity, Full Stack Development, Cloud Computing, IoT, and business management skills. By aligning its training modules with real-world industry practices, Winnovation ensures that learners gain both theoretical knowledge and practical expertise required in today's competitive job market.

The company follows a unique 360° One-Stop Solution model, integrating training, assessment, mentorship, live projects, and recruitment support into a single ecosystem. Through its Knowledge Academy and strong industry collaborations, Winnovation curates customised programmes that cater to the evolving needs of technology-driven organisations. This model enables institutions to set up Centres of Excellence (CoEs) and advanced labs on campus, fostering innovation and experiential learning among students.

With a strong presence across multiple educational institutions in North India, Winnovation has partnered with more than 20 engineering colleges and universities to deliver on-campus and online programmes with personalised trainers. Its team of industry experts and certified trainers bring real-time project experience into the classroom, helping students build practical skills and professional confidence.

Winnovation Education Services Pvt. Ltd. is committed to empowering students and professionals by transforming them into competent, future-ready individuals. Through its industry-aligned training approach, collaborative partnerships, and focus on innovation, Winnovation continues to play a significant role in shaping the next generation of skilled professionals for the global workforce.

---

### 1.2 Introduction to Project

In modern households, planning nutritious and varied meals throughout the week is a time-consuming and often disorganised process. People struggle to keep track of available pantry items, decide what to cook based on their preferences and dietary requirements, and create efficient shopping lists that avoid both over-purchasing and stock shortages. These everyday challenges collectively reduce the quality of home cooking and result in food wastage and unnecessary expenditure.

The Recipe & Meal Planner project addresses these real-world problems by providing a unified, full-stack web application that integrates recipe management, weekly meal planning, pantry inventory tracking, and automated shopping list generation into a single platform. Users can create and manage a personal library of recipes, each with detailed ingredients, step-by-step instructions, nutritional information, cooking times, and dietary tags. The USDA FoodData Central API is integrated to automatically calculate nutritional values for recipes.

The platform supports shared households, allowing multiple users to collaborate on meal plans and share recipes within a common household account. Authentication is handled through secure email-based registration with JWT tokens and social OAuth login via Google and GitHub. The project follows a modern monorepo architecture using npm workspaces, with a React and Vite frontend, an Express and MongoDB backend, and a shared TypeScript package for common types and validation schemas.

---

### 1.3 Project Category

**Category: Application or System Development**

The Recipe & Meal Planner is a full-stack web application developed to solve daily household meal management problems. It falls under the Application or System Development category as it involves end-to-end development of a client-server system with a rich user interface, RESTful APIs, database management, and third-party integrations.

#### 1.3.1 Key Aspects

**Full-Stack Web Development:**
- Covers frontend (React + Vite), backend (Express + Node.js), and database (MongoDB) layers.
- All three layers communicate through a well-defined RESTful API under `/api/v1`.

**Data-Driven Architecture:**
- User data, recipes, meal plans, and inventory are stored persistently in MongoDB.
- The shared workspace enforces consistent data schemas using Zod validation across frontend and backend.

**Third-Party Integration:**
- USDA FoodData Central API for automatic nutrition calculation.
- Google and GitHub OAuth for social authentication.

**Secondary Categories:**
- **Industry Automation:** Automates shopping list generation and inventory reconciliation.
- **Collaborative Platform:** Supports multi-user household management with shared data access.

---

### 1.4 Objectives

The objectives of this project are:
- To design and develop a full-stack web application for recipe and meal management.
- To implement secure user authentication using JWT, email verification, and OAuth.
- To enable complete CRUD operations for personal and shared recipe libraries.
- To integrate the USDA API for automatic nutritional value calculation.
- To build a weekly meal planner with configurable meal slots.
- To implement an inventory tracking system with expiry alerts.
- To auto-generate smart shopping lists from meal plans and inventory data.
- To support household collaboration with invite-code-based membership.
- To provide recipe sharing via unique public share links.
- To ensure a responsive, modern user interface using React and Vite.

---

### 1.5 Problem Formulation

Effective meal planning and grocery management remain unsolved daily challenges for most households. Users typically manage recipes in scattered locations (notebooks, bookmarks, photos), have no systematic way to plan weekly meals, manually create shopping lists that ignore already-available pantry items, and have no visibility into nutritional content of their planned meals.

Hence, the problem can be formulated as: To design and implement a unified web-based platform that allows users to manage their personal recipe library, plan weekly meals across configurable slots, track household inventory, and automatically generate optimised shopping lists by reconciling meal plan requirements against existing stock — all within a secure, collaborative, and responsive web interface accessible from any device.

---

### 1.6 Identification/Recognition of Need

The need for this system arises due to several practical challenges:

1. **Scattered Recipe Management:** Users store recipes across notebooks, bookmarked websites, and photo albums with no unified access.
2. **Inefficient Meal Planning:** Manual weekly planning is time-consuming and often inconsistent.
3. **Food Wastage:** Without inventory tracking, users repeatedly purchase items already available at home.
4. **Nutritional Blindness:** Most home cooks have no visibility into the caloric or nutritional content of their meals.
5. **Household Coordination Gap:** Families and flatmates have no shared platform to synchronise meal plans and grocery needs.
6. **Manual Shopping Lists:** Hand-written shopping lists frequently miss items or include duplicates.
7. **Growing Internet Penetration:** The ubiquity of smartphones and broadband makes a web-based solution accessible to most households.

Therefore, there is a strong need for a centralised, AI-assisted, and collaborative digital platform to streamline the entire meal management workflow.

---

### 1.7 Existing System

The current methods used for recipe and meal management are largely manual or partially automated:

- **Physical Recipe Books:** Traditional cookbooks and handwritten recipe cards offer no search, scaling, or nutritional calculation capability.
- **Bookmarked Websites:** Users bookmark recipe URLs but have no way to organise, scale, or link them to meal plans.
- **General Spreadsheets:** Some users maintain meal plans in Excel sheets, which are not mobile-friendly and lack automation.
- **Basic Recipe Apps:** Existing apps such as Yummly or Paprika offer recipe storage but lack integrated inventory tracking and automated shopping list generation tied to meal plans.
- **Grocery Apps:** Apps like AnyList or OurGroceries manage shopping lists but are not connected to recipe data or meal plans.

None of the existing solutions provide a fully integrated workflow from recipe creation → meal planning → inventory reconciliation → shopping list generation in a single platform.

---

### 1.8 Proposed System

The proposed Recipe & Meal Planner introduces a full-stack web application that integrates all meal management workflows in a single, secure, and collaborative platform.

#### 1.8.1 Unique Features of Proposed System

- Users register with email or log in via Google/GitHub OAuth.
- Email verification ensures account security before access is granted.
- JWT-based access and refresh tokens manage secure sessions.
- Full recipe CRUD with ingredients, instructions, nutritional values, dietary tags, prep/cook times, and images.
- USDA API integration for automatic nutrition calculation.
- Recipe import from external URLs.
- Dynamic serving size scaling adjusts ingredient quantities on the fly.
- Public recipe sharing via unique share links.
- Weekly meal planner with Breakfast, Lunch, Dinner, and Snack slots.
- Pantry inventory tracking with optional expiry dates and category labels.
- Auto-generated shopping lists that subtract already-available inventory.
- Household creation and invite-code-based membership for shared access.

---

### 1.9 Unique Features of the System

1. **Monorepo Architecture:** Shared TypeScript types and Zod schemas across frontend and backend eliminate data contract mismatches.
2. **Social OAuth:** Google and GitHub login reduce registration friction.
3. **USDA Nutrition API:** Automatic, accurate nutritional data without manual entry.
4. **Recipe Scaling:** Dynamic ingredient recalculation for any target serving size.
5. **Inventory Reconciliation:** Shopping list generation subtracts items already in stock.
6. **Household Collaboration:** Multiple users share a household with synchronised data.
7. **Public Recipe Sharing:** Any recipe can be shared via a unique public URL without requiring login.
8. **Email Verification & Password Reset:** Complete account security flows built-in.
9. **Demo Seed Script:** A single command seeds realistic demo data for testing and demonstrations.
10. **Responsive Design:** Fully responsive UI with collapsible sidebar on mobile and persistent navigation on desktop.

---

## CHAPTER 2: REQUIREMENT ANALYSIS AND SYSTEM SPECIFICATION

### 2.1 Feasibility Study

A feasibility study is carried out to determine whether the proposed Recipe & Meal Planner can be developed and implemented successfully within the given constraints.

#### 2.1.1 Technical Feasibility

The system is developed using Node.js and TypeScript as the primary runtime and language, leveraging their strong ecosystem support for full-stack web development. React and Vite are used for the frontend to provide fast hot-module replacement during development and optimised production builds. Express.js serves as the backend framework, known for its minimalism, performance, and extensive middleware support.

MongoDB is selected as the database for its flexible document model, which suits the variable structure of recipe and inventory data. Mongoose provides schema validation and ODM capabilities over MongoDB. The USDA FoodData Central API is publicly accessible and well-documented, making nutrition integration straightforward.

Authentication uses industry-standard JWT tokens for stateless session management, with Nodemailer handling email verification and password reset flows. Social OAuth via Passport.js integrates with Google and GitHub without complex custom implementations.

All technologies are open-source, well-maintained, and widely adopted in industry. The system runs on standard Node.js environments without specialised hardware requirements.

Hence, the project is highly technically feasible.

#### 2.1.2 Economical Feasibility

The project relies entirely on open-source technologies: Node.js, React, MongoDB Community Edition, Express.js, and associated npm libraries — eliminating licensing costs. MongoDB Atlas provides a free tier sufficient for development and small-scale deployment. The USDA FoodData Central API is free to access with a registered API key.

Development is carried out as part of an academic industrial training programme, reducing labour costs. Deployment can be done on free or low-cost cloud platforms. Maintenance costs are minimal due to the modular monorepo architecture and extensive community support.

Hence, the proposed system is economically feasible.

#### 2.1.3 Operational Feasibility

The target users are everyday home cooks and households with basic internet and smartphone access. The React-based UI is designed to be intuitive, with a persistent sidebar navigation, clear page layouts, and guided workflows for recipe creation, meal planning, and shopping list generation.

The household collaboration feature makes the platform usable by families and flatmates without requiring technical expertise. The platform is web-based, requiring no software installation beyond a modern browser.

Hence, the system is operationally feasible for everyday household use.

---

### 2.2 Software Requirement Specification (SRS)

#### 2.2.1 Data Requirements

- **User Data:** Profile information, hashed passwords, OAuth tokens, verification tokens, and household membership.
- **Recipe Data:** Title, description, ingredients (with units and quantities), step-by-step instructions, servings, prep/cook times, dietary tags, nutritional values, and image URLs.
- **Meal Plan Data:** Date, meal type (Breakfast/Lunch/Dinner/Snack), linked recipe ID, and servings.
- **Inventory Data:** Item name, quantity, unit, optional expiry date, and category.
- **Household Data:** Household name, owner, members list, and invite code.
- **Shared Schemas:** Zod validation schemas in the shared workspace enforce consistent data shapes across frontend and backend.

#### 2.2.2 Functional Requirements

The system shall:
1. Allow users to register with email and password, with email verification before first login.
2. Support login via email/password, Google OAuth, and GitHub OAuth.
3. Issue JWT access tokens (short-lived) and refresh tokens (long-lived, HTTP-only cookie).
4. Allow authenticated users to create, read, update, and delete recipes.
5. Support recipe import from external URLs.
6. Calculate nutritional values per recipe using the USDA FoodData Central API.
7. Support dynamic recipe scaling by target serving size.
8. Allow recipe sharing via unique public share links (no login required to view).
9. Allow users to plan meals for any date range across four meal slots.
10. Allow users to add, update, and delete pantry inventory items.
11. Generate shopping lists by comparing meal plan requirements against available inventory.
12. Allow users to create or join a shared household using an invite code.
13. Allow users to update their profile name and picture.
14. Support password change and forgot-password/reset-password flows.

#### 2.2.3 Performance Requirements

- API responses should be returned within 500ms for standard CRUD operations.
- The USDA API integration may introduce latency; the UI should show loading states.
- The frontend should load the initial dashboard within 2 seconds on a standard broadband connection.
- MongoDB queries should use appropriate indexes for recipe and meal plan lookups.
- The system should support multiple concurrent users without performance degradation.

#### 2.2.4 Dependability Requirements

- The system should handle MongoDB connection failures gracefully and return appropriate error responses.
- Invalid or expired JWT tokens should be rejected with 401 Unauthorised responses.
- Email verification tokens are single-use and expire after a set period.
- The backend validates all incoming request payloads using Zod schemas.
- Errors are returned with consistent JSON error response structures.

#### 2.2.5 Maintainability Requirements

- The monorepo structure separates concerns: shared types, backend API, and frontend UI are independent workspaces.
- RESTful route organisation under `/api/v1` with dedicated route files per resource.
- The shared package enforces a single source of truth for types and schemas.
- Environment variables are validated at startup to prevent misconfiguration.
- Code follows consistent TypeScript standards and is documented with comments.

#### 2.2.6 Security Requirements

- Passwords are hashed using bcrypt before storage; plaintext passwords are never stored.
- JWT secrets are stored in environment variables and never exposed in source code.
- Refresh tokens are stored in HTTP-only cookies to prevent XSS access.
- Email verification is required before login to prevent unauthorised account use.
- Account lockout is applied after repeated failed login attempts.
- User-uploaded images are validated for file type and size before storage.
- API endpoints are protected with authentication middleware; unauthenticated access returns 401.

#### 2.2.7 Look & Feel Requirements

- The UI uses a modern, clean design with a dark-compatible colour scheme.
- Sidebar navigation is collapsible on mobile and persistent on desktop.
- Forms provide real-time validation feedback.
- Loading spinners and skeleton states indicate background operations.
- The meal planner uses a calendar-style weekly grid layout.
- Recipe cards display image thumbnails, dietary tags, prep/cook times, and servings at a glance.

---

### 2.3 Validation

Validation ensures the system meets specified requirements:

1. **Schema Validation:** Zod schemas in the shared workspace validate all request payloads on both frontend (form validation) and backend (API validation), ensuring consistent data integrity.
2. **Authentication Validation:** JWT token verification middleware validates tokens on every protected route. Expired or tampered tokens are rejected.
3. **Email Verification Testing:** End-to-end flow tested from registration email receipt to token consumption and account activation.
4. **USDA API Validation:** Nutrition calculation responses validated against known ingredient values.
5. **User Acceptance Testing:** Complete walkthrough of the registration → email verification → login → recipe creation → meal planning → shopping list generation flow.

---

### 2.4 Expected Hurdles

During development and deployment, the following challenges are anticipated:

- **USDA API Rate Limits:** The USDA API may impose rate limits affecting real-time nutrition lookups.
- **OAuth Configuration Complexity:** Setting up Google and GitHub OAuth requires correct callback URL configuration in developer consoles.
- **MongoDB Schema Evolution:** As features evolve, existing documents may require migration.
- **Email Deliverability:** Transactional emails for verification and password reset may land in spam folders.
- **Token Refresh Race Conditions:** Concurrent requests with an expired access token may trigger multiple refresh calls simultaneously.
- **Cross-Origin Resource Sharing (CORS):** Correct CORS configuration is required when frontend and backend run on different origins.
- **Shared Package Build Dependency:** The shared workspace must be built before the frontend and backend can resolve its exports.

---

### 2.5 SDLC Model to be Used

The **Agile Iterative Model** is adopted for the development of this project. Development is divided into short sprints, each delivering a working increment of the system. Each sprint covers requirement refinement, design, implementation, and testing for a specific feature set.

**Reasons for Choosing the Agile Iterative Model:**
- Allows early delivery of core features (authentication, recipe CRUD) while advanced features (household, shopping list) are added in subsequent iterations.
- Supports frequent testing and immediate bug resolution.
- Enables UI/UX refinements based on usability feedback after each increment.
- Suits a monorepo development workflow where shared types evolve alongside features.
- Provides flexibility to integrate third-party APIs (USDA, OAuth) incrementally.

The Agile Iterative Model ensures flexibility, continuous delivery, and quality throughout the project lifecycle.
