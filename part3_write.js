/**
 * 감자 (Gamza) 프로젝트 - [화면 3] 글쓰기 / 상품 등록 모듈
 * 
 * 주요 기능:
 * 1. openWriteModal() : 상품 등록 모달 열기
 * 2. closeWriteModal() : 상품 등록 모달 닫기
 * 3. onProductSubmit(newProductData) : 상품 등록 완료 콜백
 * 4. 이미지 파일(FileReader) & 이미지 URL 등록 및 미리보기 지원
 * 5. 친절한 폼 유효성 검사 및 토스트 알림
 */

(function () {
  'use strict';

  // 기본 대체 이미지 (이미지 미지정 시 사용)
  const DEFAULT_PLACEHOLDER_IMAGE = "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600&auto=format&fit=crop&q=80";

  // 상태 관리
  let currentImageUrl = '';
  let activeImageMode = 'file'; // 'file' | 'url'

  // DOM 요소 캐시
  const elements = {};

  // 초기화 함수
  function init() {
    cacheDOMElements();
    bindEvents();
  }

  function cacheDOMElements() {
    elements.backdrop = document.getElementById('gamzaWriteModalBackdrop');
    elements.modal = document.getElementById('gamzaWriteModal');
    elements.closeBtn = document.getElementById('btnWriteClose');
    elements.cancelBtn = document.getElementById('btnWriteCancel');
    elements.form = document.getElementById('gamzaWriteForm');
    elements.submitBtn = document.getElementById('btnWriteSubmit');

    // 이미지 관련
    elements.modeTabFile = document.getElementById('tabModeFile');
    elements.modeTabUrl = document.getElementById('tabModeUrl');
    elements.fileInputSection = document.getElementById('fileInputSection');
    elements.urlInputSection = document.getElementById('urlInputSection');
    elements.imageFileInput = document.getElementById('productImageFile');
    elements.fileDropArea = document.getElementById('fileDropArea');
    elements.imageUrlInput = document.getElementById('productImageUrl');
    elements.btnApplyUrl = document.getElementById('btnApplyUrl');
    elements.previewContainer = document.getElementById('imagePreviewContainer');
    elements.previewImg = document.getElementById('previewImg');
    elements.btnRemoveImage = document.getElementById('btnRemoveImage');

    // 폼 입력 필드
    elements.titleInput = document.getElementById('productTitle');
    elements.categorySelect = document.getElementById('productCategory');
    elements.priceInput = document.getElementById('productPrice');
    elements.locationInput = document.getElementById('productLocation');
    elements.descInput = document.getElementById('productDesc');
    elements.descCounter = document.getElementById('descCharCount');
    elements.statusRadios = document.querySelectorAll('input[name="productStatus"]');

    // 토스트 요소
    elements.toast = document.getElementById('gamzaToast');
  }

  function bindEvents() {
    if (!elements.backdrop) return;

    // 모달 닫기 이벤트 (버튼, 배경 클릭, ESC 키)
    if (elements.closeBtn) elements.closeBtn.addEventListener('click', closeWriteModal);
    if (elements.cancelBtn) elements.cancelBtn.addEventListener('click', closeWriteModal);

    elements.backdrop.addEventListener('click', (e) => {
      if (e.target === elements.backdrop) {
        closeWriteModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isModalOpen()) {
        closeWriteModal();
      }
    });

    // 이미지 모드 탭 전환
    if (elements.modeTabFile && elements.modeTabUrl) {
      elements.modeTabFile.addEventListener('click', () => setImageMode('file'));
      elements.modeTabUrl.addEventListener('click', () => setImageMode('url'));
    }

    // 파일 선택 및 Drag & Drop 처리
    if (elements.fileDropArea && elements.imageFileInput) {
      elements.fileDropArea.addEventListener('click', () => {
        elements.imageFileInput.click();
      });

      elements.imageFileInput.addEventListener('change', handleFileSelect);

      // 드래그 앤 드롭
      ['dragenter', 'dragover'].forEach(eventName => {
        elements.fileDropArea.addEventListener(eventName, (e) => {
          e.preventDefault();
          e.stopPropagation();
          elements.fileDropArea.parentElement.classList.add('is-dragover');
        });
      });

      ['dragleave', 'drop'].forEach(eventName => {
        elements.fileDropArea.addEventListener(eventName, (e) => {
          e.preventDefault();
          e.stopPropagation();
          elements.fileDropArea.parentElement.classList.remove('is-dragover');
        });
      });

      elements.fileDropArea.addEventListener('drop', (e) => {
        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
          processImageFile(files[0]);
        }
      });
    }

    // URL 직접 입력 미리보기 버튼
    if (elements.btnApplyUrl && elements.imageUrlInput) {
      elements.btnApplyUrl.addEventListener('click', () => {
        applyImageUrl(elements.imageUrlInput.value.trim());
      });

      elements.imageUrlInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          applyImageUrl(elements.imageUrlInput.value.trim());
        }
      });
    }

    // 이미지 삭제 버튼
    if (elements.btnRemoveImage) {
      elements.btnRemoveImage.addEventListener('click', clearImagePreview);
    }

    // 설명 글자수 카운터
    if (elements.descInput && elements.descCounter) {
      elements.descInput.addEventListener('input', () => {
        const len = elements.descInput.value.length;
        elements.descCounter.textContent = `${len} / 1000`;
      });
    }

    // 인풋 에러 실시간 클리어
    [elements.titleInput, elements.categorySelect, elements.priceInput, elements.locationInput, elements.descInput].forEach(field => {
      if (field) {
        field.addEventListener('input', () => clearFieldError(field));
        field.addEventListener('change', () => clearFieldError(field));
      }
    });

    // 폼 제출 이벤트
    if (elements.form) {
      elements.form.addEventListener('submit', handleFormSubmit);
    }
  }

  // 모달 제어 함수
  function openWriteModal() {
    if (!elements.backdrop) cacheDOMElements();
    if (!elements.backdrop) return;

    elements.backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    // 첫 필드 포커스
    setTimeout(() => {
      if (elements.titleInput) elements.titleInput.focus();
    }, 150);
  }

  function closeWriteModal() {
    if (!elements.backdrop) return;
    elements.backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function isModalOpen() {
    return elements.backdrop && elements.backdrop.classList.contains('is-open');
  }

  // 이미지 모드 전환
  function setImageMode(mode) {
    activeImageMode = mode;
    if (mode === 'file') {
      elements.modeTabFile.classList.add('active');
      elements.modeTabUrl.classList.remove('active');
      elements.fileInputSection.style.display = 'block';
      elements.urlInputSection.style.display = 'none';
    } else {
      elements.modeTabFile.classList.remove('active');
      elements.modeTabUrl.classList.add('active');
      elements.fileInputSection.style.display = 'none';
      elements.urlInputSection.style.display = 'flex';
      elements.imageUrlInput.focus();
    }
  }

  // 파일 선택 처리 (FileReader)
  function handleFileSelect(e) {
    const files = e.target.files;
    if (files && files.length > 0) {
      processImageFile(files[0]);
    }
  }

  function processImageFile(file) {
    if (!file.type.startsWith('image/')) {
      showToast('이미지 파일(PNG, JPG, WebP 등)만 등록할 수 있습니다.', 'error');
      return;
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB 초과
      showToast('이미지 용량은 10MB 이하만 가능합니다.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = function (event) {
      setImagePreview(event.target.result);
      showToast('상품 이미지가 업로드되었습니다.', 'success');
    };
    reader.onerror = function () {
      showToast('이미지를 읽는 중 오류가 발생했습니다.', 'error');
    };
    reader.readAsDataURL(file);
  }

  // URL 이미지 적용
  function applyImageUrl(url) {
    if (!url) {
      showToast('이미지 URL을 입력해주세요.', 'error');
      return;
    }

    // 간단한 URL 패턴 체크
    if (!/^https?:\/\//i.test(url)) {
      showToast('올바른 URL(http:// 또는 https://)을 입력해주세요.', 'error');
      return;
    }

    // 이미지 로드 테스트
    const tempImg = new Image();
    tempImg.onload = function () {
      setImagePreview(url);
      showToast('이미지 URL이 적용되었습니다.', 'success');
    };
    tempImg.onerror = function () {
      // CORS나 차단 등으로 실패할 수 있으므로 사용자 확인 후 설정
      setImagePreview(url);
      showToast('이미지를 적용했습니다. (미리보기 실패 시 URL 확인 필요)', 'success');
    };
    tempImg.src = url;
  }

  // 이미지 미리보기 설정
  function setImagePreview(src) {
    currentImageUrl = src;
    elements.previewImg.src = src;
    elements.previewContainer.classList.add('has-image');
  }

  // 이미지 미리보기 초기화
  function clearImagePreview() {
    currentImageUrl = '';
    elements.previewImg.src = '';
    elements.previewContainer.classList.remove('has-image');
    if (elements.imageFileInput) elements.imageFileInput.value = '';
    if (elements.imageUrlInput) elements.imageUrlInput.value = '';
  }

  // 유효성 검사 에러 표시
  function setFieldError(field, errorText) {
    field.classList.add('is-invalid');
    const parent = field.closest('.form-group');
    if (parent) {
      let errEl = parent.querySelector('.field-error-msg');
      if (errEl) {
        errEl.textContent = errorText;
        errEl.classList.add('is-visible');
      }
    }
  }

  function clearFieldError(field) {
    field.classList.remove('is-invalid');
    const parent = field.closest('.form-group');
    if (parent) {
      const errEl = parent.querySelector('.field-error-msg');
      if (errEl) {
        errEl.classList.remove('is-visible');
      }
    }
  }

  function clearAllErrors() {
    document.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
    document.querySelectorAll('.field-error-msg.is-visible').forEach(el => el.classList.remove('is-visible'));
  }

  // 폼 제출 처리
  function handleFormSubmit(e) {
    e.preventDefault();
    clearAllErrors();

    const title = elements.titleInput.value.trim();
    const category = elements.categorySelect.value;
    const priceRaw = elements.priceInput.value.trim();
    const location = elements.locationInput.value.trim();
    const desc = elements.descInput.value.trim();

    // 선택된 판매 상태 가져오기
    let status = '판매 중';
    const checkedStatus = document.querySelector('input[name="productStatus"]:checked');
    if (checkedStatus) {
      status = checkedStatus.value;
    }

    let isValid = true;
    let firstInvalidField = null;

    // 1. 상품명 검사
    if (!title) {
      setFieldError(elements.titleInput, '상품명을 입력해주세요.');
      isValid = false;
      if (!firstInvalidField) firstInvalidField = elements.titleInput;
    } else if (title.length < 2) {
      setFieldError(elements.titleInput, '상품명은 최소 2글자 이상 입력해주세요.');
      isValid = false;
      if (!firstInvalidField) firstInvalidField = elements.titleInput;
    }

    // 2. 카테고리 검사
    if (!category) {
      setFieldError(elements.categorySelect, '카테고리를 선택해주세요.');
      isValid = false;
      if (!firstInvalidField) firstInvalidField = elements.categorySelect;
    }

    // 3. 가격 검사
    if (priceRaw === '') {
      setFieldError(elements.priceInput, '가격을 입력해주세요 (무료 나눔은 0원).');
      isValid = false;
      if (!firstInvalidField) firstInvalidField = elements.priceInput;
    } else {
      const priceNum = Number(priceRaw);
      if (isNaN(priceNum) || priceNum < 0) {
        setFieldError(elements.priceInput, '올바른 가격 숫자를 입력해주세요.');
        isValid = false;
        if (!firstInvalidField) firstInvalidField = elements.priceInput;
      }
    }

    // 4. 거래 동네 검사
    if (!location) {
      setFieldError(elements.locationInput, '거래 희망 동네를 입력해주세요.');
      isValid = false;
      if (!firstInvalidField) firstInvalidField = elements.locationInput;
    }

    // 5. 상품 설명 검사
    if (!desc) {
      setFieldError(elements.descInput, '상품에 대한 설명을 작성해주세요.');
      isValid = false;
      if (!firstInvalidField) firstInvalidField = elements.descInput;
    } else if (desc.length < 5) {
      setFieldError(elements.descInput, '신뢰할 수 있는 거래를 위해 설명을 5자 이상 작성해주세요.');
      isValid = false;
      if (!firstInvalidField) firstInvalidField = elements.descInput;
    }

    if (!isValid) {
      if (firstInvalidField) firstInvalidField.focus();
      showToast('필수 입력 항목을 다시 확인해주세요.', 'error');
      return;
    }

    // 상품 객체 생성 (명세서 스키마 준수)
    const newProductData = {
      id: Date.now(),
      title: title,
      category: category,
      price: Number(priceRaw),
      location: location,
      timeAgo: "방금 전",
      status: status, // "판매 중" | "예약 중" | "거래 완료"
      imageUrl: currentImageUrl || DEFAULT_PLACEHOLDER_IMAGE,
      description: desc,
      seller: {
        nickname: "감자친구",
        profileImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
        location: location
      }
    };

    // 콜백 호출
    if (typeof window.onProductSubmit === 'function') {
      window.onProductSubmit(newProductData);
    }
    if (typeof window.onProductCreate === 'function') {
      window.onProductCreate(newProductData);
    }

    // 커스텀 이벤트 발송 (다른 파트 모듈과 느슨한 결합 지원)
    document.dispatchEvent(new CustomEvent('gamza:productSubmit', { detail: newProductData }));
    document.dispatchEvent(new CustomEvent('gamza:productCreated', { detail: newProductData }));

    // 성공 알림 및 모달 닫기
    showToast('🥔 상품이 성공적으로 등록되었습니다!', 'success');
    resetWriteForm();
    closeWriteModal();
  }

  // 폼 초기화 함수
  function resetWriteForm() {
    if (elements.form) elements.form.reset();
    clearImagePreview();
    clearAllErrors();
    setImageMode('file');
    if (elements.descCounter) elements.descCounter.textContent = '0 / 1000';

    // 기본 상태 라디오 체크 (판매 중)
    const defaultRadio = document.querySelector('input[name="productStatus"][value="판매 중"]');
    if (defaultRadio) defaultRadio.checked = true;

    // 기본 동네 기본값 유지 (선택사항)
    if (elements.locationInput) elements.locationInput.value = '강남구 역삼동';
  }

  // 토스트 메시지 함수
  let toastTimer = null;
  function showToast(message, type = 'info') {
    if (!elements.toast) return;

    elements.toast.textContent = message;
    elements.toast.className = 'gamza-toast show';

    if (type === 'error') {
      elements.toast.classList.add('error');
    } else if (type === 'success') {
      elements.toast.classList.add('success');
    }

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      elements.toast.classList.remove('show');
    }, 2800);
  }

  // DOM 로드 시 자동 초기화
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // 외부 공개 API
  window.openWriteModal = openWriteModal;
  window.closeWriteModal = closeWriteModal;
  window.resetWriteForm = resetWriteForm;
  window.showToast = showToast;

  // 기본 콜백 플레이스홀더 (사용자가 덮어씌울 수 있음)
  if (!window.onProductSubmit) {
    window.onProductSubmit = function (product) {
      console.log('[Gamza] 새 상품 등록 완료 (onProductSubmit):', product);
    };
  }

})();
