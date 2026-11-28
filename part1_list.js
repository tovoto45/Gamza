/**
 * 감자 (Gamza) - [화면 1] 상품 목록 파트 스크립트
 * specs.md 명세 및 디자인 시스템 규격을 완벽 준수합니다.
 */

// 초기 가짜 상품 데이터 (specs.md 스키마 규격 준수)
const INITIAL_PRODUCTS = [
  {
    id: 1,
    title: "아이패드 에어 5세대 64GB 스타라이트 (M1칩)",
    category: "디지털",
    price: 540000,
    location: "강남구 역삼동",
    timeAgo: "15분 전",
    status: "판매 중",
    imageUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&auto=format&fit=crop&q=80",
    description: "실사용 6개월 정도 된 아이패드 에어 5세대입니다. 액정 강화유리 필름 붙어있고 케이스 끼워서 사용하여 찍힘이나 기스 전혀 없습니다. 박스 및 정품 충전기 풀박스 구성입니다. 직거래 역삼역 선호합니다.",
    seller: {
      nickname: "감자도리",
      profileImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      location: "강남구 역삼동"
    }
  },
  {
    id: 2,
    title: "내추럴 원목 4인용 식탁 세트 (패브릭 의자 4개 포함)",
    category: "가구/인테리어",
    price: 120000,
    location: "서초구 서초동",
    timeAgo: "1시간 전",
    status: "판매 중",
    imageUrl: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?w=600&auto=format&fit=crop&q=80",
    description: "이사 가게 되어 급하게 내놓습니다. 1년 반 정도 깨끗하게 사용한 튼튼한 오크 원목 식탁입니다. 식탁 매트 깔고 써서 상판 상태 아주 좋습니다. 직접 용달이나 SUV로 가져가셔야 합니다.",
    seller: {
      nickname: "구운감자",
      profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      location: "서초구 서초동"
    }
  },
  {
    id: 3,
    title: "파타고니아 레트로-X 플리스 자켓 M사이즈 (내추럴 아이보리)",
    category: "의류",
    price: 145000,
    location: "강남구 대치동",
    timeAgo: "3시간 전",
    status: "예약 중",
    imageUrl: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&auto=format&fit=crop&q=80",
    description: "작년 겨울 현대백화점 정품 구매한 파타고니아 레트로X입니다. 실착 4~5회 미만이라 보풀이나 목때 없이 새 옷 수준입니다. 드라이클리닝 완료해두어 바로 입으시면 됩니다.",
    seller: {
      nickname: "포슬포슬",
      profileImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
      location: "강남구 대치동"
    }
  },
  {
    id: 4,
    title: "드롱기 마그니피카S 전자동 에스프레소 커피머신",
    category: "생활가전",
    price: 280000,
    location: "강남구 삼성동",
    timeAgo: "5시간 전",
    status: "판매 중",
    imageUrl: "https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=600&auto=format&fit=crop&q=80",
    description: "홈카페 입문용으로 최고의 명기 드롱기 전자동 머신입니다. 원두만 넣으면 갓 내린 신선한 에스프레소 추출됩니다. 내부 석회질 청소 및 세척 완료했습니다. 구성품 모두 보관 중입니다.",
    seller: {
      nickname: "알감자왕",
      profileImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
      location: "강남구 삼성동"
    }
  },
  {
    id: 5,
    title: "클린 코드 (Clean Code) + 리팩터링 2판 세트",
    category: "도서",
    price: 35000,
    location: "강남구 논현동",
    timeAgo: "1일 전",
    status: "거래 완료",
    imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80",
    description: "개발자 필독서 로버트 C. 마틴 클린 코드와 마틴 파울러 리팩터링 2판 일괄 판매합니다. 밑줄이나 필기 없이 소장용으로 보관하여 상태 매우 양호합니다. 신논현역 근처 직거래 환영합니다.",
    seller: {
      nickname: "감자개발자",
      profileImage: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80",
      location: "강남구 논현동"
    }
  },
  {
    id: 6,
    title: "뮤지컬 <영웅> VIP석 1층 중앙구역 2연석 티켓 양도",
    category: "티켓",
    price: 160000,
    location: "서초구 양재동",
    timeAgo: "2일 전",
    status: "예약 중",
    imageUrl: "https://images.unsplash.com/photo-1469488865564-c2de10f69f96?w=600&auto=format&fit=crop&q=80",
    description: "개인 일정 사정으로 관람이 어려워져 정가 이하로 급하게 양도합니다. 시야 방해 없는 1층 황금 시야 연석입니다. 현장 모바일 티켓 선물하기 또는 현장 발권 동행 가능합니다.",
    seller: {
      nickname: "감자튀김",
      profileImage: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80",
      location: "서초구 양재동"
    }
  }
];

