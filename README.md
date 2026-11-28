# 감자 (Gamza) 🥔 - 따뜻한 이웃 간 중고거래 마켓

따뜻한 감자 테마(포테이토 브라운 & 베이지)의 반응형 중고거래 웹 애플리케이션입니다.  
사용자 친화적인 인터페이스와 실시간 검색, 상품 등록 및 상세 모달, Supabase 데이터베이스 연동 기능을 제공합니다.

---

## ✨ 주요 기능

1. **상품 목록 & 검색 (화면 1)**
   - 반응형 카드 그리드 레이아웃 (모바일 1열, 태블릿 2열, 데스크탑 3~4열)
   - 상단 실시간 검색창 (제목, 카테고리, 지역 기반 검색)
   - 카테고리 필터링 (전체, 디지털, 가구/인테리어, 의류, 생활가전, 도서, 티켓, 반려동물 용품, 기타)
   - "거래 가능만 보기" 빠른 토글 필터

2. **상품 상세 보기 모달 (화면 2)**
   - 대표 이미지 및 상품 상세 정보(판매 상태 뱃지, 카테고리, 등록 시간, 포맷팅된 가격 등)
   - 판매자 프로필 정보 (닉네임, 지역, 프로필 이미지)
   - 관심 등록(♡) 및 채팅 시작하기 UI 액션
   - ESC 키 및 배경 클릭 시 부드러운 닫기 지원

3. **상품 등록 (화면 3)**
   - 이미지 URL 입력 또는 로컬 파일 업로드(`FileReader` 기반 실시간 미리보기)
   - 폼 입력 검증 및 가격 자동 포맷팅
   - 신규 상품 등록 시 즉시 목록에 반영

4. **클라우드 데이터베이스 연동 (Supabase)**
   - Supabase 클라이언트를 통한 실시간 상품 데이터 조회 및 저장
   - 네트워크 연결 지연 또는 오프라인 상황을 대비한 Fallback 기본 데이터 탑재

---

## 🛠 기술 스택

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Design System**: 감자 테마 (Primary: `#8B5A2B`, Accent: `#D4A373`, Background: `#FAF7F2`)
- **Typography**: [Pretendard](https://github.com/orioncactus/pretendard)
- **Database / Backend**: [Supabase](https://supabase.com/)

---

## 🚀 시작하기

별도의 빌드 도구 없이 브라우저에서 바로 실행하거나, 정적 웹 서버를 통해 실행할 수 있습니다.

### 방법 1. 브라우저에서 직접 열기
`index.html` 파일을 더블 클릭하거나 웹 브라우저로 드래그하여 실행합니다.

### 방법 2. 로컬 웹 서버 실행 (권장)
```bash
# Python 3 내장 서버
python3 -m http.server 8000

# 또는 npx serve
npx serve .
```
브라우저에서 `http://localhost:8000`으로 접속합니다.

---

## ⚙️ 환경 설정 (Supabase)

프로젝트 루트의 `.env.example` 파일을 참고하여 Supabase 접속 정보를 구성할 수 있습니다.

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
```

> [!NOTE]  
> 보안을 위해 `.env` 파일과 민감한 시크릿 키는 Git 추적에서 제외(`gitignore`)되어 있습니다.

---

## 📁 프로젝트 구조

```
Gamza/
├── index.html          # 메인 통합 화면
├── app.js              # 통합 비즈니스 로직 및 Supabase 연동
├── style.css           # 통합 디자인 시스템 스타일시트
├── specs.md            # 감자 프로젝트 디자인 및 기능 명세서
├── .gitignore          # Git 제외 파일 목록 (.env 등 민감 정보 보호)
├── .env.example        # 환경 변수 설정 템플릿
└── README.md           # 프로젝트 문서
```
