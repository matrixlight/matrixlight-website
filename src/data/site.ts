// 사이트 전체 문구. 한국어(ko)와 영어(en)를 나란히 둡니다. 일본어(ja)와 중국어(zh)는 i18n.ts에 있습니다.
// Site-wide copy. Korean (ko) and English (en) side by side; Japanese and Chinese live in i18n.ts.
import { ui, dict } from './i18n';

export type Lang = 'ko' | 'en' | 'ja' | 'zh';

/** 언어 전환 버튼 순서. tag는 HTML lang / hreflang 값입니다. */
export const languages: { id: Lang; label: string; name: string; tag: string }[] = [
  { id: 'ko', label: 'KO', name: '한국어', tag: 'ko' },
  { id: 'en', label: 'EN', name: 'English', tag: 'en' },
  { id: 'ja', label: 'JP', name: '日本語', tag: 'ja' },
  { id: 'zh', label: 'CN', name: '简体中文', tag: 'zh-Hans' },
];

export const contact = {
  phone: '010-7232-2888',
  phoneIntl: '+82-10-7232-2888',
  email: 'csmatrixlight@gmail.com',
};

// 브로슈어 PDF 폴더 (public/brochures/). 파일 이름은 `제품-언어.pdf`이고 네 언어가 모두 있어야 합니다.
export const assetBase = '/brochures/';

// 회사 연혁 (matrixlight.com 연혁 페이지 한국어판 기준)
export const history = [
  { d: '2008.01', ko: "매트릭스라이트 설립", en: "Matrix Light founded" },
  { d: '2008.03', ko: "LED를 이용한 ENG 카메라 조명장치로 기술특허 획득", en: "Patent granted for an LED ENG camera lighting device" },
  { d: '2008.03', ko: "ML-80 LED Light 제품 개발 완료 및 판매 개시", en: "ML-80 LED Light developed and launched" },
  { d: '2008.07', ko: "KBS한국방송을 선두로 주요 방송사에 ML-80 LED Light 납품 시작", en: "ML-80 deliveries begin to major broadcasters, starting with KBS" },
  { d: '2009.05', ko: "(주)한국에빅스를 선두로 주요 방송장비 업체와 국내 대리점 계약", en: "Korean dealer agreements with major broadcast equipment companies, starting with AVIX Korea" },
  { d: '2010.01', ko: "경찰청을 비롯한 주요 국가기관에 Matrix Light 제품 납품 시작", en: "Deliveries begin to major government agencies, including the Korean National Police Agency" },
  { d: '2010.04', ko: "ML-7 LED Light 제품 개발 완료", en: "ML-7 LED Light developed" },
  { d: '2010.04', ko: "KOBA 2010 전시회 참가", en: "Exhibited at KOBA 2010" },
  { d: '2010.07', ko: "주요 방송사에 ML-7 LED Light 납품 시작", en: "ML-7 deliveries begin to major broadcasters" },
  { d: '2010.12', ko: "일본 Japan Broadcasting System사와 수출 및 총판 계약, 일본 수출 시작", en: "Export and distribution agreement with Japan Broadcasting System; exports to Japan begin" },
  { d: '2011.05', ko: "일본 총판을 통해 NHK를 비롯한 일본 주요 방송·언론사에 제품 보급", en: "Products supplied to NHK and other major Japanese broadcasters and press through our Japanese distributor" },
  { d: '2011.06', ko: "주식회사 매트릭스라이트로 법인 전환", en: "Incorporated as Matrix Light Co., Ltd." },
  { d: '2011.11', ko: "가변출력 전원공급장치로 기술특허 획득", en: "Patent granted for a variable-output power supply" },
  { d: '2013.05', ko: "ML-PB1 Power Bank 출시", en: "ML-PB1 Power Bank launched" },
  { d: '2013.08', ko: "ML-PB1L Power Bank 출시", en: "ML-PB1L Power Bank launched" },
  { d: '2013.10', ko: "KES(한국전자전) 전시회 참가", en: "Exhibited at KES (Korea Electronics Show)" },
  { d: '2016.05', ko: "ML-9 LED Light 출시", en: "ML-9 LED Light launched" },
  { d: '2016.05', ko: "ML-115R 출시", en: "ML-115R launched" },
  { d: '2016.05', ko: "ML-SG4K 출시", en: "ML-SG4K launched" },
  { d: '2016.05', ko: "KOBA 2016 전시회 참가", en: "Exhibited at KOBA 2016" },
  { d: '2017.07', ko: "미국 NASA 제트추진연구소(JPL)에 ML-9 LED Light 수출", en: "ML-9 LED Light exported to NASA Jet Propulsion Laboratory (JPL), USA" },
  { d: '2019.09', ko: "ALL LIGHT 1·2·4 LED Light 출시", en: "ALL LIGHT 1 \u00b7 2 \u00b7 4 LED Light launched" },
  { d: '2022.07', ko: "ML-AL5 LED Light 출시", en: "ML-AL5 LED Light launched" },
  { d: '2023.07', ko: "ML-TC1 Total Controller 출시", en: "ML-TC1 Total Controller launched" },
  { d: '2024.03', ko: "ML-SL5 LED Light 출시", en: "ML-SL5 LED Light launched" },
  { d: '2024.03', ko: "ML-PS1 전원공급장치 출시", en: "ML-PS1 power supply launched" },
  { d: '2024.07', ko: "ML-SLPS1 Star Link Power Supply 출시", en: "ML-SLPS1 Starlink Power Supply launched" },
  { d: '2024.08', ko: "ML-9 LED Light 모듈 업그레이드", en: "ML-9 LED Light module upgraded" },
  { d: '2024.08', ko: "ML-WBC1 White Balance Chart 출시", en: "ML-WBC1 White Balance Chart launched" },
  { d: '2025.04', ko: "ML-X AI LED Light 출시", en: "ML-X AI LED Light launched" },
];

