# 매트릭스라이트 홈페이지

Astro로 만든 정적 사이트입니다. `main` 브랜치에 올라가면 Cloudflare Pages가 자동으로 빌드해 www.matrixlight.com 에 반영합니다.

## 어디를 고치면 되나

| 바꿀 것 | 파일 |
|---|---|
| 제품 사양, 구성품, 소개 문구 | `src/data/products.json` |
| 홈 화면 문구(한/영), 추천사, 연락처 | `src/data/site.ts` |
| 사진 | `public/images/` |
| 홈 화면 배치 | `src/components/Home.astro` |
| 제품 상세 페이지 배치 | `src/components/Product.astro` |
| 디자인(색, 글꼴, 간격) | `src/styles/global.css` |

## 주소

- 한국어: `/`, 제품 `/products/ml-x/`
- 영어: `/en/`, 제품 `/en/products/ml-x/`

## 로컬에서 보기

```
npm install
npm run dev
```

## Cloudflare Pages 설정

- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`
