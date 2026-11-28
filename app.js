/**
 * 감자 (Gamza) 🥔 - 통합 애플리케이션 스크립트 (app.js)
 * 화면 1 (목록 & 헤더 & 필터), 화면 2 (상세 팝업), 화면 3 (글쓰기 모달)의 모든 상호작용 통합
 */

(function () {
  'use strict';

  // =========================================================================
  // 0. Supabase 클라이언트 초기화 및 설정
  // =========================================================================
  const SUPABASE_URL = "https://zaktuywxyblxqyueyxze.supabase.co";
  const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inpha3R1eXd4eWJseHF5dWV5eHplIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4NTMzNjAsImV4cCI6MjExMTQyOTM2MH0.kQdyKJHlRPg48Nt4LHV40BU4xTNa1gDJ3sD6aPURQFM";
  const CURRENT_USER_ID = "77777777-7777-4777-a777-777777777777"; // 기본 작성자 프로필 (행복한감자)

  let supabaseClient = null;
  try {
    if (window.supabase && typeof window.supabase.createClient === 'function') {
      supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    }
  } catch (e) {
    console.error("Supabase 클라이언트 생성 실패:", e);
  }

  // =========================================================================
  // 1. 초기 백업 상품 데이터 (네트워크 연결 지연 시 Fallback)
  // =========================================================================
  const INITIAL_PRODUCTS = [
    {
      id: 1,
      title: "아이패드 에어 5세대 64GB 스타라이트 (M1칩 풀박스)",
      category: "디지털",
      price: 540000,
      location: "강남구 역삼동",
      timeAgo: "15분 전",
      status: "판매 중",
      imageUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&auto=format&fit=crop&q=80",
      description: "실사용 6개월 정도 된 아이패드 에어 5세대입니다.\n\n강화유리 필름 부착되어 있고 케이스를 끼워서 사용하여 찍힘이나 스크래치 전혀 없습니다.\n배터리 성능 98%이며 정품 충전기 및 박스 풀구성입니다.\n직거래는 역삼역 부근 선호합니다.",
      seller: {
        nickname: "감자도리",
        profileImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        location: "강남구 역삼동",
        temperature: 38.2
      }
    },
    {
      id: 2,
      title: "원목 감성 4인용 다이닝 원형 식탁 세트 (의자 포함)",
      category: "가구/인테리어",
      price: 150000,
      location: "서초구 반포동",
      timeAgo: "40분 전",
      status: "예약 중",
      imageUrl: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?w=800&auto=format&fit=crop&q=80",
      description: "이사로 인해 아쉽게 내놓는 튼튼한 오크 원목 식탁입니다.\n\n실사용 1년 미만으로 식탁보를 깔고 사용하여 상판 긁힘 없이 깨끗합니다. 패브릭 쿠션 체어 2개 함께 드립니다.\n부피가 있어 직접 SUV 차량으로 픽업 부탁드립니다.",
      seller: {
        nickname: "포테이토킹",
        profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        location: "서초구 반포동",
        temperature: 41.5
      }
    },
    {
      id: 3,
      title: "파타고니아 클래식 레트로-X 플리스 자켓 M (아이보리)",
      category: "의류",
      price: 85000,
      location: "마포구 연남동",
      timeAgo: "2시간 전",
      status: "판매 중",
      imageUrl: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=800&auto=format&fit=crop&q=80",
      description: "파타고니아 정품 레트로X 플리스입니다.\n\n사이즈는 남녀공용 M(95~100) 추천드립니다. 실착 5회 미만으로 털 눌림이나 보풀, 오염 일절 없이 새 제품 상태 유지 중입니다.\n드라이클리닝 완료했습니다.",
      seller: {
        nickname: "포슬포슬",
        profileImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
        location: "마포구 연남동",
        temperature: 36.8
      }
    },
    {
      id: 4,
      title: "드롱기 마그니피카S 전자동 에스프레소 커피머신",
      category: "생활가전",
      price: 280000,
      location: "송파구 잠실동",
      timeAgo: "5시간 전",
      status: "거래 완료",
      imageUrl: "https://images.unsplash.com/photo-1517668808822-9ebb02ae2a0e?w=800&auto=format&fit=crop&q=80",
      description: "원두만 넣으면 카페 퀄리티 에스프레소가 나오는 베스트셀러 머신입니다.\n\n석회질 청소 및 소모품 점검 완료했고 정상 작동 확인했습니다. 전용 세척제 1통 함께 동봉해 드립니다.\n잠실역 혹은 잠실새내역 직거래 가능합니다.",
      seller: {
        nickname: "햇감자사랑",
        profileImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
        location: "송파구 잠실동",
        temperature: 39.4
      }
    },
    {
      id: 5,
      title: "클린 코드 (Clean Code) 도서 로버트 C. 마틴",
      category: "도서",
      price: 18000,
      location: "관악구 봉천동",
      timeAgo: "1일 전",
      status: "판매 중",
      imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80",
      description: "개발자의 필독서 클린 코드 번역서입니다.\n\n밑줄, 형광펜, 접힘 흔적 전혀 없이 깨끗하게 1독 후 소장만 했습니다. 책등 손상도 없습니다.\n봉천역 또는 서울대입구역 직거래 희망합니다.",
      seller: {
        nickname: "코딩하는감자",
        profileImage: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80",
        location: "관악구 봉천동",
        temperature: 37.0
      }
    },
    {
      id: 6,
      title: "뮤지컬 <알라딘> 한국초연 VIP석 1층 중앙구역 티켓 양도",
      category: "티켓",
      price: 170000,
      location: "종로구 혜화동",
      timeAgo: "2일 전",
      status: "판매 중",
      imageUrl: "https://images.unsplash.com/photo-1469488865564-c2de10f69f96?w=800&auto=format&fit=crop&q=80",
      description: "개인 일정 사정으로 관람이 어려워져 정가 이하로 양도합니다.\n\n시야 방해 전혀 없는 1층 중앙 VIP 블록 좌석입니다. 예매 내역서 인증 및 모바일 티켓 선물하기 기능으로 안전하게 양도해드립니다.",
      seller: {
        nickname: "티켓감자",
        profileImage: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80",
        location: "종로구 혜화동",
        temperature: 36.5
      }
    }
  ];

  // 애플리케이션 상태 (In-Memory)
  let products = [...INITIAL_PRODUCTS];
  let currentCategory = "전체";
  let searchQuery = "";
  let onlyAvailable = false;
  const wishedIds = new Set(); // 찜한 상품 ID 목록
  let writeImageBase64 = "";   // 글쓰기 시 선택된 이미지

  // 인증 및 사용자 상태
  let currentUser = null;              // Supabase Auth 세션 유저
  let currentUserProfile = null;       // public.profiles 유저 정보 (닉네임 등)
  let pendingOpenWriteAfterAuth = false; // 로그인 후 글쓰기 자동 오픈 플래그

  // =========================================================================
  // 2. DOM 요소 참조
  // =========================================================================
  const dom = {
    // 헤더 및 필터
    logoHome: document.getElementById('logoHome'),
    searchInput: document.getElementById('searchInput'),
    searchClearBtn: document.getElementById('searchClearBtn'),
    btnHeaderWrite: document.getElementById('btnHeaderWrite'),
    btnHeaderLogin: document.getElementById('btnHeaderLogin'),
    headerUserArea: document.getElementById('headerUserArea'),
    headerUserPill: document.getElementById('headerUserPill'),
    headerUserAvatar: document.getElementById('headerUserAvatar'),
    headerUserName: document.getElementById('headerUserName'),
    btnHeaderLogout: document.getElementById('btnHeaderLogout'),
    categoryButtons: document.querySelectorAll('.category-btn'),
    toggleAvailable: document.getElementById('toggleAvailable'),
    totalCountNum: document.getElementById('totalCountNum'),
    productGrid: document.getElementById('productGrid'),

    // [인증] 모달 요소
    authBackdrop: document.getElementById('gamzaAuthModalBackdrop'),
    authCloseBtn: document.getElementById('btnAuthClose'),
    authTitleText: document.getElementById('authModalTitleText'),
    tabAuthLogin: document.getElementById('tabAuthLogin'),
    tabAuthSignup: document.getElementById('tabAuthSignup'),
    loginForm: document.getElementById('gamzaLoginForm'),
    loginEmail: document.getElementById('loginEmail'),
    loginPassword: document.getElementById('loginPassword'),
    loginErrorAlert: document.getElementById('loginErrorAlert'),
    btnLoginSubmit: document.getElementById('btnLoginSubmit'),
    btnGoToSignup: document.getElementById('btnGoToSignup'),
    signupForm: document.getElementById('gamzaSignupForm'),
    signupNickname: document.getElementById('signupNickname'),
    signupEmail: document.getElementById('signupEmail'),
    signupPassword: document.getElementById('signupPassword'),
    signupErrorAlert: document.getElementById('signupErrorAlert'),
    btnSignupSubmit: document.getElementById('btnSignupSubmit'),
    btnGoToLogin: document.getElementById('btnGoToLogin'),

    // 상세 모달
    detailBackdrop: document.getElementById('gamzaModalBackdrop'),
    detailCloseBtn: document.getElementById('gamzaModalCloseBtn'),
    detailImg: document.getElementById('gamzaModalImg'),
    detailStatusBadge: document.getElementById('gamzaModalStatusBadge'),
    detailCategory: document.getElementById('gamzaModalCategory'),
    detailTitle: document.getElementById('gamzaModalTitle'),
    detailLocation: document.getElementById('gamzaModalLocation'),
    detailTimeAgo: document.getElementById('gamzaModalTimeAgo'),
    detailPrice: document.getElementById('gamzaModalPrice'),
    detailDesc: document.getElementById('gamzaModalDesc'),
    detailSellerAvatar: document.getElementById('gamzaModalSellerAvatar'),
    detailSellerName: document.getElementById('gamzaModalSellerName'),
    detailSellerLocation: document.getElementById('gamzaModalSellerLocation'),
    detailTempValue: document.getElementById('gamzaModalTempValue'),
    detailTempFill: document.getElementById('gamzaModalTempFill'),
    detailWishBtn: document.getElementById('gamzaModalWishBtn'),
    detailWishText: document.getElementById('gamzaModalWishText'),
    detailChatBtn: document.getElementById('gamzaModalChatBtn'),
    visitorActionBar: document.getElementById('visitorActionBar'),

    // 상세 모달 [작성자 전용] 요소
    authorManageBox: document.getElementById('authorManageBox'),
    authorActionBar: document.getElementById('authorActionBar'),
    btnAuthorEdit: document.getElementById('btnAuthorEdit'),
    btnAuthorDelete: document.getElementById('btnAuthorDelete'),

    // 글쓰기 / 수정 모달
    writeModalTitle: document.getElementById('writeModalTitle'),
    btnWriteSubmit: document.getElementById('btnWriteSubmit'),
    writeBackdrop: document.getElementById('gamzaWriteModalBackdrop'),
    writeCloseBtn: document.getElementById('btnWriteClose'),
    writeCancelBtn: document.getElementById('btnWriteCancel'),
    writeForm: document.getElementById('gamzaWriteForm'),
    tabModeFile: document.getElementById('tabModeFile'),
    tabModeUrl: document.getElementById('tabModeUrl'),
    fileInputSection: document.getElementById('fileInputSection'),
    urlInputSection: document.getElementById('urlInputSection'),
    productImageFile: document.getElementById('productImageFile'),
    fileDropArea: document.getElementById('fileDropArea'),
    productImageUrl: document.getElementById('productImageUrl'),
    btnApplyUrl: document.getElementById('btnApplyUrl'),
    imagePreviewContainer: document.getElementById('imagePreviewContainer'),
    previewImg: document.getElementById('previewImg'),
    btnRemoveImage: document.getElementById('btnRemoveImage'),
    productTitle: document.getElementById('productTitle'),
    productCategory: document.getElementById('productCategory'),
    productPrice: document.getElementById('productPrice'),
    productLocation: document.getElementById('productLocation'),
    productDesc: document.getElementById('productDesc'),
    descCharCount: document.getElementById('descCharCount'),
    statusRadios: document.querySelectorAll('input[name="productStatus"]'),

    // 토스트 컨테이너
    toastContainer: document.getElementById('gamzaToastContainer')
  };

  let currentDetailProduct = null;
  let editingProductId = null; // 수정 중인 상품 ID (null이면 새 글 등록)

  // =========================================================================
  // 3. 유틸리티 함수
  // =========================================================================
  function formatPrice(num) {
    if (num === 0) return '0';
    return new Intl.NumberFormat('ko-KR').format(num);
  }

  function getStatusClass(status) {
    switch (status) {
      case '판매 중':
        return 'selling';
      case '예약 중':
        return 'reserved';
      case '거래 완료':
        return 'completed';
      default:
        return 'selling';
    }
  }

  function showToast(message, icon = "🥔") {
    if (!dom.toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'gamza-toast';
    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    dom.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3000);
  }

  function formatTimeAgo(dateString) {
    if (!dateString) return "방금 전";
    const date = new Date(dateString);
    const now = new Date();
    const diffSec = Math.floor((now - date) / 1000);
    if (diffSec < 60) return "방금 전";
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}분 전`;
    const diffHour = Math.floor(diffMin / 60);
    if (diffHour < 24) return `${diffHour}시간 전`;
    const diffDay = Math.floor(diffHour / 24);
    if (diffDay < 30) return `${diffDay}일 전`;
    return date.toLocaleDateString('ko-KR');
  }

  function mapSupabaseProduct(item) {
    const seller = item.seller || {};
    // 작성자 닉네임: 1) 조인된 profiles 닉네임, 2) 현재 로그인된 본인 글이면 본인 닉네임, 3) 기본 감자이웃
    const fallbackNick = (currentUser && currentUser.id === item.seller_id && currentUserProfile?.nickname) 
      ? currentUserProfile.nickname 
      : "감자이웃";
    const sellerNick = seller.nickname || fallbackNick;

    return {
      id: item.id,
      sellerId: item.seller_id,
      title: item.title,
      category: item.category,
      price: item.price,
      location: item.location,
      timeAgo: formatTimeAgo(item.created_at),
      status: item.status,
      imageUrl: item.image_url,
      description: item.description,
      createdAt: item.created_at,
      seller: {
        id: seller.id || item.seller_id || CURRENT_USER_ID,
        nickname: sellerNick,
        profileImage: seller.avatar_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        location: seller.location || item.location,
        temperature: seller.temperature ? parseFloat(seller.temperature) : 36.5
      }
    };
  }

  async function fetchProductsFromSupabase() {
    if (!supabaseClient) {
      console.warn("Supabase 클라이언트가 로드되지 않아 로컬 데이터를 사용합니다.");
      renderProductGrid();
      return;
    }

    try {
      dom.productGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: #796E65;">
          <div style="font-size: 36px; margin-bottom: 12px; animation: bounce 1s infinite;">🥔</div>
          <p style="font-weight: 600; font-size: 16px;">수파베이스에서 따끈따끈한 감자들을 불러오는 중...</p>
        </div>
      `;

      const { data, error } = await supabaseClient
        .from('products')
        .select(`
          id,
          seller_id,
          title,
          category,
          price,
          location,
          status,
          image_url,
          description,
          created_at,
          seller:profiles (
            id,
            nickname,
            avatar_url,
            location,
            temperature
          )
        `)
        .order('created_at', { ascending: false });

      if (error) {
        console.error("Supabase 데이터 조회 오류:", error);
        showToast("데이터를 불러오지 못해 로컬 저장소를 표시합니다.", "⚠️");
        renderProductGrid();
        return;
      }

      if (data && data.length > 0) {
        products = data.map(mapSupabaseProduct);
      } else {
        products = [];
      }
      renderProductGrid();
    } catch (err) {
      console.error("데이터 로드 예외:", err);
      renderProductGrid();
    }
  }

  // =========================================================================
  // 4. [화면 1] 상품 목록 렌더링 & 필터링 로직
  // =========================================================================
  function getFilteredProducts() {
    return products.filter((item) => {
      // 1. 카테고리 필터
      const matchCategory = currentCategory === "전체" || item.category === currentCategory;

      // 2. 검색어 필터 (상품명, 카테고리, 설명, 위치)
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.description && item.description.toLowerCase().includes(q)) ||
        item.location.toLowerCase().includes(q);

      // 3. 거래 가능만 보기 필터 (공백 유무와 무관하게 거래 완료 상품 확실하게 제외)
      const cleanStatus = (item.status || "").replace(/\s+/g, '');
      const isCompleted = cleanStatus === "거래완료";
      const matchAvailable = !onlyAvailable || !isCompleted;

      return matchCategory && matchSearch && matchAvailable;
    });
  }

  function renderProductGrid() {
    const list = getFilteredProducts();
    dom.totalCountNum.textContent = list.length;
    dom.productGrid.innerHTML = '';

    if (list.length === 0) {
      dom.productGrid.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🥔💨</div>
          <div class="empty-title">조건에 맞는 상품이 없어요</div>
          <div class="empty-desc">다른 검색어나 카테고리를 선택해보시거나 필터를 초기화해보세요.</div>
          <button type="button" class="btn-reset-filters" id="btnResetFilters">필터 초기화</button>
        </div>
      `;
      const btnReset = document.getElementById('btnResetFilters');
      if (btnReset) {
        btnReset.addEventListener('click', resetAllFilters);
      }
      return;
    }

    list.forEach((item) => {
      const card = document.createElement('article');
      const isCompleted = (item.status || "").replace(/\s+/g, '') === "거래완료";
      card.className = `product-card ${isCompleted ? 'is-completed' : ''}`;
      card.setAttribute('data-id', item.id);
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `${item.title}, ${formatPrice(item.price)}원`);

      const statusClass = getStatusClass(item.status);
      const priceText = item.price === 0 ? "나눔 🧡" : `${formatPrice(item.price)}원`;

      card.innerHTML = `
        <div class="card-thumb-wrap">
          <img class="card-thumb" src="${item.imageUrl}" alt="${item.title}" loading="lazy" />
          <span class="card-category-badge">${item.category}</span>
          ${isCompleted ? `
            <div class="card-completed-overlay">
              <span class="completed-overlay-badge">거래 완료</span>
            </div>
          ` : ''}
        </div>
        <div class="card-body">
          <div class="card-meta-top">
            <span class="status-badge ${statusClass}">${item.status}</span>
            <span class="card-seller-nick" title="작성자: ${item.seller.nickname}">🥔 ${item.seller.nickname}</span>
          </div>
          <h3 class="card-title">${item.title}</h3>
          <div class="card-subinfo">
            <span>${item.location}</span>
            <span class="card-dot">·</span>
            <span>${item.timeAgo}</span>
          </div>
          <div class="card-price-row">
            <span class="card-price">${priceText}</span>
          </div>
        </div>
      `;

      // 이미지 깨짐 방지 fallback
      const thumb = card.querySelector('.card-thumb');
      thumb.addEventListener('error', () => {
        thumb.src = "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600&auto=format&fit=crop&q=80";
      });

      // 카드 클릭 시 [화면 2] 상세 팝업 오픈
      card.addEventListener('click', () => openProductModal(item));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openProductModal(item);
        }
      });

      dom.productGrid.appendChild(card);
    });
  }

  function resetAllFilters() {
    searchQuery = "";
    dom.searchInput.value = "";
    dom.searchClearBtn.classList.remove('is-active');
    currentCategory = "전체";
    dom.categoryButtons.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-category') === "전체");
    });
    onlyAvailable = false;
    dom.toggleAvailable.checked = false;
    renderProductGrid();
  }

  // =========================================================================
  // 5. [화면 2] 상세 팝업 (모달) 로직 및 작성자 관리 (수정/삭제/상태변경)
  // =========================================================================
  function isCurrentUserAuthor(product) {
    if (!currentUser || !product) return false;
    const currentId = String(currentUser.id);
    const sellerId = String(product.sellerId || product.seller?.id || '');
    return currentId === sellerId;
  }

  function updateAuthorStatusButtons(status) {
    const buttons = document.querySelectorAll('.author-status-group .btn-status-toggle');
    buttons.forEach(btn => {
      const btnStatus = btn.getAttribute('data-status');
      btn.classList.toggle('active', btnStatus === status);
    });
  }

  async function changeProductStatus(newStatus) {
    if (!currentDetailProduct) return;
    if (currentDetailProduct.status === newStatus) return;

    const targetId = currentDetailProduct.id;
    const prevStatus = currentDetailProduct.status;

    // 1. UI 즉시 낙관적 업데이트
    currentDetailProduct.status = newStatus;
    dom.detailStatusBadge.className = `status-badge ${getStatusClass(newStatus)}`;
    dom.detailStatusBadge.textContent = newStatus;
    updateAuthorStatusButtons(newStatus);

    const inMemoryItem = products.find(p => p.id === targetId);
    if (inMemoryItem) inMemoryItem.status = newStatus;
    renderProductGrid();

    // 2. Supabase DB에 실시간 저장
    if (supabaseClient) {
      try {
        const { error } = await supabaseClient
          .from('products')
          .update({ 
            status: newStatus,
            updated_at: new Date().toISOString()
          })
          .eq('id', targetId);

        if (error) {
          console.error("Supabase 상태 저장 오류:", error);
          showToast("상태 저장 중 오류가 발생하여 되돌립니다.", "⚠️");
          // 롤백
          currentDetailProduct.status = prevStatus;
          dom.detailStatusBadge.className = `status-badge ${getStatusClass(prevStatus)}`;
          dom.detailStatusBadge.textContent = prevStatus;
          updateAuthorStatusButtons(prevStatus);
          if (inMemoryItem) inMemoryItem.status = prevStatus;
          renderProductGrid();
          return;
        }
      } catch (err) {
        console.error("Supabase 상태 업데이트 예외:", err);
      }
    }

    showToast(`거래 상태가 "${newStatus}"(으)로 변경되었습니다.`, "🥔");
  }

  function openEditModal(product) {
    if (!product) return;
    editingProductId = product.id;
    closeProductModal();

    // 폼 타이틀 & 제출 버튼 텍스트 변경
    if (dom.writeModalTitle) {
      dom.writeModalTitle.innerHTML = `<span>✏️</span> 내 게시글 수정하기`;
    }
    if (dom.btnWriteSubmit) {
      dom.btnWriteSubmit.innerHTML = `<span>🥔</span> <span>수정 완료</span>`;
    }

    // 기존 내용 폼에 채우기
    dom.productTitle.value = product.title || '';
    dom.productCategory.value = product.category || '';
    dom.productPrice.value = product.price !== undefined ? product.price : '';
    dom.productLocation.value = product.location || '';
    dom.productDesc.value = (product.description || '').replace(/\\n/g, '\n');
    if (dom.descCharCount) {
      dom.descCharCount.textContent = `${dom.productDesc.value.length} / 1000`;
    }

    // 상태 라디오 선택
    dom.statusRadios.forEach(radio => {
      radio.checked = (radio.value === product.status);
    });

    // 이미지 채우기
    if (product.imageUrl) {
      setPreviewImage(product.imageUrl);
      dom.productImageUrl.value = product.imageUrl;
      setImageMode('url');
    }

    clearAllErrors();
    dom.writeBackdrop.classList.add('is-open');
    dom.writeBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    setTimeout(() => dom.productTitle.focus(), 150);
  }

  async function handleAuthorDelete() {
    if (!currentDetailProduct) return;
    const target = currentDetailProduct;
    const confirmed = window.confirm(`"${target.title}"\n정말 이 게시글을 삭제하시겠습니까?\n삭제 후에는 복구할 수 없습니다.`);
    if (!confirmed) return;

    if (supabaseClient) {
      try {
        const { error } = await supabaseClient
          .from('products')
          .delete()
          .eq('id', target.id);

        if (error) {
          console.error("삭제 실패:", error);
          showToast("삭제 중 오류가 발생했습니다.", "⚠️");
          return;
        }
      } catch (err) {
        console.error("삭제 예외:", err);
        showToast("삭제 처리 중 문제가 발생했습니다.", "⚠️");
        return;
      }
    }

    products = products.filter(p => p.id !== target.id);
    closeProductModal();
    renderProductGrid();
    showToast("게시글이 삭제되었습니다.", "🗑️");
  }

  function openProductModal(product) {
    if (!product) return;
    currentDetailProduct = product;

    // 1. 이미지
    dom.detailImg.src = product.imageUrl;
    dom.detailImg.alt = product.title;
    dom.detailImg.onerror = () => {
      dom.detailImg.src = "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800&auto=format&fit=crop&q=80";
    };

    // 2. 판매 상태 뱃지 (상태별 색상 완벽 차별화)
    dom.detailStatusBadge.className = `status-badge ${getStatusClass(product.status)}`;
    dom.detailStatusBadge.textContent = product.status;

    // 3. 카테고리, 제목, 위치, 시간, 가격
    dom.detailCategory.textContent = product.category;
    dom.detailTitle.textContent = product.title;
    dom.detailLocation.textContent = product.location;
    dom.detailTimeAgo.textContent = product.timeAgo;
    dom.detailPrice.textContent = product.price === 0 ? "0 (무료 나눔)" : formatPrice(product.price);

    // 4. 상품 설명
    const descText = (product.description || "등록된 상세 설명이 없습니다.").replace(/\\n/g, '\n');
    dom.detailDesc.textContent = descText;

    // 5. 판매자 정보 (닉네임, 프로필, 판매지역, 감자온도)
    dom.detailSellerName.textContent = product.seller.nickname;
    dom.detailSellerLocation.textContent = `${product.seller.location} 인증`;
    dom.detailSellerAvatar.src = product.seller.profileImage;
    dom.detailSellerAvatar.onerror = () => {
      dom.detailSellerAvatar.src = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80";
    };

    const temp = product.seller.temperature || 36.5;
    dom.detailTempValue.textContent = `${temp.toFixed(1)}℃`;
    // 36.5 기준 프로그레스 너비 (최소 20%, 최대 100%)
    const fillPercent = Math.min(Math.max(((temp - 30) / 20) * 100, 20), 100);
    dom.detailTempFill.style.width = `${fillPercent}%`;

    // 6. 관심 추가(찜) 버튼 상태 복원
    updateWishButtonState(product.id);

    // 7. [작성자 전용 UI 제어] 자신이 쓴 글인 경우 수정/삭제 및 상태 선택 버튼 노출
    const isAuthor = isCurrentUserAuthor(product);
    if (isAuthor) {
      if (dom.authorManageBox) dom.authorManageBox.style.display = 'block';
      if (dom.authorActionBar) dom.authorActionBar.style.display = 'flex';
      if (dom.visitorActionBar) dom.visitorActionBar.style.display = 'none';
      updateAuthorStatusButtons(product.status);
    } else {
      if (dom.authorManageBox) dom.authorManageBox.style.display = 'none';
      if (dom.authorActionBar) dom.authorActionBar.style.display = 'none';
      if (dom.visitorActionBar) dom.visitorActionBar.style.display = 'flex';
    }

    // 모달 표시 & 스크롤 락
    dom.detailBackdrop.classList.add('is-open');
    dom.detailBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeProductModal() {
    dom.detailBackdrop.classList.remove('is-open');
    dom.detailBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    currentDetailProduct = null;
  }

  function updateWishButtonState(id) {
    const isWished = wishedIds.has(id);
    if (isWished) {
      dom.detailWishBtn.classList.add('is-wished');
      dom.detailWishText.textContent = '관심 목록에 있음';
    } else {
      dom.detailWishBtn.classList.remove('is-wished');
      dom.detailWishText.textContent = '관심 추가';
    }
  }

  // =========================================================================
  // 6. [화면 3] 글쓰기 / 수정 모달 및 입력 로직
  // =========================================================================
  function openWriteModal() {
    dom.writeBackdrop.classList.add('is-open');
    dom.writeBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    // 상품명에 자동 포커스
    setTimeout(() => dom.productTitle.focus(), 150);
  }

  function closeWriteModal() {
    dom.writeBackdrop.classList.remove('is-open');
    dom.writeBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    resetWriteForm();
  }

  function resetWriteForm() {
    editingProductId = null;
    if (dom.writeModalTitle) {
      dom.writeModalTitle.innerHTML = `<span>🥔</span> 내 물건 판매하기`;
    }
    if (dom.btnWriteSubmit) {
      dom.btnWriteSubmit.innerHTML = `<span>🥔</span> <span>작성 완료</span>`;
    }
    dom.writeForm.reset();
    writeImageBase64 = "";
    dom.imagePreviewContainer.style.display = 'none';
    dom.previewImg.src = '';
    dom.descCharCount.textContent = '0 / 1000';
    clearAllErrors();
    setImageMode('file');
  }

  function setImageMode(mode) {
    if (mode === 'file') {
      dom.tabModeFile.classList.add('active');
      dom.tabModeUrl.classList.remove('active');
      dom.fileInputSection.style.display = 'block';
      dom.urlInputSection.style.display = 'none';
    } else {
      dom.tabModeFile.classList.remove('active');
      dom.tabModeUrl.classList.add('active');
      dom.fileInputSection.style.display = 'none';
      dom.urlInputSection.style.display = 'flex';
    }
  }

  function setPreviewImage(src) {
    writeImageBase64 = src;
    dom.previewImg.src = src;
    dom.imagePreviewContainer.style.display = 'block';
  }

  function clearAllErrors() {
    document.querySelectorAll('.form-group.has-error').forEach(el => el.classList.remove('has-error'));
  }

  function validateField(field, condition) {
    const group = field.closest('.form-group');
    if (!condition) {
      if (group) group.classList.add('has-error');
      return false;
    } else {
      if (group) group.classList.remove('has-error');
      return true;
    }
  }

  // =========================================================================
  // 6-2. [인증] 로그인 / 회원가입 및 Supabase Auth 연동 로직
  // =========================================================================
  function updateAuthUI(user, profile) {
    if (user) {
      if (dom.btnHeaderLogin) dom.btnHeaderLogin.style.display = 'none';
      if (dom.headerUserArea) dom.headerUserArea.style.display = 'flex';
      const nickname = profile?.nickname || user.user_metadata?.nickname || (user.email ? user.email.split('@')[0] : '감자이웃');
      if (dom.headerUserName) dom.headerUserName.textContent = nickname;
    } else {
      if (dom.btnHeaderLogin) dom.btnHeaderLogin.style.display = 'inline-flex';
      if (dom.headerUserArea) dom.headerUserArea.style.display = 'none';
    }
  }

  async function loadUserProfile(userId, userMeta) {
    if (!supabaseClient || !userId) return null;
    try {
      const { data, error } = await supabaseClient
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (data) {
        return data;
      }

      // public.profiles 에 레코드가 없는 경우 기본 프로필 생성
      const defaultProfile = {
        id: userId,
        nickname: userMeta?.nickname || (userMeta?.email ? userMeta.email.split('@')[0] : '감자이웃'),
        avatar_url: userMeta?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        location: '강남구 역삼동',
        temperature: 36.5
      };

      const { data: created, error: createError } = await supabaseClient
        .from('profiles')
        .upsert(defaultProfile)
        .select('*')
        .single();

      if (createError) {
        console.warn("프로필 자동 생성 알림:", createError);
        return defaultProfile;
      }
      return created;
    } catch (err) {
      console.error("프로필 로드 예외:", err);
      return null;
    }
  }

  function openAuthModal(tab = 'login') {
    if (!dom.authBackdrop) return;
    dom.authBackdrop.classList.add('is-open');
    dom.authBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    switchAuthTab(tab);
  }

  function closeAuthModal() {
    if (!dom.authBackdrop) return;
    dom.authBackdrop.classList.remove('is-open');
    dom.authBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    resetAuthForms();
  }

  function switchAuthTab(tab) {
    resetAuthErrors();
    if (tab === 'login') {
      if (dom.tabAuthLogin) dom.tabAuthLogin.classList.add('active');
      if (dom.tabAuthSignup) dom.tabAuthSignup.classList.remove('active');
      if (dom.loginForm) dom.loginForm.style.display = 'flex';
      if (dom.signupForm) dom.signupForm.style.display = 'none';
      if (dom.authTitleText) dom.authTitleText.textContent = '감자 마켓 로그인';
      setTimeout(() => dom.loginEmail && dom.loginEmail.focus(), 150);
    } else {
      if (dom.tabAuthLogin) dom.tabAuthLogin.classList.remove('active');
      if (dom.tabAuthSignup) dom.tabAuthSignup.classList.add('active');
      if (dom.loginForm) dom.loginForm.style.display = 'none';
      if (dom.signupForm) dom.signupForm.style.display = 'flex';
      if (dom.authTitleText) dom.authTitleText.textContent = '감자 마켓 회원가입';
      setTimeout(() => dom.signupNickname && dom.signupNickname.focus(), 150);
    }
  }

  function resetAuthForms() {
    if (dom.loginForm) dom.loginForm.reset();
    if (dom.signupForm) dom.signupForm.reset();
    resetAuthErrors();
  }

  function resetAuthErrors() {
    if (dom.loginErrorAlert) {
      dom.loginErrorAlert.style.display = 'none';
      dom.loginErrorAlert.textContent = '';
    }
    if (dom.signupErrorAlert) {
      dom.signupErrorAlert.style.display = 'none';
      dom.signupErrorAlert.textContent = '';
    }
    document.querySelectorAll('.auth-form .form-group.has-error').forEach(el => el.classList.remove('has-error'));
  }

  async function handleLoginSubmit(e) {
    e.preventDefault();
    resetAuthErrors();

    const email = dom.loginEmail.value.trim();
    const password = dom.loginPassword.value;

    let isValid = true;
    if (!email || !email.includes('@')) {
      validateField(dom.loginEmail, false);
      isValid = false;
    }
    if (!password) {
      validateField(dom.loginPassword, false);
      isValid = false;
    }

    if (!isValid) return;

    if (!supabaseClient) {
      dom.loginErrorAlert.textContent = "Supabase 클라이언트가 연결되지 않았습니다.";
      dom.loginErrorAlert.style.display = 'block';
      return;
    }

    const originalBtnText = dom.btnLoginSubmit.innerHTML;
    dom.btnLoginSubmit.disabled = true;
    dom.btnLoginSubmit.innerHTML = `<span>⏳</span> <span>로그인 중...</span>`;

    try {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        console.error("로그인 실패:", error);
        let msg = "이메일 또는 비밀번호가 올바르지 않습니다.";
        if (error.message.includes("Email not confirmed")) {
          msg = "이메일 인증이 완료되지 않았습니다. 메일함을 확인해주세요.";
        }
        dom.loginErrorAlert.textContent = msg;
        dom.loginErrorAlert.style.display = 'block';
        return;
      }

      if (data?.user) {
        currentUser = data.user;
        currentUserProfile = await loadUserProfile(data.user.id, data.user.user_metadata);
        updateAuthUI(currentUser, currentUserProfile);

        const nickname = currentUserProfile?.nickname || "감자이웃";
        showToast(`${nickname}님, 반가워요! 🥔`);
        closeAuthModal();

        // 비로그인 상태에서 글쓰기를 눌렀던 경우 글쓰기 창 자동 오픈
        if (pendingOpenWriteAfterAuth) {
          pendingOpenWriteAfterAuth = false;
          setTimeout(() => {
            openWriteModal();
          }, 300);
        }
      }
    } catch (err) {
      console.error("로그인 예외:", err);
      dom.loginErrorAlert.textContent = "로그인 처리 중 문제가 발생했습니다.";
      dom.loginErrorAlert.style.display = 'block';
    } finally {
      dom.btnLoginSubmit.disabled = false;
      dom.btnLoginSubmit.innerHTML = originalBtnText;
    }
  }

  async function handleSignupSubmit(e) {
    e.preventDefault();
    resetAuthErrors();

    const nickname = dom.signupNickname.value.trim();
    const email = dom.signupEmail.value.trim();
    const password = dom.signupPassword.value;

    let isValid = true;
    if (!nickname || nickname.length < 2) {
      validateField(dom.signupNickname, false);
      isValid = false;
    }
    if (!email || !email.includes('@')) {
      validateField(dom.signupEmail, false);
      isValid = false;
    }
    if (!password || password.length < 6) {
      validateField(dom.signupPassword, false);
      isValid = false;
    }

    if (!isValid) return;

    if (!supabaseClient) {
      dom.signupErrorAlert.textContent = "Supabase 클라이언트가 연결되지 않았습니다.";
      dom.signupErrorAlert.style.display = 'block';
      return;
    }

    const originalBtnText = dom.btnSignupSubmit.innerHTML;
    dom.btnSignupSubmit.disabled = true;
    dom.btnSignupSubmit.innerHTML = `<span>⏳</span> <span>회원가입 처리 중...</span>`;

    try {
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          data: {
            nickname: nickname
          }
        }
      });

      if (error) {
        console.error("회원가입 실패:", error);
        let msg = error.message;
        if (error.message.includes("already registered") || error.message.includes("User already registered")) {
          msg = "이미 가입된 이메일 주소입니다. 로그인해주세요.";
        }
        dom.signupErrorAlert.textContent = msg;
        dom.signupErrorAlert.style.display = 'block';
        return;
      }

      if (data?.user) {
        // public.profiles 에 프로필 생성/저장
        const newProfile = {
          id: data.user.id,
          nickname: nickname,
          avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
          location: '강남구 역삼동',
          temperature: 36.5
        };

        try {
          const { data: savedProfile, error: profileErr } = await supabaseClient
            .from('profiles')
            .upsert(newProfile)
            .select('*')
            .single();

          currentUserProfile = savedProfile || newProfile;
        } catch (pe) {
          console.warn("프로필 저장 알림:", pe);
          currentUserProfile = newProfile;
        }

        currentUser = data.user;

        // 세션이 바로 활성화된 경우 (Auto Confirm)
        if (data.session) {
          updateAuthUI(currentUser, currentUserProfile);
          showToast(`${nickname}님 환영합니다! 🎉`);
          closeAuthModal();

          if (pendingOpenWriteAfterAuth) {
            pendingOpenWriteAfterAuth = false;
            setTimeout(() => {
              openWriteModal();
            }, 300);
          }
        } else {
          // 이메일 인증이 필요한 경우 안내
          showToast("회원가입 완료! 인증 이메일을 확인하거나 로그인해주세요.", "📧");
          switchAuthTab('login');
          if (dom.loginEmail) dom.loginEmail.value = email;
        }
      }
    } catch (err) {
      console.error("회원가입 예외:", err);
      dom.signupErrorAlert.textContent = "가입 처리 중 문제가 발생했습니다.";
      dom.signupErrorAlert.style.display = 'block';
    } finally {
      dom.btnSignupSubmit.disabled = false;
      dom.btnSignupSubmit.innerHTML = originalBtnText;
    }
  }

  // =========================================================================
  // 7. 이벤트 바인딩
  // =========================================================================
  function bindAllEvents() {
    // 1) 로고 클릭
    dom.logoHome.addEventListener('click', (e) => {
      e.preventDefault();
      resetAllFilters();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 2) 실시간 검색
    dom.searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      dom.searchClearBtn.classList.toggle('is-active', searchQuery.length > 0);
      renderProductGrid();
    });

    dom.searchClearBtn.addEventListener('click', () => {
      searchQuery = "";
      dom.searchInput.value = "";
      dom.searchClearBtn.classList.remove('is-active');
      dom.searchInput.focus();
      renderProductGrid();
    });

    // 3) 상단 글쓰기 버튼 -> [화면 3] 글쓰기 모달 열기 (비로그인 시 로그인 모달 먼저 오픈)
    dom.btnHeaderWrite.addEventListener('click', () => {
      if (!currentUser) {
        pendingOpenWriteAfterAuth = true;
        showToast("글쓰기는 로그인 후 이용할 수 있어요!", "🔒");
        openAuthModal('login');
      } else {
        openWriteModal();
      }
    });

    // 4) 상단 로그인 버튼 -> 인증 모달 열기
    if (dom.btnHeaderLogin) {
      dom.btnHeaderLogin.addEventListener('click', () => {
        pendingOpenWriteAfterAuth = false;
        openAuthModal('login');
      });
    }

    // 4-1) 상단 로그아웃 버튼
    if (dom.btnHeaderLogout) {
      dom.btnHeaderLogout.addEventListener('click', async () => {
        if (!supabaseClient) return;
        try {
          await supabaseClient.auth.signOut();
          currentUser = null;
          currentUserProfile = null;
          updateAuthUI(null, null);
          showToast("안전하게 로그아웃되었습니다.", "🥔");
        } catch (err) {
          console.error("로그아웃 오류:", err);
          showToast("로그아웃 중 오류가 발생했습니다.", "⚠️");
        }
      });
    }

    // [인증] 모달 닫기
    if (dom.authCloseBtn) {
      dom.authCloseBtn.addEventListener('click', closeAuthModal);
    }
    if (dom.authBackdrop) {
      dom.authBackdrop.addEventListener('click', (e) => {
        if (e.target === dom.authBackdrop) closeAuthModal();
      });
    }

    // [인증] 탭 및 모드 전환
    if (dom.tabAuthLogin) {
      dom.tabAuthLogin.addEventListener('click', () => switchAuthTab('login'));
    }
    if (dom.tabAuthSignup) {
      dom.tabAuthSignup.addEventListener('click', () => switchAuthTab('signup'));
    }
    if (dom.btnGoToSignup) {
      dom.btnGoToSignup.addEventListener('click', () => switchAuthTab('signup'));
    }
    if (dom.btnGoToLogin) {
      dom.btnGoToLogin.addEventListener('click', () => switchAuthTab('login'));
    }

    // [인증] 폼 제출
    if (dom.loginForm) {
      dom.loginForm.addEventListener('submit', handleLoginSubmit);
    }
    if (dom.signupForm) {
      dom.signupForm.addEventListener('submit', handleSignupSubmit);
    }

    // 5) 카테고리 버튼 선택
    dom.categoryButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        dom.categoryButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.getAttribute('data-category');
        renderProductGrid();
      });
    });

    // 6) 거래 가능만 보기 토글
    dom.toggleAvailable.addEventListener('change', (e) => {
      onlyAvailable = e.target.checked;
      renderProductGrid();
      if (onlyAvailable) {
        showToast("거래 완료 상품을 숨겼습니다.", "✨");
      }
    });

    // 7) 상세 모달 닫기
    dom.detailCloseBtn.addEventListener('click', closeProductModal);
    dom.detailBackdrop.addEventListener('click', (e) => {
      if (e.target === dom.detailBackdrop) closeProductModal();
    });

    // 8) 상세 모달 액션 버튼
    dom.detailWishBtn.addEventListener('click', async () => {
      if (!currentDetailProduct) return;
      const id = currentDetailProduct.id;
      if (wishedIds.has(id)) {
        wishedIds.delete(id);
        updateWishButtonState(id);
        showToast("관심 상품에서 제외되었습니다.", "🤍");
        if (supabaseClient) {
          try {
            await supabaseClient.from('wishlists').delete().match({ user_id: CURRENT_USER_ID, product_id: id });
          } catch (e) {
            console.error("Wishlist delete error:", e);
          }
        }
      } else {
        wishedIds.add(id);
        updateWishButtonState(id);
        showToast("관심 상품에 등록되었습니다!", "🧡");
        if (supabaseClient) {
          try {
            await supabaseClient.from('wishlists').insert([{ user_id: CURRENT_USER_ID, product_id: id }]);
          } catch (e) {
            console.error("Wishlist insert error:", e);
          }
        }
      }
    });

    dom.detailChatBtn.addEventListener('click', () => {
      showToast("감자톡(1:1 채팅) 서비스는 준비 중입니다.", "💬");
    });

    // 8-1) [작성자 전용] 거래 상태 실시간 변경 버튼
    document.querySelectorAll('.author-status-group .btn-status-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetStatus = btn.getAttribute('data-status');
        if (targetStatus) {
          changeProductStatus(targetStatus);
        }
      });
    });

    // 8-2) [작성자 전용] 게시글 수정 / 삭제 버튼
    if (dom.btnAuthorEdit) {
      dom.btnAuthorEdit.addEventListener('click', () => {
        if (currentDetailProduct) {
          openEditModal(currentDetailProduct);
        }
      });
    }

    if (dom.btnAuthorDelete) {
      dom.btnAuthorDelete.addEventListener('click', handleAuthorDelete);
    }

    // 9) 글쓰기 모달 닫기
    dom.writeCloseBtn.addEventListener('click', closeWriteModal);
    dom.writeCancelBtn.addEventListener('click', closeWriteModal);
    dom.writeBackdrop.addEventListener('click', (e) => {
      if (e.target === dom.writeBackdrop) closeWriteModal();
    });

    // ESC 키로 모달 닫기
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' || e.key === 'Esc') {
        if (dom.authBackdrop && dom.authBackdrop.classList.contains('is-open')) {
          closeAuthModal();
        } else if (dom.writeBackdrop && dom.writeBackdrop.classList.contains('is-open')) {
          closeWriteModal();
        } else if (dom.detailBackdrop && dom.detailBackdrop.classList.contains('is-open')) {
          closeProductModal();
        }
      }
    });

    // 10) 글쓰기 이미지 모드 전환
    dom.tabModeFile.addEventListener('click', () => setImageMode('file'));
    dom.tabModeUrl.addEventListener('click', () => setImageMode('url'));

    // 파일 선택 및 Drag & Drop
    dom.fileDropArea.addEventListener('click', () => dom.productImageFile.click());
    dom.productImageFile.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => setPreviewImage(event.target.result);
        reader.readAsDataURL(file);
      }
    });

    // URL 입력 적용
    dom.btnApplyUrl.addEventListener('click', () => {
      const url = dom.productImageUrl.value.trim();
      if (url) {
        setPreviewImage(url);
        showToast("이미지 URL이 적용되었습니다.", "🖼️");
      }
    });

    // 이미지 삭제
    dom.btnRemoveImage.addEventListener('click', () => {
      writeImageBase64 = "";
      dom.previewImg.src = "";
      dom.imagePreviewContainer.style.display = 'none';
      dom.productImageFile.value = "";
      dom.productImageUrl.value = "";
    });

    // 글자수 카운터
    dom.productDesc.addEventListener('input', () => {
      const len = dom.productDesc.value.length;
      dom.descCharCount.textContent = `${len} / 1000`;
    });

    // 입력 필드 변경 시 에러 초기화
    [dom.productTitle, dom.productCategory, dom.productPrice, dom.productLocation, dom.productDesc].forEach(field => {
      field.addEventListener('input', () => {
        const group = field.closest('.form-group');
        if (group) group.classList.remove('has-error');
      });
    });

    // 11) 글쓰기 폼 [작성 완료] 제출 처리
    dom.writeForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // 0) 로그인 검증 (미로그인 상태 차단)
      if (!currentUser) {
        showToast("글을 작성하려면 로그인이 필요합니다.", "🔒");
        pendingOpenWriteAfterAuth = true;
        closeWriteModal();
        openAuthModal('login');
        return;
      }

      const title = dom.productTitle.value.trim();
      const category = dom.productCategory.value;
      const priceStr = dom.productPrice.value;
      const location = dom.productLocation.value.trim();
      const desc = dom.productDesc.value.trim();

      let selectedStatus = '판매 중';
      document.querySelectorAll('input[name="productStatus"]').forEach(radio => {
        if (radio.checked) selectedStatus = radio.value;
      });

      // 유효성 검사
      const isTitleValid = validateField(dom.productTitle, title.length >= 2);
      const isCategoryValid = validateField(dom.productCategory, category !== "");
      const isPriceValid = validateField(dom.productPrice, priceStr !== "" && Number(priceStr) >= 0);
      const isLocationValid = validateField(dom.productLocation, location.length >= 2);
      const isDescValid = validateField(dom.productDesc, desc.length >= 5);

      if (!isTitleValid || !isCategoryValid || !isPriceValid || !isLocationValid || !isDescValid) {
        showToast("입력 항목을 확인해주세요.", "⚠️");
        return;
      }

      // 새 상품 이미지 설정
      const finalImage = writeImageBase64 || "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=800&auto=format&fit=crop&q=80";

      const submitBtn = dom.writeForm.querySelector('button[type="submit"]');
      const originalBtnHtml = submitBtn.innerHTML;

      // [1] 수정 모드인 경우 (editingProductId 가 존재)
      if (editingProductId) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>⏳</span> <span>수정 사항 저장 중...</span>`;

        try {
          const updateData = {
            title: title,
            category: category,
            price: parseInt(priceStr, 10),
            location: location,
            status: selectedStatus,
            image_url: finalImage,
            description: desc,
            updated_at: new Date().toISOString()
          };

          if (supabaseClient) {
            const { data, error } = await supabaseClient
              .from('products')
              .update(updateData)
              .eq('id', editingProductId)
              .select(`
                id,
                seller_id,
                title,
                category,
                price,
                location,
                status,
                image_url,
                description,
                created_at,
                seller:profiles (
                  id,
                  nickname,
                  avatar_url,
                  location,
                  temperature
                )
              `)
              .single();

            if (error) {
              console.error("Supabase 상품 수정 오류:", error);
              showToast("수정 저장 중 오류가 발생했습니다.", "⚠️");
              submitBtn.disabled = false;
              submitBtn.innerHTML = originalBtnHtml;
              return;
            }

            if (data) {
              const updatedMapped = mapSupabaseProduct(data);
              const idx = products.findIndex(p => p.id === editingProductId);
              if (idx !== -1) {
                products[idx] = updatedMapped;
              }
            }
          } else {
            // 로컬 Fallback
            const idx = products.findIndex(p => p.id === editingProductId);
            if (idx !== -1) {
              products[idx] = {
                ...products[idx],
                ...updateData,
                imageUrl: finalImage
              };
            }
          }

          const savedId = editingProductId;
          closeWriteModal();
          renderProductGrid();
          showToast("게시글이 성공적으로 수정되었습니다!", "✏️");

          const editedProd = products.find(p => p.id === savedId);
          if (editedProd) {
            setTimeout(() => openProductModal(editedProd), 250);
          }
        } catch (err) {
          console.error("수정 처리 예외:", err);
          showToast("수정 처리 중 문제가 발생했습니다.", "⚠️");
        } finally {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }
        return;
      }

      // [2] 신규 등록 모드인 경우
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>⏳</span> <span>수파베이스에 저장 중...</span>`;

      try {
        if (supabaseClient) {
          const effectiveSellerId = currentUser.id;
          if (!currentUserProfile) {
            currentUserProfile = await loadUserProfile(currentUser.id, currentUser.user_metadata);
          }

          // Supabase 데이터베이스에 새 상품 삽입 (작성자 ID: 현재 로그인된 유저 ID)
          const { data, error } = await supabaseClient
            .from('products')
            .insert([{
              seller_id: effectiveSellerId,
              title: title,
              category: category,
              price: parseInt(priceStr, 10),
              location: location,
              status: selectedStatus,
              image_url: finalImage,
              description: desc
            }])
            .select(`
              id,
              seller_id,
              title,
              category,
              price,
              location,
              status,
              image_url,
              description,
              created_at,
              seller:profiles (
                id,
                nickname,
                avatar_url,
                location,
                temperature
              )
            `)
            .single();

          if (error) {
            console.error("Supabase 상품 저장 오류:", error);
            showToast("수파베이스 저장 중 오류가 발생했습니다.", "⚠️");
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHtml;
            return;
          }

          let newProduct = mapSupabaseProduct(data);
          // 작성자 닉네임 보정
          if (!newProduct.seller.nickname || newProduct.seller.nickname === "감자이웃") {
            if (currentUserProfile?.nickname) {
              newProduct.seller.nickname = currentUserProfile.nickname;
            }
          }
          products.unshift(newProduct);
        } else {
          // 로컬 Fallback
          const authorNick = currentUserProfile?.nickname || "행복한감자";
          const newProduct = {
            id: Date.now(),
            sellerId: currentUser ? currentUser.id : CURRENT_USER_ID,
            title: title,
            category: category,
            price: parseInt(priceStr, 10),
            location: location,
            timeAgo: "방금 전",
            status: selectedStatus,
            imageUrl: finalImage,
            description: desc,
            seller: {
              nickname: authorNick,
              profileImage: currentUserProfile?.avatar_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
              location: location,
              temperature: 36.5
            }
          };
          products.unshift(newProduct);
        }

        // 필터 초기화 후 재렌더링
        currentCategory = "전체";
        dom.categoryButtons.forEach(btn => {
          btn.classList.toggle('active', btn.getAttribute('data-category') === "전체");
        });
        renderProductGrid();

        // 모달 닫기 & 축하 알림
        closeWriteModal();
        showToast("수파베이스에 새 상품이 등록되었습니다!", "🎉");

        // 화면 최상단으로 부드럽게 스크롤
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (err) {
        console.error("상품 등록 처리 오류:", err);
        showToast("등록 중 문제가 발생했습니다.", "⚠️");
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
    });
  }

  // =========================================================================
  // 8. 초기 실행
  // =========================================================================
  async function init() {
    bindAllEvents();
    console.log("🥔 감자(Gamza) 중고거래 마켓 초기화 시작...");

    // Supabase Auth 세션 확인 및 실시간 리스너 연결
    if (supabaseClient) {
      try {
        // 1. 기존 로그인 세션이 유지되어 있는지 확인
        const { data: { session }, error: sessionErr } = await supabaseClient.auth.getSession();
        if (sessionErr) console.warn("세션 조회 알림:", sessionErr);

        if (session?.user) {
          currentUser = session.user;
          currentUserProfile = await loadUserProfile(currentUser.id, currentUser.user_metadata);
          updateAuthUI(currentUser, currentUserProfile);
          console.log(`🥔 기존 세션 복원 성공: ${currentUserProfile?.nickname || currentUser.email}`);
        } else {
          updateAuthUI(null, null);
        }

        // 2. 인증 상태 변화 이벤트 구독 (로그인, 로그아웃, 토큰 갱신)
        supabaseClient.auth.onAuthStateChange(async (event, session) => {
          console.log(`🥔 Auth 상태 변화 감지: [${event}]`);
          if (session?.user) {
            currentUser = session.user;
            currentUserProfile = await loadUserProfile(currentUser.id, currentUser.user_metadata);
            updateAuthUI(currentUser, currentUserProfile);
          } else {
            currentUser = null;
            currentUserProfile = null;
            updateAuthUI(null, null);
          }
        });
      } catch (authInitErr) {
        console.error("Auth 초기화 예외:", authInitErr);
      }
    }

    await fetchProductsFromSupabase();
    console.log("🥔 수파베이스 연결 및 데이터 렌더링 완료!");
  }

  // DOM 로드 완료 시 실행
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