// 전역 상태 관리
let productsState = [...INITIAL_PRODUCTS];
let currentCategory = "전체";
let currentSearchQuery = "";
let isOnlyAvailable = false;

// 전역 객체에 공유 (다른 파트와의 연동 편의 제공)
window.GamzaProducts = productsState;

/**
 * 금액 3자리 콤마 포맷터 (원 단위)
 */
function formatPrice(price) {
  if (typeof price !== 'number') {
    price = parseInt(price, 10) || 0;
  }
  return new Intl.NumberFormat('ko-KR').format(price) + '원';
}

/**
 * 판매 상태 뱃지 클래스 매핑
 */
function getStatusBadgeClass(status) {
  switch (status) {
    case "판매 중":
      return "status-selling";
    case "예약 중":
      return "status-reserved";
    case "거래 완료":
      return "status-completed";
    default:
      return "status-selling";
  }
}

/**
 * 상품 목록 필터링 계산
 */
function getFilteredProducts() {
  return productsState.filter(item => {
    // 1. 카테고리 필터
    const matchCategory = currentCategory === "전체" || item.category === currentCategory;

    // 2. 검색어 필터 (상품명, 카테고리, 설명, 위치 등 검색)
    const query = currentSearchQuery.trim().toLowerCase();
    const matchSearch = !query ||
      item.title.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      (item.description && item.description.toLowerCase().includes(query)) ||
      item.location.toLowerCase().includes(query);

    // 3. 거래 가능만 보기 필터 ("판매 중", "예약 중"만 허용하고 "거래 완료" 제외)
    const matchAvailable = !isOnlyAvailable || item.status !== "거래 완료";

    return matchCategory && matchSearch && matchAvailable;
  });
}

/**
 * 단일 상품 카드 HTML 생성
 */
function createProductCardHTML(product) {
  const badgeClass = getStatusBadgeClass(product.status);
  const formattedPrice = formatPrice(product.price);
  const fallbackImg = "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600&auto=format&fit=crop&q=80";

  return `
    <article class="product-card" data-product-id="${product.id}" tabindex="0" role="button" aria-label="${product.title}">
      <div class="card-img-wrapper">
        <img 
          src="${product.imageUrl}" 
          alt="${product.title}" 
          class="card-img" 
          loading="lazy"
          onerror="this.onerror=null; this.src='${fallbackImg}';"
        />
        <div class="card-badge-wrap">
          <span class="status-badge ${badgeClass}">${product.status}</span>
        </div>
        <span class="card-category-tag">${product.category}</span>
      </div>
      <div class="card-content">
        <h3 class="card-title">${escapeHTML(product.title)}</h3>
        <div class="card-meta">
          <span>${escapeHTML(product.location)}</span>
          <span class="meta-dot">·</span>
          <span>${product.timeAgo}</span>
        </div>
        <div class="card-footer">
          <span class="card-price">${formattedPrice}</span>
          <span class="card-seller-nickname">${escapeHTML(product.seller?.nickname || '')}</span>
        </div>
      </div>
    </article>
  `;
}

/**
 * HTML 특수문자 이스케이프 (XSS 방지)
 */
