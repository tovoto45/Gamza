/**
 * 감자 (Gamza) 프로젝트 - 상품 상세 팝업(모달) 컴포넌트
 * 파일: part2_modal.js
 * 
 * 주요 기능:
 * - openProductModal(product): 상품 상세 모달 열기 및 데이터 바인딩
 * - closeProductModal(): 모달 닫기
 * - ESC 키, 모달 바깥 딤드(오버레이) 클릭, 상단 닫기(X) 버튼 닫기 처리
 * - 관심(찜) 토글 상태 관리 및 피드백 토스트
 * - 채팅 시작하기 버튼 안내 토스트
 * - 감자온도 게이지 동적 계산
 * - 모바일/데스크탑 반응형 대응 및 스크롤 락
 */

(function () {
  'use strict';

  // 관심(찜) 목록 상태를 담는 Set (상품 ID 저장)
  const wishedProductIds = new Set();

  // 현재 열려있는 상품 데이터 캐시
  let currentProduct = null;

  // 기본 감자 매너온도 (데이터에 없을 경우 기본값 36.5℃)
  const DEFAULT_POTATO_TEMP = 36.5;

  /**
   * DOM 요소 참조 캐싱
   */
  const elements = {
    backdrop: null,
    container: null,
    closeBtn: null,
    productImg: null,
    statusBadge: null,
    categoryTag: null,
    title: null,
    locationText: null,
    timeAgoText: null,
    priceText: null,
    description: null,
    sellerAvatar: null,
    sellerName: null,
    sellerLocation: null,
    tempValue: null,
    tempFill: null,
    wishBtn: null,
    wishText: null,
    chatBtn: null,
    toastContainer: null
  };

  /**
   * 초기 DOM 요소 조회 및 이벤트 바인딩
   */
  function initElements() {
    elements.backdrop = document.getElementById('gamzaModalBackdrop');
    elements.container = document.getElementById('gamzaModalContainer');
    elements.closeBtn = document.getElementById('gamzaModalCloseBtn');
    elements.productImg = document.getElementById('gamzaModalImg');
    elements.statusBadge = document.getElementById('gamzaModalStatusBadge');
    elements.categoryTag = document.getElementById('gamzaModalCategory');
    elements.title = document.getElementById('gamzaModalTitle');
    elements.locationText = document.getElementById('gamzaModalLocation');
    elements.timeAgoText = document.getElementById('gamzaModalTimeAgo');
    elements.priceText = document.getElementById('gamzaModalPrice');
    elements.description = document.getElementById('gamzaModalDesc');
    elements.sellerAvatar = document.getElementById('gamzaModalSellerAvatar');
    elements.sellerName = document.getElementById('gamzaModalSellerName');
    elements.sellerLocation = document.getElementById('gamzaModalSellerLocation');
    elements.tempValue = document.getElementById('gamzaModalTempValue');
    elements.tempFill = document.getElementById('gamzaModalTempFill');
    elements.wishBtn = document.getElementById('gamzaModalWishBtn');
    elements.wishText = document.getElementById('gamzaModalWishText');
    elements.chatBtn = document.getElementById('gamzaModalChatBtn');
    elements.toastContainer = document.getElementById('gamzaToastContainer');

    bindEvents();
  }

  /**
   * 이벤트 리스너 등록
   */
  function bindEvents() {
    if (!elements.backdrop) return;

    // 1. 닫기 (X) 버튼 클릭
    if (elements.closeBtn) {
      elements.closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeProductModal();
      });
    }

    // 2. 바깥 딤드(오버레이) 클릭 시 닫기 (컨테이너 내부 클릭 시는 전파 방지)
    elements.backdrop.addEventListener('click', (e) => {
      if (e.target === elements.backdrop) {
        closeProductModal();
      }
    });

    if (elements.container) {
      elements.container.addEventListener('click', (e) => {
        e.stopPropagation();
      });
    }

    // 3. ESC 키 입력 시 닫기
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' || e.key === 'Esc') {
        if (elements.backdrop && elements.backdrop.classList.contains('is-open')) {
          closeProductModal();
        }
      }
    });

    // 4. 관심 추가 버튼 클릭
    if (elements.wishBtn) {
      elements.wishBtn.addEventListener('click', handleWishToggle);
    }

    // 5. 채팅 시작하기 버튼 클릭
    if (elements.chatBtn) {
      elements.chatBtn.addEventListener('click', handleChatClick);
    }

    // 이미지 로드 에러 시 감자 기본 이미지 대체
    if (elements.productImg) {
      elements.productImg.addEventListener('error', () => {
        elements.productImg.src = 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600&auto=format&fit=crop&q=80';
      });
    }

    if (elements.sellerAvatar) {
      elements.sellerAvatar.addEventListener('error', () => {
        elements.sellerAvatar.src = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80';
      });
    }
  }

  /**
   * 판매 상태 뱃지 클래스 및 텍스트 설정
   */
  function applyStatusBadge(status) {
    if (!elements.statusBadge) return;

    elements.statusBadge.className = 'gamza-status-badge';
    const normalizedStatus = (status || '판매 중').trim();

    if (normalizedStatus === '판매 중') {
      elements.statusBadge.classList.add('selling');
      elements.statusBadge.textContent = '판매 중';
    } else if (normalizedStatus === '예약 중') {
      elements.statusBadge.classList.add('reserved');
      elements.statusBadge.textContent = '예약 중';
    } else if (normalizedStatus === '거래 완료') {
      elements.statusBadge.classList.add('completed');
      elements.statusBadge.textContent = '거래 완료';
    } else {
      elements.statusBadge.classList.add('selling');
      elements.statusBadge.textContent = normalizedStatus;
    }
  }

  /**
   * 감자 매너온도 UI 계산 및 렌더링
   * 기준: 36.5℃ 기본, 최저 0℃, 최고 60℃ 기준 게이지 백분율 계산
   */
  function applyPotatoTemperature(temp) {
    const temperature = typeof temp === 'number' ? temp : DEFAULT_POTATO_TEMP;
    
    if (elements.tempValue) {
      elements.tempValue.textContent = `${temperature.toFixed(1)}℃`;
    }

    if (elements.tempFill) {
      // 36.5도일 때 약 60% 정도 차도록 0~60도 스케일링
      const clamped = Math.max(0, Math.min(60, temperature));
      const percentage = Math.round((clamped / 60) * 100);
      elements.tempFill.style.width = `${percentage}%`;
    }
  }

  /**
   * 관심(찜) 버튼 상태 갱신
   */
  function updateWishButtonState(productId) {
    if (!elements.wishBtn) return;

    const isWished = wishedProductIds.has(productId);
    if (isWished) {
      elements.wishBtn.classList.add('is-wished');
      if (elements.wishText) elements.wishText.textContent = '관심 등록됨';
    } else {
      elements.wishBtn.classList.remove('is-wished');
      if (elements.wishText) elements.wishText.textContent = '관심 추가';
    }
  }

  /**
   * 관심(찜) 토글 이벤트 핸들러
   */
  function handleWishToggle() {
    if (!currentProduct || !currentProduct.id) return;

    const id = currentProduct.id;
    if (wishedProductIds.has(id)) {
      wishedProductIds.delete(id);
      updateWishButtonState(id);
      showGamzaToast('관심 목록에서 제외되었습니다. 🤍');
    } else {
      wishedProductIds.add(id);
      updateWishButtonState(id);
      showGamzaToast('관심 목록에 추가되었습니다! 🥔 ♡');
    }
  }

  /**
   * 채팅 시작하기 이벤트 핸들러
   */
  function handleChatClick() {
    const sellerName = currentProduct?.seller?.nickname || '판매자';
    showGamzaToast(`'${sellerName}'님과의 감자톡 서비스는 곧 출시됩니다! 🥔💬`);
  }

  /**
   * 토스트 알림 표시 함수
   */
  function showGamzaToast(message) {
    if (!elements.toastContainer) {
      elements.toastContainer = document.getElementById('gamzaToastContainer');
      if (!elements.toastContainer) {
        const container = document.createElement('div');
        container.id = 'gamzaToastContainer';
        container.className = 'gamza-toast-container';
        document.body.appendChild(container);
        elements.toastContainer = container;
      }
    }

    const toast = document.createElement('div');
    toast.className = 'gamza-toast';
    toast.innerHTML = `<span>🥔</span><span>${message}</span>`;

    elements.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('fade-out');
      toast.addEventListener('animationend', () => {
        toast.remove();
      });
    }, 2400);
  }

  /**
   * 상품 상세 모달 열기 함수 (공개 인터페이스)
   * @param {Object} product - 상품 상세 객체
   */
  function openProductModal(product) {
    if (!product) {
      console.warn('[Gamza Modal] openProductModal: product 데이터가 유효하지 않습니다.');
      return;
    }

    if (!elements.backdrop) {
      initElements();
    }

    currentProduct = product;

    // 1. 상품 이미지
    if (elements.productImg) {
      elements.productImg.src = product.imageUrl || 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&auto=format&fit=crop&q=80';
      elements.productImg.alt = product.title || '감자 상품 이미지';
    }

    // 2. 판매 상태 뱃지
    applyStatusBadge(product.status);

    // 3. 카테고리
    if (elements.categoryTag) {
      elements.categoryTag.textContent = product.category || '기타';
    }

    // 4. 상품명
    if (elements.title) {
      elements.title.textContent = product.title || '제목 없음';
    }

    // 5. 판매 위치 및 업로드 시간
    if (elements.locationText) {
      elements.locationText.textContent = product.location || '위치 미지정';
    }
    if (elements.timeAgoText) {
      elements.timeAgoText.textContent = product.timeAgo || '방금 전';
    }

    // 6. 가격 (원 단위 포맷팅)
    if (elements.priceText) {
      const formattedPrice = typeof product.price === 'number'
        ? product.price.toLocaleString('ko-KR')
        : (product.price || '0');
      elements.priceText.textContent = formattedPrice;
    }

    // 7. 상품 설명 (줄바꿈 보존)
    if (elements.description) {
      elements.description.textContent = product.description || '상세 설명이 등록되지 않았습니다.';
    }

    // 8. 판매자 정보
    const seller = product.seller || {};
    if (elements.sellerAvatar) {
      elements.sellerAvatar.src = seller.profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80';
      elements.sellerAvatar.alt = (seller.nickname || '판매자') + ' 프로필';
    }
    if (elements.sellerName) {
      elements.sellerName.textContent = seller.nickname || '감자 이웃';
    }
    if (elements.sellerLocation) {
      elements.sellerLocation.textContent = seller.location || product.location || '동네 인증 완료';
    }

    // 9. 매너 감자온도
    applyPotatoTemperature(seller.temperature || product.temperature || DEFAULT_POTATO_TEMP);

    // 10. 관심 상태 반영
    updateWishButtonState(product.id);

    // 모달 표시 & 바디 스크롤 방지
    elements.backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    // 포커스 접근성 처리
    if (elements.closeBtn) {
      elements.closeBtn.focus();
    }
  }

  /**
   * 상품 상세 모달 닫기 함수 (공개 인터페이스)
   */
  function closeProductModal() {
    if (!elements.backdrop) return;

    elements.backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
    currentProduct = null;
  }

  // DOM 로드 완료 시 초기화
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initElements);
  } else {
    initElements();
  }

  // 외부 연동 및 Agent 1 연동을 위한 전역 공개
  window.openProductModal = openProductModal;
  window.closeProductModal = closeProductModal;
  window.showGamzaToast = showGamzaToast;

  // dispatchDetailView 또는 gamza:openDetail 커스텀 이벤트 지원
  window.addEventListener('dispatchDetailView', (e) => {
    if (e.detail) {
      if (typeof e.detail === 'object' && e.detail.title) {
        openProductModal(e.detail);
      }
    }
  });

  window.addEventListener('gamza:openDetail', (e) => {
    if (e.detail && (e.detail.product || e.detail)) {
      openProductModal(e.detail.product || e.detail);
    }
  });

})();