// 주요 고객사 (matrixlight.com 고객사 페이지 기준)
export const clients = {
  logos: ['kbs', 'sbs', 'mbc', 'ytn', 'mbn', 'jtbc', 'tvchosun'],
  overseas: [
    { name: 'NHK', ko: '일본', en: 'Japan' },
    { name: 'Yomiuri', ko: '일본', en: 'Japan' },
    { name: 'FUJI TV', ko: '일본', en: 'Japan' },
    { name: 'CNN', ko: '미국', en: 'USA' },
    { name: 'Reuters', ko: '미국', en: 'USA' },
    { name: 'CCTV', ko: '중국', en: 'China' },
  ],
  // 주요 기관 (대표가 2026-12 제공한 목록)
  sectors: [
    { ko: '공공기관', en: 'Public institutions', names: [{ ko: '청와대', en: 'Cheong Wa Dae' }, { ko: '대한민국 국회', en: 'National Assembly of Korea' }, { ko: '경찰청', en: 'Korean National Police Agency' }, { ko: '소방청', en: 'National Fire Agency' }, { ko: '산림청', en: 'Korea Forest Service' }, { ko: '대전시청', en: 'Daejeon City Hall' }] },
    { ko: '학교', en: 'Schools', names: [{ ko: '서울대학교', en: 'Seoul National University' }, { ko: '중앙대학교', en: 'Chung-Ang University' }, { ko: '한양대학교', en: 'Hanyang University' }] },
    { ko: '병원', en: 'Hospitals', names: [{ ko: '세브란스병원', en: 'Severance Hospital' }] },
    { ko: '종교기관', en: 'Religious organisations', names: [{ ko: '순복음교회', en: 'Full Gospel Church' }, { ko: '사랑의교회', en: 'SaRang Church' }] },
    { ko: '연구소', en: 'Research institutes', names: [{ ko: '미국 NASA 제트추진연구소(JPL)', en: 'NASA Jet Propulsion Laboratory (JPL), USA' }] },
    { ko: '해외 방송사·언론사·제작사', en: 'Overseas broadcasters, press and production companies', names: [{ ko: 'CNN', en: 'CNN' }, { ko: 'NHK', en: 'NHK' }, { ko: 'Yomiuri', en: 'Yomiuri' }, { ko: 'FUJI TV', en: 'FUJI TV' }, { ko: 'CCTV', en: 'CCTV' }, { ko: 'Reuters', en: 'Reuters' }] },
  ],
};

