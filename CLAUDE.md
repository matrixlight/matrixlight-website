# Notes for Claude

- Korean is the primary language; every visible string has a Korean and an English version. Edit both.
- Product facts live only in `src/data/products.json`. Never invent specs; if a value is missing, leave it out and tell the owner.
- Images go in `public/images/` as web-sized JPG/PNG (product shots 1200×900 on #ECECE9 background).
- Run `npm run build` before committing; it must finish without errors.
- Work on a branch and open a pull request; the owner approves before anything reaches `main` (production).
