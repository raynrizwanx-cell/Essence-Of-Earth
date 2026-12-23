Build the complete Essence Of Earth website using `design.md` in this project as the single source of truth. Read the whole file before writing code.

**Stack:** React, Vite, Tailwind CSS and React Router. No backend. The site must deploy as a static site.

**Images:** Pick the images from the project's image folder. First list every file in it and show me which image you will use for the logo, hero, categories, each product and the About page. Copy them to `public/images` and keep the originals. Do not use stock or AI-generated images. If an image is missing or you are not sure which product it shows, use a plain placeholder and tell me.

**Content:**
- Use product names and descriptions exactly as written in `design.md`. Do not rewrite, correct, merge or add claims.
- Never invent prices, weights, reviews, ratings, ingredients, allergens or policies. Hide empty fields; on policy sections show "Details coming soon".
- Keep all products in one file, `src/data/products.js`, so I can edit them easily.

**Build in this order, and stop after each step so I can check it:**
1. Project setup, colour tokens, fonts, header and footer.
2. Home page.
3. Shop page with category filter, search, product cards and product detail view.
4. About and Contact pages.
5. Mobile, accessibility and SEO check.

**Ordering:** Each product has an "Order on WhatsApp" button opening `https://wa.me/918618906384` with a URL-encoded message containing the product name.

**Design:** Follow the colours, Instrument Serif and Instrument Sans type, whitespace and layout rules in `design.md`. Keep it calm and uncrowded. Take inspiration from the reference sites without copying them.

When finished, give me the commands to run and build the site, and a list of everything still missing.
