# Notes for Claude

- Korean is the primary language; every visible string has Korean, English, Japanese and Simplified Chinese versions. Edit all four. Korean and English sit side by side in `site.ts` and `products.json`; Japanese and Chinese are in `src/data/i18n.ts`, keyed by the English text. The build stops if a translation is missing.
- Product facts live only in `src/data/products.json`. Never invent specs; if a value is missing, leave it out and tell the owner.
- Images go in `public/images/`. Product hero shots are 2000×1500 (tall ones 1500×2000) on a flat background equal to the product's `bg` in products.json; feature images go in `public/images/f/` and are listed in each product's `features` / `steps`.
- Pick each product's background to make that product stand out; do not force one colour on every product.
- Run `npm run build` before committing; it must finish without errors.
- Work on a branch and open a pull request; the owner approves before anything reaches `main` (production).