// 대리점 (matrixlight.com 대리점 페이지 기준)
export const dealers = [
  { region: 'kr', ko: '대한민국', en: 'Korea', name: 'PSCOM', web: 'www.pscom.co.kr', tel: '+82-2-3275-1175' },
  { region: 'kr', ko: '대한민국', en: 'Korea', name: 'MF SOLUTION', web: 'www.mfsol.co.kr', tel: '+82-31-966-1148' },
  { region: 'kr', ko: '대한민국', en: 'Korea', name: 'SEOUL MEDIA TECH', web: 'www.seoulmediatec.com', tel: '+82-2-2637-0531' },
  { region: 'intl', ko: '미국', en: 'USA', name: 'B&H', web: 'www.bhphotovideo.com', tel: '+1-800-606-6969' },
  { region: 'intl', ko: '미국', en: 'USA', name: 'KAMERA TOOLS', web: 'www.kameratools.com', email: 'sales@kameratools.com' },
  { region: 'intl', ko: '일본', en: 'Japan', name: 'JAPAN BROADCAST SYSTEMS', web: 'www.jbs-inc.jp', tel: '+81-6-7670-2121' },
  { region: 'intl', ko: '아랍에미리트', en: 'UAE', name: 'UNITED BROADCAST', web: 'www.unitedbroadcast.com', tel: '+971-4-282-7171' },
];

// 회사 위치
export const location = {
  ko: '(10550) 경기도 고양시 덕양구 삼원로 63 고양아크비즈 지식산업센터 3층 F314·F315·F316호',
  en: 'F314–F316, 3F, Goyang ArcBiz, 63 Samwon-ro, Deogyang-gu, Goyang-si, Gyeonggi-do 10550, Republic of Korea',
  mapEmbed: 'https://maps.google.com/maps?f=q&source=s_q&hl=ko&q=(%EC%A3%BC)%EB%A7%A4%ED%8A%B8%EB%A6%AD%EC%8A%A4%EB%9D%BC%EC%9D%B4%ED%8A%B8&aq=0&ie=UTF8&t=m&z=16&iwloc=A&output=embed',
  google: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('경기도 고양시 덕양구 삼원로 63'),
  naver: 'https://map.naver.com/p/search/' + encodeURIComponent('고양아크비즈 지식산업센터'),
};

export const categories = [
  { id: 'all', ko: '전체', en: 'All' },
  { id: 'top', ko: '카메라 탑', en: 'Camera-top' },
  { id: 'spot', ko: '스팟·선건', en: 'Spot & sun gun' },
  { id: 'studio', ko: '스튜디오', en: 'Studio' },
  { id: 'power', ko: '전원', en: 'Power', ja: '電源', zh: '电源' }, // 사양의 'Power'(소비 전력)와 뜻이 달라 직접 적습니다.
  { id: 'accessory', ko: '액세서리', en: 'Accessories' },
];

// matrixlight.com 홈에 게시된 추천사 원문 (사진: public/images/t/)
export const testimonials = [
  { img: 'jeong-minwook', ko: '최고의 품질에 만족합니다. 긴박한 취재 환경에서 언제나 신뢰할 수 있는 조명입니다.', en: 'Satisfied with the best quality. It is always a reliable light in a pressing environment.', byKo: '정민욱', byEn: 'Jeong Min-wook', orgKo: 'KBS 보도국 영상취재팀', orgEn: 'KBS News cameraman' },
  { img: 'kim-yongmo', ko: '매트릭스라이트 ML-9 제품은 디자인이 매우 직관적이고 편리한 조작이 가능합니다.', en: 'The Matrix Light ML-9 has a very intuitive design and is easy to operate.', byKo: '김용모', byEn: 'Kim Yong-mo', orgKo: 'KBS 보도국 영상취재팀', orgEn: 'KBS News cameraman' },
  { img: 'lee-byungjoo', ko: '여러 장비를 써 봤지만 역시 결론은 매트릭스라이트 제품입니다.', en: "I've tried various equipment, but the final choice is Matrix Light.", byKo: '이병주', byEn: 'Lee Byung-joo', orgKo: 'SBS 보도국 영상취재팀', orgEn: 'SBS News cameraman' },
  { img: 'si-chulwoo', ko: '영상 취재에 꼭 필요한 필수장비라고 생각합니다. 압도적인 밝기와 품질에 만족하고 있습니다.', en: 'I think it is essential equipment for video coverage. I am satisfied with the overwhelming brightness and quality.', byKo: '시철우', byEn: 'Si Chul-woo', orgKo: 'YTN 보도국 영상취재팀', orgEn: 'YTN News cameraman' },
  { img: 'kang-doomin', ko: '10년이 넘게 매트릭스라이트만을 사용하고 있습니다. 매트릭스라이트는 신뢰할 수 있는 제품입니다.', en: "I've only been using Matrix Light for over a decade. Matrix Light is a reliable product.", byKo: '강두민', byEn: 'Kang Doo-min', orgKo: 'MBN 보도국 영상취재팀', orgEn: 'MBN News cameraman' },
  { img: 'garry-rutherford', ko: '지금까지 써 본 장비 중 가장 놀랍고 훌륭한 장비입니다.', en: "Matrix Light is the most amazing and wonderful piece of equipment I've ever used.", byKo: 'Garry Rutherford', byEn: 'Garry Rutherford', orgKo: '캐나다 CTV 뉴스 카메라맨', orgEn: 'CTV News cameraman, Canada' },
];