function escapeHTML(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * 상품 그리드 렌더링
 */
function renderProductList() {
  const gridContainer = document.getElementById('product-grid');
  const countElement = document.getElementById('total-count-num');
  if (!gridContainer) return;

  const filtered = getFilteredProducts();

  // 총 상품 개수 표시
  if (countElement) {
    countElement.textContent = filtered.length;
  }

  // 검색/필터 결과가 없을 경우 Empty State 렌더링
  if (filtered.length === 0) {
    gridContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🥔</div>
        <h3 class="empty-title">찾으시는 상품이 없어요</h3>
        <p class="empty-desc">검색어나 카테고리 필터를 변경해 보세요.</p>
        <button type="button" class="btn-reset-filter" id="btn-reset-filter">필터 초기화</button>
      </div>
    `;

    const resetBtn = document.getElementById('btn-reset-filter');
    if (resetBtn) {
      resetBtn.addEventListener('click', resetFilters);
    }
    return;
  }

  // 상품 카드 렌더링
  gridContainer.innerHTML = filtered.map(item => createProductCardHTML(item)).join('');

  // 각 카드에 클릭 이벤트 연결
  attachCardEvents();
}

/**
 * 카드 클릭 이벤트 연결
 */
function attachCardEvents() {
  const cards = document.querySelectorAll('.product-card');
  cards.forEach(card => {
    const handleCardClick = () => {
      const productId = parseInt(card.getAttribute('data-product-id'), 10);
      const product = productsState.find(p => p.id === productId);
      if (product) {
        dispatchProductDetail(product);
      }
    };

    card.addEventListener('click', handleCardClick);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleCardClick();
      }
    });
  });
}

/**
 * 상세 보기 이벤트 발송 (specs.md 명세 및 범용 연동 지원)
 */
function dispatchProductDetail(product) {
  console.log('[Gamza List] 상품 클릭됨:', product);

  // 1. 커스텀 이벤트 open-detail 발송
  const customEvent = new CustomEvent('open-detail', {
    detail: product,
    bubbles: true
  });
  window.dispatchEvent(customEvent);

  // 2. specs.md 명세 dispatchDetailView(productId) 지원
  if (typeof window.dispatchDetailView === 'function') {
    window.dispatchDetailView(product.id);
  }

  // 3. Agent 2 모달 열기 인터페이스 직접 호환 (openProductModal)
  if (typeof window.openProductModal === 'function') {
    window.openProductModal(product);
  }
}

/**
 * 필터 전체 초기화
 */
function resetFilters() {
  currentCategory = "전체";
  currentSearchQuery = "";
  isOnlyAvailable = false;

  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.value = "";

  const clearBtn = document.getElementById('search-clear-btn');
  if (clearBtn) clearBtn.style.display = "none";

  const toggleAvailable = document.getElementById('toggle-available');
  if (toggleAvailable) toggleAvailable.checked = false;

  updateActiveCategoryButton();
  renderProductList();
}

/**
 * 카테고리 버튼 active 클래스 갱신
 */
function updateActiveCategoryButton() {
  const buttons = document.querySelectorAll('.category-btn');
  buttons.forEach(btn => {
    const cat = btn.getAttribute('data-category');
    if (cat === currentCategory) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

/**
 * 글쓰기 버튼 클릭 이벤트 핸들러
 */
function handleWriteClick() {
  console.log('[Gamza List] 글쓰기 버튼 클릭됨');

  // 커스텀 이벤트 open-write 발송
  window.dispatchEvent(new CustomEvent('open-write', { bubbles: true }));

  // Agent 3 호환 콜백 호출
  if (typeof window.openWriteModal === 'function') {
    window.openWriteModal();
  }
}

/**
 * 신규 상품 추가 API (Agent 3 작성 완료 시 호출 가능)
 */
window.addProduct = function(newProduct) {
  if (!newProduct) return;
  const productWithId = {
    ...newProduct,
    id: newProduct.id || Date.now(),
    timeAgo: newProduct.timeAgo || "방금 전",
    status: newProduct.status || "판매 중"
  };
  productsState.unshift(productWithId);
  window.GamzaProducts = productsState;
  renderProductList();
};

// 외부에서도 재렌더링할 수 있도록 공개
window.renderProductList = renderProductList;
window.resetFilters = resetFilters;

/**
 * DOM 준비 시 이벤트 리스너 등록 및 초기 렌더링
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. 카테고리 필터 버튼 클릭
  const categoryContainer = document.getElementById('category-scroll-container');
  if (categoryContainer) {
    categoryContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.category-btn');
      if (!btn) return;
      currentCategory = btn.getAttribute('data-category') || "전체";
      updateActiveCategoryButton();
      renderProductList();
    });
  }

  // 2. 검색 입력 실시간 필터링
  const searchInput = document.getElementById('search-input');
  const searchClearBtn = document.getElementById('search-clear-btn');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearchQuery = e.target.value;
      if (searchClearBtn) {
        searchClearBtn.style.display = currentSearchQuery ? "block" : "none";
      }
      renderProductList();
    });

    if (searchClearBtn) {
      searchClearBtn.addEventListener('click', () => {
        searchInput.value = "";
        currentSearchQuery = "";
        searchClearBtn.style.display = "none";
        searchInput.focus();
        renderProductList();
      });
    }
  }

  // 3. 거래 가능만 보기 토글 스위치
  const toggleAvailable = document.getElementById('toggle-available');
  if (toggleAvailable) {
    toggleAvailable.addEventListener('change', (e) => {
      isOnlyAvailable = e.target.checked;
      renderProductList();
    });
  }

  // 4. 글쓰기 버튼
  const btnWrite = document.getElementById('btn-write');
  if (btnWrite) {
    btnWrite.addEventListener('click', handleWriteClick);
  }

  // 5. 로그인 버튼 (자리만 마련)
  const btnLogin = document.getElementById('btn-login');
  if (btnLogin) {
    btnLogin.addEventListener('click', () => {
      alert('로그인 기능은 준비 중입니다. 🥔');
    });
  }

  // 6. 로고 클릭 시 필터 초기화 & 맨 위로
  const logoBtn = document.getElementById('logo-home');
  if (logoBtn) {
    logoBtn.addEventListener('click', (e) => {
      e.preventDefault();
      resetFilters();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 7. 신규 상품 생성 이벤트 수신 ('onProductCreate' 또는 'product-created')
  window.addEventListener('product-created', (e) => {
    if (e.detail) {
      window.addProduct(e.detail);
    }
  });

  // 초기 렌더링 실행
  renderProductList();
});
