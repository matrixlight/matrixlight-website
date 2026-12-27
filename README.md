# 매트릭스라이트 홈페이지

Astro로 만든 정적 사이트입니다. `main` 브랜치에 올라가면 Cloudflare Workers가 자동으로 빌드해 https://matrixlight-website.makenidea.workers.dev 에 반영합니다. www.matrixlight.com 은 아직 연결하지 않았습니다.

## 어디를 고치면 되나

| 바꿀 것 | 파일 |
|---|---|
| 제품 사양, 구성품, 소개 문구, 액세서리 | `src/data/products.json` (액세서리는 `"category": "accessory"`) |
| 홈 화면 문구(한/영), 추천사, 연락처 | `src/data/site.ts` |
| 일본어·중국어(간체) 번역 전체 | `src/data/i18n.ts` (영어 원문이 키. 빠진 번역이 있으면 빌드가 멈추고 알려 줍니다) |
| 사진 | `public/images/` (제품 갤러리 `g/`, 키트 `k/`, 액세서리 `a/`, 후기 `t/`) |
| 사용자 매뉴얼 PDF (한/영/일) | `public/manuals/` |
| 브로슈어 PDF (한/영/일/중, `제품-언어.pdf`) | `public/brochures/` |
| 액세서리 페이지 배치 | `src/components/Accessories.astro` |
| 홈 화면 배치 | `src/components/Home.astro` |
| 제품 상세 페이지 배치 | `src/components/Product.astro` |
| 디자인(색, 글꼴, 간격) | `src/styles/global.css` |

## 주소

- 한국어: `/`, 제품 `/products/ml-x/`
- 영어: `/en/`, 제품 `/en/products/ml-x/`
- 일본어: `/ja/`, 제품 `/ja/products/ml-x/`
- 중국어(간체): `/zh/`, 제품 `/zh/products/ml-x/`
- 액세서리: `/accessories/`, `/en/accessories/`, `/ja/accessories/`, `/zh/accessories/`

## 로컬에서 보기

```
npm install
npm run dev
```

## Cloudflare Workers 설정

- Build command: `npm run build`
- Node 버전은 `.node-version`으로 고정합니다. Astro 7.4.13은 Node 22.23.4 이상이 필요합니다.
- 배포 설정은 `wrangler.jsonc`에 있고, 빌드 결과인 `dist` 폴더를 그대로 올립니다.
