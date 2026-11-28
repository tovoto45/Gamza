# 감자 (Gamza) 프로젝트 공통 가이드 & 명세서

## 1. 디자인 시스템 (감자 테마: 따뜻한 브라운 포인트 & 밝은 톤)
- Primary Color: `#8B5A2B` (감자 브라운)
- Primary Hover: `#704822`
- Accent Light: `#D4A373` / `#E6CCB2` (포테이토 베이지)
- Background: `#FAF7F2` (따뜻한 미색/크림)
- Surface/Card BG: `#FFFFFF`
- Text Primary: `#2C2523`
- Text Secondary: `#796E65`
- Text Muted: `#A89F91`
- Border: `#EADBCE`
- Status Colors:
  - 판매 중: 폰트 `#2E7D32`, 배경 `#E8F5E9`, 테두리 `#C8E6C9`
  - 예약 중: 폰트 `#D97706`, 배경 `#FEF3C7`, 테두리 `#FDE68A`
  - 거래 완료: 폰트 `#6B7280`, 배경 `#F3F4F6`, 테두리 `#E5E7EB`
- 폰트: 시스템 기본 폰트 계열 (-apple-system, BlinkMacSystemFont, "Pretendard", "Noto Sans KR", sans-serif)
- 둥글기: 카드 `12px`, 버튼/인풋 `8px`, 뱃지 `9999px` (알약형)

## 2. 데이터 스키마 (Product)
```javascript
{
  id: 1,
  title: "아이패드 에어 5세대 64GB 스타라이트",
  category: "디지털",
  price: 540000,
  location: "강남구 역삼동",
  timeAgo: "15분 전",
  status: "판매 중", // "판매 중" | "예약 중" | "거래 완료"
  imageUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&auto=format&fit=crop&q=80",
  description: "실사용 6개월 정도 된 아이패드 에어 5세대입니다. 액정 강화유리 필름 붙어있고 케이스 끼워서 사용하여 찍힘이나 기스 없습니다. 박스 및 정품 충전기 풀박스 구성입니다. 직거래 역삼역 선호합니다.",
  seller: {
    nickname: "감자도리",
    profileImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    location: "강남구 역삼동"
  }
}
```

## 3. 화면별 역할 분담
1. **화면 1 (Agent 1 - `part1_list.html` & `part1_list.js`)**:
   - 상단 헤더: 로고("감자 🥔"), 검색창, 글쓰기 버튼(`+ 글쓰기`), 로그인 버튼(`로그인`)
   - 카테고리 필터 버튼 목록: [전체, 디지털, 가구/인테리어, 의류, 생활가전, 도서, 티켓, 반려동물 용품, 기타]
   - "거래 가능만 보기" 체크박스/토글 스위치
   - 상품 카드 6개 그리드 렌더링 (대표 이미지, 상품명, 위치, 업로드 시간, 가격, 상태 뱃지)
   - 반응형 그리드 (1열 모바일, 2열 태블릿, 3~4열 데스크탑)
   - 카드 클릭 이벤트 발송 (`dispatchDetailView(productId)`)

2. **화면 2 (Agent 2 - `part2_modal.html` & `part2_modal.js`)**:
   - 상품 상세 모달 팝업
   - 닫기 버튼 (X 아이콘 및 배경 클릭 시 닫힘, ESC 키 대응)
   - 모달 내부 레이아웃:
     - 좌측(데스크탑 절반/모바일 상단): 상품 대표 이미지
     - 우측: 판매 상태 뱃지, 카테고리, 상품명, 판매 위치, 업로드 시간, 가격(원 단위 포맷), 상품 설명
     - 판매자 정보 영역: 프로필 이미지, 닉네임, 판매 지역
     - 하단 액션 버튼: [관심 추가 ♡], [채팅 시작하기] (비활성/안내 알림 형태)
   - 모달 열기/닫기 인터페이스 (`openProductModal(product)`, `closeProductModal()`)

3. **화면 3 (Agent 3 - `part3_write.html` & `part3_write.js`)**:
   - 글쓰기 모달 또는 전환 뷰
   - 입력 필드:
     - 상품 이미지 (이미지 URL 또는 로컬 파일 선택 시 FileReader 미리보기 지원)
     - 상품명 (input text)
     - 카테고리 (select: 디지털, 가구/인테리어, 의류, 생활가전, 도서, 티켓, 반려동물 용품, 기타)
     - 가격 (input number)
     - 자세한 설명 (textarea)
     - 거래 동네 (input text)
     - 판매 상태 (select 또는 라디오: 판매 중, 예약 중, 거래 완료)
   - 맨 아래 [작성 완료] 버튼, 취소/닫기 버튼
   - 작성 완료 시 입력 검증 후 `onProductCreate(newProduct)` 콜백 호출 및 폼 초기화/닫기