export const accGroups = [
  { id: 'power', ko: '배터리·충전기·전원부', en: 'Batteries, chargers & power' },
  { id: 'cable', ko: '전원 케이블', en: 'Power cables' },
  { id: 'mount', ko: '마운트·브래킷', en: 'Mounts & brackets' },
  { id: 'shape', ko: '디퓨저·반도어', en: 'Diffusers & barn doors' },
  { id: 'carry', ko: '케이스·스탠드', en: 'Cases & stands' },
];

const copy = {
  ko: {
    metaTitle: '매트릭스라이트 | 방송용 LED 조명',
    metaDesc: '2008년부터 방송 촬영기자를 위한 LED 조명을 설계하고 만드는 국내 제조사. ENG 카메라 조명, 스튜디오 조명, 생중계 전원.',
    nav: { products: '제품', mlx: 'ML-X', acc: '액세서리', field: '현장', about: '회사', support: '지원', contact: '문의' },
    idxTitle: '제품',
    idxNote: '방송 현장을 위해 설계하고 국내에서 만듭니다.',
    gallery: '사진',
    of: '/',
    prev: '이전', next: '다음',
    highlights: '핵심',
    photometric: '광도 데이터', photoNote: '거리별 조도 (lux / fc)', dims: '치수', dimsNote: '단위: mm',
    manualsTitle: '사용자 매뉴얼',
    langs: { ko: '한국어', en: 'English', ja: '日本語', zh: '简体中文' },
    accTitle: '액세서리',
    accText: '배터리, 충전기, 케이블, 마운트, 디퓨저. 현장에 맞게 구성을 더하세요.',
    accMore: '그 밖의 부속',
    accMoreNote: '사진 없이 목록으로만 안내합니다. 가격과 재고는 문의해 주세요.',
    fits: '호환',
    allAcc: '액세서리 전체 보기',
    voices: '현장의 목소리',
    voicesText: '매일 카메라를 드는 사람들이 말합니다.',
    inquiry: '문의하기',
    heroTitle: '뉴스가 시작되는 순간의 빛',
    heroText: '2008년부터 방송 촬영기자를 위한 LED 조명을 직접 설계하고 만들어 왔습니다. 국내 지상파 보도국 ENG 카메라 조명의 90% 이상이 매트릭스라이트입니다.',
    heroCta1: 'ML-X 살펴보기',
    heroCta2: '전체 제품',
    heroAlt: '기자회견장에서 카메라에 매트릭스라이트 ML-9을 달고 취재하는 촬영기자들',
    heroCap: '현장의 ML-9',
    stmtTitle: '뉴스를 찍는 사람들과 함께 만든 조명',
    stmtText: '직접 장비를 쓰며 얻은 현장의 목소리를 기획 단계부터 반영합니다. 설계, 조립, A/S까지 모두 국내에서 합니다.',
    figs: [['90%+', '지상파 보도국 ENG 조명 점유율'], ['98.7%', '고객 만족도'], ['당일', 'A/S 처리']],
    mlxNew: '신제품',
    mlxTitle: 'ML-X\n스스로 빛을 맞추는 조명',
    mlxText: 'AI 버튼을 누르면 멀티스펙트럼 센서가 주변 빛을 읽고 밝기와 색온도를 자동으로 맞춥니다. 촬영기자는 구도와 피사체에만 집중하면 됩니다.',
    mlxKeys: [['2,200 lm', '터보 모드, 220W 백열전구 수준'], ['CRI ≤ 96', '고연색 LED'], ['2800–6500K', '100K 단위 조절'], ['IP67', '전원 커넥터까지 방수']],
    mlxCta: '전체 사양 보기',
    quoteCta: '구매·견적 문의',
    lineup: '제품 라인업',
    details: '자세히',
    fieldTitle: '뉴스가 있는 곳에',
    mlxPressCap: 'ML-X · 기자회견 현장',
    fieldText: '기자회견, 속보 현장, 빗속과 야간 취재까지. KBS, SBS, MBC, YTN, MBN 촬영기자의 카메라 위에서 매일 쓰입니다.',
    studioTitle: '스튜디오를 위한 ALL LIGHT',
    studioText: '풀 RGB 컬러 소프트 패널. DMX-512와 전용 앱(블루투스)으로 제어합니다. 뉴스룸 세트부터 크로마키까지.',
    studioAlt: 'ALL LIGHT 조명으로 구성한 방송 스튜디오',
    control: '제어',
    studioCta: 'ALL LIGHT 자세히',
    aboutTitle: '회로부터 하우징까지, 국내에서',
    aboutText: '(주)매트릭스라이트는 2008년 설립한 순수 국내 LED 조명 제조사입니다. PCB 설계, LED 실장, 하우징 가공, 펌웨어, 검수까지 직접 합니다.',
    steps: [['연구개발', '광학·전원 설계'], ['PCB 설계', '구동 회로'], ['SMT 실장', 'LED·부품'], ['정밀 가공', '방열 하우징'], ['펌웨어', 'MCU 프로그래밍'], ['품질 검사', '전수 검사']],
    cncAlt: 'CNC 가공기에서 하우징을 가공하는 모습',
    hqAlt: '고양 아크비즈 지식산업센터 사옥',
    supportTitle: '고객지원',
    supportText: '구입일로부터 1년 무상 보증. 제품을 서비스센터로 보내고 증상을 알려 주시면 점검 후 연락드립니다. 대부분 당일 처리합니다.',
    downloads: '매뉴얼·브로슈어',
    manual: '매뉴얼',
    brochure: '브로슈어',
    svcTitle: 'A/S 안내', svcText: '고장이 의심되면 아래 순서대로 접수해 주세요. 점검 후 바로 연락드립니다.',
    svcContact: '연락처', svcKr: '국내 A/S', svcIntl: '해외 A/S', svcCenter: '서비스센터',
    svcSteps: [
      ['고장 여부 확인', '사용설명서의 \'고장신고 전 확인사항\'을 먼저 확인해 주세요. 고장이 아닌데 서비스를 요청하면 보증기간 안이라도 소정의 비용이 듭니다.'],
      ['전화·이메일 접수', '국내는 전화, 해외는 이메일로 접수합니다. 제품 일련번호, 구입일자, 구입처, 고장 내용을 알려 주시면 더 빨리 처리됩니다.'],
      ['제품 발송 또는 방문', '구입일자가 적힌 영수증과 함께 제품을 본사나 대리점으로 보내거나 서비스센터를 방문해 주세요.'],
      ['점검 후 연락', '도착한 제품을 신속히 점검하고 연락드립니다. 대부분 당일 처리합니다.'],
    ],
    svcWarranty: '보증 기준',
    svcFree: ['무상 보증기간은 구입일로부터 1년입니다.', '무상 서비스에는 구입일자가 적힌 영수증이 필요합니다.'],
    svcPaid: ['고객 과실, 천재지변, 도난·분실, 사고, 오용으로 인한 고장', '임의로 수리·개조한 제품과 정상적인 마모', '정품이 아닌 부속품 사용으로 생긴 고장', '고장이 아닌 경우의 서비스 요청'],
    svcFreeL: '무상', svcPaidL: '유상 (보증기간 내 포함)',
    historyTitle: '연혁', historyText: '2008년 ML-80으로 시작해 방송 현장과 함께 제품을 늘려 왔습니다.', fHistory: '연혁',
    clientsTitle: '주요 고객사', clientsText: '국내 지상파·종편·보도 채널을 비롯해 해외 방송사와 언론사, 공공기관과 교육·의료·종교·연구 현장에서 매트릭스라이트를 씁니다.', clientsKr: '국내 방송사', clientsIntl: '해외', clientsSectors: '주요 기관',
    dealersTitle: '대리점', dealersText: '가까운 대리점에서도 제품 상담과 구입이 가능합니다.', dealersKr: '국내', dealersIntl: '해외', web: '웹사이트',
    locTitle: '오시는 길', locText: '경기도 고양시 고양아크비즈 지식산업센터 3층에 있습니다.', locAddr: '주소', locTel: '전화', locMail: '이메일', mapGoogle: 'Google 지도', mapNaver: '네이버 지도', mapTitle: '매트릭스라이트 위치 지도', fClients: '주요 고객사', fDealers: '대리점', fLocation: '오시는 길',
    storeTitle: '상세한 제품 설명과 가격을 안내해 드립니다',
    storeText: '제품 선택부터 키트 구성, 견적까지 전화나 이메일로 문의해 주세요. 담당자가 현장에 맞는 제품을 자세히 설명하고 가격을 안내해 드립니다.',
    emailUs: '이메일 문의',
    callUs: '전화 상담',
    company: '(주)매트릭스라이트 · 대표 전성훈 · 사업자등록번호 107-87-54128 · 통신판매업 2008-서울영등포-0109 · 경기도 고양시 덕양구 삼원로 63 고양아크비즈 지식산업센터 3층 F314~F316',
    fProducts: '제품', fSupport: '지원', fCompany: '회사',
    fLinks: { warranty: '보증·A/S', downloads: '자료실', about: '회사소개' },
    specs: '사양',
    kits: '구성품',
    kitsTbd: '구성품 목록은 확인 후 추가합니다.',
    backToProducts: '제품 목록',
    home: '홈',
    learnMore: '더 알아보기',
    buy: '구매 문의',
    overview: '개요',
    seeSpecs: '사양 보기',
    keyFigures: '숫자로 보는',
    explore: '라인업 살펴보기',
    otherProducts: '다른 제품',
    docs: '자료 내려받기',
    readyTitle: '현장에 맞는 구성을 안내해 드립니다',
    readyText: '가격, 키트 구성, 납기는 전화나 이메일로 바로 답해 드립니다.',
  },
  en: {
    metaTitle: 'Matrix Light | LED lighting for broadcast',
    metaDesc: 'Korean maker of LED lights for broadcast camera crews since 2008. ENG camera lights, studio lights and live-broadcast power.',
    nav: { products: 'Products', mlx: 'ML-X', acc: 'Accessories', field: 'Field', about: 'Company', support: 'Support', contact: 'Contact' },
    idxTitle: 'Products',
    idxNote: 'Designed for broadcast crews, made in Korea.',
    gallery: 'Photos',
    of: '/',
    prev: 'Previous', next: 'Next',
    highlights: 'Highlights',
    photometric: 'Photometric data', photoNote: 'Illuminance by distance (lux / fc)', dims: 'Dimensions', dimsNote: 'Unit: mm',
    manualsTitle: 'User manuals',
    langs: { ko: '한국어', en: 'English', ja: '日本語', zh: '简体中文' },
    accTitle: 'Accessories',
    accText: 'Batteries, chargers, cables, mounts and diffusers. Build the kit your shoot needs.',
    accMore: 'More parts',
    accMoreNote: 'Listed without photos. Contact us for prices and stock.',
    fits: 'Fits',
    allAcc: 'All accessories',
    voices: 'From the field',
    voicesText: 'Words from the people who carry a camera every day.',
    inquiry: 'Contact us',
    heroTitle: 'Light for the moment the news breaks',
    heroText: 'Since 2008, Matrix Light has designed and built LED lights for broadcast camera crews. Over 90% of ENG camera lights in Korean network newsrooms are ours.',
    heroCta1: 'Discover ML-X',
    heroCta2: 'All products',
    heroAlt: 'Camera crews at a press conference with Matrix Light ML-9 mounted on their cameras',
    heroCap: 'ML-9 on site',
    stmtTitle: 'Built with the people who shoot the news.',
    stmtText: 'We use our own lights in the field and bring camera crews into product planning from day one. Every unit is designed, assembled and serviced in Korea.',
    figs: [['90%+', 'ENG light share, Korean network newsrooms'], ['98.7%', 'Customer satisfaction'], ['1 day', 'After-sales service']],
    mlxNew: 'New',
    mlxTitle: 'ML-X.\nLight that reads the room.',
    mlxText: 'Stop adjusting. Start creating. Press AI and a multi-spectrum sensor reads the ambient light, then sets brightness and colour temperature for you. Focus on the shot, not the settings.',
    mlxKeys: [['2,200 lm', 'Turbo mode, like a 220W bulb'], ['CRI ≤ 96', 'High colour rendering'], ['2800–6500K', 'In 100K steps'], ['IP67', 'Waterproof, incl. power connector']],
    mlxCta: 'Full specifications',
    quoteCta: 'Buy or get a quote',
    lineup: 'The lineup',
    details: 'Details',
    fieldTitle: 'Where the news happens',
    mlxPressCap: 'ML-X · Press conference',
    fieldText: 'Press conferences, breaking news, rain and night shoots. Our lights ride on the cameras of KBS, SBS, MBC, YTN and MBN crews every day.',
    studioTitle: 'ALL LIGHT for the studio',
    studioText: 'Soft panels with full RGB colour, controlled over DMX-512 or the Bluetooth app. From newsroom sets to chroma key.',
    studioAlt: 'Broadcast studio lit with ALL LIGHT',
    control: 'Control',
    studioCta: 'More on ALL LIGHT',
    aboutTitle: 'Made in Korea, from circuit to housing',
    aboutText: 'Matrix Light Co., Ltd. was founded in 2008 as a Korean LED lighting maker. We design PCBs, mount LEDs, machine housings, write firmware and inspect every unit ourselves.',
    steps: [['R&D', 'Optics and power'], ['PCB design', 'Driver circuits'], ['SMT', 'LED mounting'], ['CNC machining', 'Heat-sink housings'], ['Firmware', 'MCU programming'], ['Inspection', 'Every unit']],
    cncAlt: 'Machining a housing on a CNC mill',
    hqAlt: 'Headquarters, Goyang ArcBiz',
    supportTitle: 'Support',
    supportText: 'One-year warranty from the date of purchase. Ship the product to our service center and tell us the symptoms; we inspect it and call you back, usually the same day.',
    downloads: 'Manuals and brochures',
    manual: 'Manual',
    brochure: 'Brochure',
    svcTitle: 'Service and repairs', svcText: 'If you think something is wrong, follow the steps below. We inspect it and get back to you quickly.',
    svcContact: 'Contacts', svcKr: 'Service in Korea', svcIntl: 'Service outside Korea', svcCenter: 'Service center',
    svcSteps: [
      ['Check the fault', 'First go through the troubleshooting checklist in the user manual. If the product turns out not to be faulty, a service fee applies even within the warranty period.'],
      ['Call or email us', 'In Korea, call us; outside Korea, email us. Tell us the serial number, purchase date, where you bought it and what is wrong, and we can help faster.'],
      ['Send or bring it in', 'Send the product with a receipt showing the purchase date to our head office or your dealer, or bring it to our service center.'],
      ['We inspect and call', 'We inspect the product promptly and contact you. Most repairs are done the same day.'],
    ],
    svcWarranty: 'Warranty',
    svcFree: ['Free warranty for one year from the date of purchase.', 'Free service requires a receipt showing the purchase date.'],
    svcPaid: ['Faults caused by user negligence, natural disasters, theft, loss, accidents or misuse', 'Products repaired or modified by anyone else, and normal wear', 'Faults caused by non-genuine accessories', 'Service requests where the product is not faulty'],
    svcFreeL: 'Free', svcPaidL: 'Paid (even within warranty)',
    historyTitle: 'History', historyText: 'We started with the ML-80 in 2008 and have grown our range alongside the people who shoot the news.', fHistory: 'History',
    clientsTitle: 'Clients', clientsText: 'Korean networks and news channels, broadcasters and news agencies abroad, public institutions, schools, hospitals, religious organisations and research institutes all use Matrix Light.', clientsKr: 'Korean broadcasters', clientsIntl: 'Overseas', clientsSectors: 'Institutions',
    dealersTitle: 'Dealers', dealersText: 'You can also get advice and buy from our dealers.', dealersKr: 'Korea', dealersIntl: 'Overseas', web: 'Website',
    locTitle: 'Visit us', locText: 'We are on the 3rd floor of Goyang ArcBiz in Goyang, Gyeonggi-do.', locAddr: 'Address', locTel: 'Phone', locMail: 'Email', mapGoogle: 'Google Maps', mapNaver: 'Naver Map', mapTitle: 'Map to Matrix Light', fClients: 'Clients', fDealers: 'Dealers', fLocation: 'Visit us',
    storeTitle: 'Ask us for full product details and prices',
    storeText: 'From choosing a light to building a kit and getting a quote, call or email us. We will walk you through the products that fit your work and send you prices.',
    emailUs: 'Email us',
    callUs: 'Call',
    company: 'Matrix Light Co., Ltd. · CEO Jeon Seong-hoon · Business reg. 107-87-54128 · F314–F316, Goyang ArcBiz, 63 Samwon-ro, Deogyang-gu, Goyang-si, Gyeonggi-do, Republic of Korea',
    fProducts: 'Products', fSupport: 'Support', fCompany: 'Company',
    fLinks: { warranty: 'Warranty and service', downloads: 'Downloads', about: 'About us' },
    specs: 'Specifications',
    kits: 'Kits',
    kitsTbd: 'Kit contents will be added soon.',
    backToProducts: 'Products',
    home: 'Home',
    learnMore: 'Learn more',
    buy: 'Get a quote',
    overview: 'Overview',
    seeSpecs: 'See specs',
    keyFigures: 'By the numbers',
    explore: 'Explore the lineup',
    otherProducts: 'More products',
    docs: 'Downloads',
    readyTitle: 'Let us help you build the right kit',
    readyText: 'Call or email for prices, kit options and lead times.',
  },
};

export const t = { ...copy, ...ui };

export const base = (lang: Lang) => (lang === 'ko' ? '/' : `/${lang}/`);

/** 목록을 이을 때 쓰는 구분 기호 */
export const listSep = (lang: Lang) => (lang === 'ko' || lang === 'en' ? ', ' : '、');

function translate(lang: 'ja' | 'zh', ko: string, en: string): string {
  if (ko === en) return en; // 모델명, 수치처럼 두 언어가 같은 값
  return en.split('\n').map((line, i) => {
    if (line === ko.split('\n')[i]) return line;
    const hit = dict[line];
    if (!hit) throw new Error(`src/data/i18n.ts에 번역이 없습니다: "${line}"`);
    return hit[lang === 'ja' ? 0 : 1];
  }).join('\n');
}

type Pair = { ko: any; en: any };

/** tr(객체) 또는 tr(한국어, 영어)로 현재 언어의 문구를 돌려줍니다. */
export function translator(lang: Lang) {
  return (a: Pair | string, b?: string): any => {
    const o: any = typeof a === 'string' ? { ko: a, en: b } : a;
    if (o[lang] !== undefined) return o[lang];
    const l = lang as 'ja' | 'zh';
    return Array.isArray(o.en) ? o.en.map((en: string, i: number) => translate(l, o.ko[i], en)) : translate(l, o.ko, o.en);
  };
}

/** 키트 구성품 문자열을 항목별로 나눕니다. ja/zh는 모델명을 남기고 이름만 번역합니다. */
export function kitItems(lang: Lang, ko: string, en: string): string[] {
  if (lang === 'ko') return ko.split(', ');
  const items = en.split(', ');
  if (lang === 'en') return items;
  return items.map((item) => {
    const [, model = '', name] = item.match(/^(ML-\S+ )?(.+)$/)!;
    return /[A-Za-z]/.test(name) && !/^ML-\S+$/.test(name) ? model + translate(lang, '', name) : item;
  });
}
