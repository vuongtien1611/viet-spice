(function () {
  'use strict';

  var SESSION_KEY = 'vsp_popup_seen';
  var AUTO_DELAY_MS = 3000;

  var PRODUCTS = [
    {
      value: 'ginger',
      slug: 'gung-tuoi',
      labels: {
        vi: 'Gừng tươi',
        en: 'Fresh Ginger',
        zh: '鲜生姜',
        ko: '생강',
        ja: '生姜',
      },
    },
    {
      value: 'garlic',
      slug: 'toi',
      labels: {
        vi: 'Tỏi',
        en: 'Garlic',
        zh: '大蒜',
        ko: '마늘',
        ja: 'ニンニク',
      },
    },
    {
      value: 'cinnamon',
      slug: 'que',
      labels: {
        vi: 'Quế',
        en: 'Cinnamon / Cassia',
        zh: '肉桂',
        ko: '계피',
        ja: 'シナモン',
      },
    },
    {
      value: 'star_anise',
      slug: 'hoa-hoi',
      labels: {
        vi: 'Hoa hồi',
        en: 'Star Anise',
        zh: '八角',
        ko: '팔각',
        ja: '八角（スターアニス）',
      },
    },
    {
      value: 'chili',
      slug: 'ot',
      labels: {
        vi: 'Ớt',
        en: 'Chili Pepper',
        zh: '辣椒',
        ko: '고추',
        ja: '唐辛子',
      },
    },
    {
      value: 'turmeric',
      slug: 'nghe',
      labels: {
        vi: 'Nghệ',
        en: 'Turmeric',
        zh: '姜黄',
        ko: '강황',
        ja: 'ウコン（ターメリック）',
      },
    },
    {
      value: 'other',
      slug: '',
      labels: {
        vi: 'Sản phẩm khác',
        en: 'Other Products',
        zh: '其他产品',
        ko: '기타 제품',
        ja: 'その他の製品',
      },
    },
  ];

  var COUNTRIES = [
    { value: 'VN', labels: { vi: 'Việt Nam', en: 'Vietnam', zh: '越南', ko: '베트남', ja: 'ベトナム' } },
    { value: 'US', labels: { vi: 'Hoa Kỳ (USA)', en: 'United States', zh: '美国', ko: '미국', ja: 'アメリカ' } },
    { value: 'KR', labels: { vi: 'Hàn Quốc', en: 'South Korea', zh: '韩国', ko: '대한민국', ja: '韓国' } },
    { value: 'JP', labels: { vi: 'Nhật Bản', en: 'Japan', zh: '日本', ko: '일본', ja: '日本' } },
    { value: 'CN', labels: { vi: 'Trung Quốc', en: 'China', zh: '中国', ko: '중국', ja: '中国' } },
    { value: 'ID', labels: { vi: 'Indonesia', en: 'Indonesia', zh: '印度尼西亚', ko: '인도네시아', ja: 'インドネシア' } },
    { value: 'SA', labels: { vi: 'Ả Rập Xê Út', en: 'Saudi Arabia', zh: '沙特阿拉伯', ko: '사우디아라비아', ja: 'サウジアラビア' } },
    { value: 'EU', labels: { vi: 'Liên minh Châu Âu (EU)', en: 'European Union (EU)', zh: '欧盟 (EU)', ko: '유럽연합 (EU)', ja: '欧州連合 (EU)' } },
    { value: 'IN', labels: { vi: 'Ấn Độ', en: 'India', zh: '印度', ko: '인도', ja: 'インド' } },
    { value: 'SG', labels: { vi: 'Singapore', en: 'Singapore', zh: '新加坡', ko: '싱가포르', ja: 'シンガポール' } },
    { value: 'AU', labels: { vi: 'Úc (Australia)', en: 'Australia', zh: '澳大利亚', ko: '호주', ja: 'オーストラリア' } },
    { value: 'GB', labels: { vi: 'Vương quốc Anh (UK)', en: 'United Kingdom', zh: '英国', ko: '영국', ja: 'イギリス' } },
    { value: 'DE', labels: { vi: 'Đức', en: 'Germany', zh: '德国', ko: '독일', ja: 'ドイツ' } },
    { value: 'AE', labels: { vi: 'UAE', en: 'United Arab Emirates', zh: '阿联酋', ko: '아랍에미리트', ja: 'アラブ首長国連邦' } },
    { value: 'OTHER', labels: { vi: 'Quốc gia khác', en: 'Other Country', zh: '其他国家', ko: '기타 국가', ja: 'その他の国' } },
  ];

  var I18N = {
    vi: {
      closeLabel: 'Đóng hộp thoại',
      bannerLine1: 'Tinh hoa gia vị Việt Nam –',
      bannerLine2: 'Kết nối thị trường toàn cầu',
      benefit1: 'Tư vấn sản phẩm phù hợp',
      benefit2: 'Nhận báo giá cạnh tranh',
      benefit3: 'Cung cấp Catalogue sản phẩm',
      benefit4: 'Cơ hội hợp tác xuất khẩu lâu dài',
      formTitleLine1: 'NHẬN BÁO GIÁ &',
      formTitleLine2: 'CATALOGUE SẢN PHẨM',
      formDesc: 'Để lại thông tin để đội ngũ VIETSPICES hỗ trợ tư vấn sản phẩm, gửi catalogue và báo giá phù hợp với nhu cầu của bạn.',
      labelName: 'Họ và tên *',
      phName: 'Họ và tên',
      labelCompany: 'Tên công ty',
      phCompany: 'Tên công ty',
      labelEmail: 'Email *',
      phEmail: 'Email',
      labelPhone: 'Số điện thoại / WhatsApp',
      phPhone: 'Số điện thoại / WhatsApp',
      labelCountry: 'Quốc gia',
      optCountryDefault: 'Quốc gia',
      labelProduct: 'Sản phẩm quan tâm',
      optProductDefault: 'Sản phẩm quan tâm',
      labelMessage: 'Nhu cầu / Số lượng dự kiến',
      phMessage: 'Nhu cầu / Số lượng dự kiến hoặc nội dung yêu cầu',
      submitBtn: 'GỬI YÊU CẦU BÁO GIÁ & NHẬN CATALOGUE',
      submittingBtn: 'ĐANG GỬI YÊU CẦU...',
      privacyNote: 'Thông tin của bạn chỉ được sử dụng để tư vấn và hỗ trợ theo yêu cầu.',
      errNameRequired: 'Vui lòng nhập họ và tên của bạn.',
      errEmailRequired: 'Vui lòng nhập địa chỉ email.',
      errEmailInvalid: 'Địa chỉ email không đúng định dạng.',
      noBackendMsg:
        'Hệ thống chưa kết nối API tiếp nhận biểu mẫu trực tuyến. Vui lòng liên hệ trực tiếp qua Hotline <a href="tel:0917176828">0917 176 828</a>, Email <a href="mailto:dqt@gammagroup.vn">dqt@gammagroup.vn</a> hoặc <a href="https://wa.me/84971337387" target="_blank" rel="noopener noreferrer">WhatsApp +84 971 337 387</a>.',
      submitErrorMsg:
        'Không thể gửi yêu cầu tới máy chủ lúc này. Vui lòng thử lại hoặc liên hệ Hotline <a href="tel:0917176828">0917 176 828</a>.',
      submitSuccessMsg:
        'Đã gửi yêu cầu thành công! Đội ngũ VIETSPICES sẽ liên hệ và gửi Catalogue trong thời gian sớm nhất.',
    },
    en: {
      closeLabel: 'Close dialog',
      bannerLine1: 'Essence of Vietnamese Spices –',
      bannerLine2: 'Connecting Global Markets',
      benefit1: 'Tailored product consultation',
      benefit2: 'Competitive export quotation',
      benefit3: 'Product Catalogue included',
      benefit4: 'Long-term export partnership',
      formTitleLine1: 'REQUEST QUOTE &',
      formTitleLine2: 'PRODUCT CATALOGUE',
      formDesc: 'Leave your details so the VIETSPICES team can advise on products, send our catalogue, and prepare a tailored quotation.',
      labelName: 'Full Name *',
      phName: 'Full Name',
      labelCompany: 'Company Name',
      phCompany: 'Company Name',
      labelEmail: 'Email *',
      phEmail: 'Email',
      labelPhone: 'Phone / WhatsApp',
      phPhone: 'Phone / WhatsApp',
      labelCountry: 'Country',
      optCountryDefault: 'Country',
      labelProduct: 'Product of Interest',
      optProductDefault: 'Product of Interest',
      labelMessage: 'Requirements / Estimated Quantity',
      phMessage: 'Requirements / Estimated quantity or inquiry details',
      submitBtn: 'SEND QUOTE REQUEST & GET CATALOGUE',
      submittingBtn: 'SENDING REQUEST...',
      privacyNote: 'Your information is strictly used for consultation and support upon request.',
      errNameRequired: 'Please enter your full name.',
      errEmailRequired: 'Please enter your email address.',
      errEmailInvalid: 'Please enter a valid email address.',
      noBackendMsg:
        'Online form submission API is not connected yet. Please contact us directly via Hotline <a href="tel:0917176828">0917 176 828</a>, Email <a href="mailto:dqt@gammagroup.vn">dqt@gammagroup.vn</a> or <a href="https://wa.me/84971337387" target="_blank" rel="noopener noreferrer">WhatsApp +84 971 337 387</a>.',
      submitErrorMsg:
        'Unable to submit your request right now. Please try again or call <a href="tel:0917176828">0917 176 828</a>.',
      submitSuccessMsg:
        'Your request has been received! The VIETSPICES team will contact you with the catalogue shortly.',
    },
    zh: {
      closeLabel: '关闭弹窗',
      bannerLine1: '越南香料精华 –',
      bannerLine2: '连接全球市场',
      benefit1: '专业产品选型咨询',
      benefit2: '获取极具竞争力的报价',
      benefit3: '提供完整产品目录',
      benefit4: '长期稳定的出口合作机会',
      formTitleLine1: '获取报价与',
      formTitleLine2: '产品目录',
      formDesc: '请留下您的联系信息，VIETSPICES 团队将为您提供产品咨询、目录发送及定制报价。',
      labelName: '姓名 *',
      phName: '姓名',
      labelCompany: '公司名称',
      phCompany: '公司名称',
      labelEmail: '电子邮箱 *',
      phEmail: '电子邮箱',
      labelPhone: '电话 / WhatsApp',
      phPhone: '电话 / WhatsApp',
      labelCountry: '国家/地区',
      optCountryDefault: '国家/地区',
      labelProduct: '意向产品',
      optProductDefault: '意向产品',
      labelMessage: '采购需求 / 预计数量',
      phMessage: '采购需求 / 预计数量或具体咨询内容',
      submitBtn: '提交报价申请并获取产品目录',
      submittingBtn: '正在提交...',
      privacyNote: '您的信息仅用于为您解答咨询并提供相关支持服务。',
      errNameRequired: '请输入您的姓名。',
      errEmailRequired: '请输入您的电子邮箱。',
      errEmailInvalid: '电子邮箱格式不正确。',
      noBackendMsg:
        '当前静态站点尚未连接在线表单接收接口。请直接通过热线 <a href="tel:0917176828">0917 176 828</a>、邮箱 <a href="mailto:dqt@gammagroup.vn">dqt@gammagroup.vn</a> 或 <a href="https://wa.me/84971337387" target="_blank" rel="noopener noreferrer">WhatsApp +84 971 337 387</a> 联系我们。',
      submitErrorMsg:
        '暂时无法提交请求，请稍后重试或致电 <a href="tel:0917176828">0917 176 828</a>。',
      submitSuccessMsg:
        '提交成功！VIETSPICES 团队将尽快与您联系并发送产品目录。',
    },
    ko: {
      closeLabel: '창 닫기',
      bannerLine1: '베트남 향신료의 정수 –',
      bannerLine2: '글로벌 시장을 잇다',
      benefit1: '맞춤형 제품 상담',
      benefit2: '경쟁력 있는 수출 견적 제공',
      benefit3: '제품 카탈로그 제공',
      benefit4: '장기 수출 파트너십 기회',
      formTitleLine1: '견적 문의 및',
      formTitleLine2: '제품 카탈로그 신청',
      formDesc: '정보를 남겨주시면 VIETSPICES 팀이 제품 상담, 카탈로그 발송 및 맞춤 견적을 지원해 드립니다.',
      labelName: '성함 *',
      phName: '성함',
      labelCompany: '회사명',
      phCompany: '회사명',
      labelEmail: '이메일 *',
      phEmail: '이메일',
      labelPhone: '전화번호 / WhatsApp',
      phPhone: '전화번호 / WhatsApp',
      labelCountry: '국가',
      optCountryDefault: '국가',
      labelProduct: '관심 제품',
      optProductDefault: '관심 제품',
      labelMessage: '요청 사항 / 예상 수량',
      phMessage: '요청 사항 / 예상 주문 수량 또는 문의 내용',
      submitBtn: '견적 및 카탈로그 요청하기',
      submittingBtn: '전송 중...',
      privacyNote: '고객님의 정보는 요청하신 상담 및 지원 목적에만 사용됩니다.',
      errNameRequired: '성함을 입력해 주세요.',
      errEmailRequired: '이메일 주소를 입력해 주세요.',
      errEmailInvalid: '올바른 이메일 형식을 입력해 주세요.',
      noBackendMsg:
        '온라인 폼 수신 API가 아직 연결되지 않았습니다. 직통 전화 <a href="tel:0917176828">0917 176 828</a>, 이메일 <a href="mailto:dqt@gammagroup.vn">dqt@gammagroup.vn</a> 또는 <a href="https://wa.me/84971337387" target="_blank" rel="noopener noreferrer">WhatsApp +84 971 337 387</a>로 문의해 주세요.',
      submitErrorMsg:
        '현재 요청을 전송할 수 없습니다. 다시 시도하시거나 <a href="tel:0917176828">0917 176 828</a>로 연락해 주세요.',
      submitSuccessMsg:
        '요청이 성공적으로 접수되었습니다! VIETSPICES 팀이 곧 연락드리겠습니다.',
    },
    ja: {
      closeLabel: '閉じる',
      bannerLine1: 'ベトナム香辛料の真髄 –',
      bannerLine2: '世界の市場をつなぐ',
      benefit1: '最適な製品のご提案・相談',
      benefit2: '競争力のある輸出お見積り',
      benefit3: '製品カタログのご提供',
      benefit4: '長期的な輸出パートナーシップ',
      formTitleLine1: 'お見積り・',
      formTitleLine2: '製品カタログ請求',
      formDesc: 'お客様情報をご入力ください。VIETSPICESチームが製品のご案内、カタログ送付、お見積りをご対応いたします。',
      labelName: 'お名前 *',
      phName: 'お名前',
      labelCompany: '貴社名',
      phCompany: '貴社名',
      labelEmail: 'メールアドレス *',
      phEmail: 'メールアドレス',
      labelPhone: '電話番号 / WhatsApp',
      phPhone: '電話番号 / WhatsApp',
      labelCountry: '国・地域',
      optCountryDefault: '国・地域',
      labelProduct: 'ご関心のある製品',
      optProductDefault: 'ご関心のある製品',
      labelMessage: 'ご要望 / 予定数量',
      phMessage: 'ご要望・予定数量・お問い合わせ内容をご記入ください',
      submitBtn: 'お見積り・カタログを請求する',
      submittingBtn: '送信中...',
      privacyNote: 'ご入力いただいた情報は、お問い合わせ対応およびサポートのみに使用いたします。',
      errNameRequired: 'お名前をご入力ください。',
      errEmailRequired: 'メールアドレスをご入力ください。',
      errEmailInvalid: '正しいメールアドレス形式で入力してください。',
      noBackendMsg:
        '現在、オンラインフォームの受信APIが未接続です。お電話 <a href="tel:0917176828">0917 176 828</a>、メール <a href="mailto:dqt@gammagroup.vn">dqt@gammagroup.vn</a> または <a href="https://wa.me/84971337387" target="_blank" rel="noopener noreferrer">WhatsApp +84 971 337 387</a> まで直接お問い合わせください。',
      submitErrorMsg:
        '送信に失敗しました。時間をおいて再度お試しいただくか、<a href="tel:0917176828">0917 176 828</a> までご連絡ください。',
      submitSuccessMsg:
        'お問い合わせを受け付けました。担当者よりカタログとあわせてご連絡いたします。',
    },
  };

  // Fallback markup identical to popup.html so file:// also works cleanly without CORS errors
  var FALLBACK_MARKUP =
    '<div class="vsp-popup-overlay" id="vsp-popup-overlay" aria-hidden="true">' +
    '  <div class="vsp-popup-dialog" id="vsp-popup-dialog" role="dialog" aria-modal="true" aria-labelledby="vsp-popup-form-title">' +
    '    <button type="button" class="vsp-popup-close" id="vsp-popup-close" aria-label="Đóng hộp thoại">' +
    '      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>' +
    '    </button>' +
    '    <aside class="vsp-popup-left" aria-label="VIETSPICES Brand Banner">' +
    '      <div class="vsp-popup-left-inner">' +
    '        <div class="vsp-popup-brand">' +
    '          <img class="vsp-popup-brand-logo" src="./images/logoVietSpices.png" alt="Logo VIETSPICES" width="46" height="46">' +
    '          <span class="vsp-popup-brand-name">VIETSPICES</span>' +
    '        </div>' +
    '        <h2 class="vsp-popup-banner-title">' +
    '          <span class="vsp-popup-banner-line1" data-vsp-i18n="bannerLine1">Tinh hoa gia vị Việt Nam –</span>' +
    '          <span class="vsp-popup-banner-line2" data-vsp-i18n="bannerLine2">Kết nối thị trường toàn cầu</span>' +
    '        </h2>' +
    '        <div class="vsp-popup-banner-divider" aria-hidden="true"></div>' +
    '        <ul class="vsp-popup-benefits">' +
    '          <li class="vsp-popup-benefit-item"><svg class="vsp-popup-benefit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m8.5 12.5 2.5 2.5 4.5-5"></path></svg><span data-vsp-i18n="benefit1">Tư vấn sản phẩm phù hợp</span></li>' +
    '          <li class="vsp-popup-benefit-item"><svg class="vsp-popup-benefit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m8.5 12.5 2.5 2.5 4.5-5"></path></svg><span data-vsp-i18n="benefit2">Nhận báo giá cạnh tranh</span></li>' +
    '          <li class="vsp-popup-benefit-item"><svg class="vsp-popup-benefit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m8.5 12.5 2.5 2.5 4.5-5"></path></svg><span data-vsp-i18n="benefit3">Cung cấp Catalogue sản phẩm</span></li>' +
    '          <li class="vsp-popup-benefit-item"><svg class="vsp-popup-benefit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m8.5 12.5 2.5 2.5 4.5-5"></path></svg><span data-vsp-i18n="benefit4">Cơ hội hợp tác xuất khẩu lâu dài</span></li>' +
    '        </ul>' +
    '      </div>' +
    '    </aside>' +
    '    <div class="vsp-popup-right">' +
    '      <h2 class="vsp-popup-form-title" id="vsp-popup-form-title"><span data-vsp-i18n="formTitleLine1">NHẬN BÁO GIÁ &amp;</span><br><span data-vsp-i18n="formTitleLine2">CATALOGUE SẢN PHẨM</span></h2>' +
    '      <div class="vsp-popup-form-divider" aria-hidden="true"></div>' +
    '      <p class="vsp-popup-form-desc" data-vsp-i18n="formDesc">Để lại thông tin để đội ngũ VIETSPICES hỗ trợ tư vấn sản phẩm, gửi catalogue và báo giá phù hợp với nhu cầu của bạn.</p>' +
    '      <form class="vsp-popup-form" id="vsp-popup-form" novalidate>' +
    '        <div class="vsp-popup-form-grid">' +
    '          <div class="vsp-popup-field" data-vsp-field="full_name">' +
    '            <label class="vsp-popup-sr-only" for="vsp-popup-full-name" data-vsp-i18n="labelName">Họ và tên *</label>' +
    '            <div class="vsp-popup-input-wrap">' +
    '              <svg class="vsp-popup-field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>' +
    '              <input id="vsp-popup-full-name" name="full_name" type="text" class="vsp-popup-control" placeholder=" " required autocomplete="name">' +
    '              <span class="vsp-popup-placeholder" aria-hidden="true"><span data-vsp-i18n="phName">Họ và tên</span> <span class="vsp-popup-req">*</span></span>' +
    '            </div>' +
    '            <p class="vsp-popup-error" id="vsp-popup-err-full_name" role="alert"></p>' +
    '          </div>' +
    '          <div class="vsp-popup-field" data-vsp-field="company">' +
    '            <label class="vsp-popup-sr-only" for="vsp-popup-company" data-vsp-i18n="labelCompany">Tên công ty</label>' +
    '            <div class="vsp-popup-input-wrap">' +
    '              <svg class="vsp-popup-field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path><path d="M10 6h4"></path><path d="M10 10h4"></path><path d="M10 14h4"></path><path d="M10 18h4"></path></svg>' +
    '              <input id="vsp-popup-company" name="company" type="text" class="vsp-popup-control" placeholder=" " autocomplete="organization">' +
    '              <span class="vsp-popup-placeholder" aria-hidden="true" data-vsp-i18n="phCompany">Tên công ty</span>' +
    '            </div>' +
    '            <p class="vsp-popup-error" id="vsp-popup-err-company" role="alert"></p>' +
    '          </div>' +
    '          <div class="vsp-popup-field" data-vsp-field="email">' +
    '            <label class="vsp-popup-sr-only" for="vsp-popup-email" data-vsp-i18n="labelEmail">Email *</label>' +
    '            <div class="vsp-popup-input-wrap">' +
    '              <svg class="vsp-popup-field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>' +
    '              <input id="vsp-popup-email" name="email" type="email" class="vsp-popup-control" placeholder=" " required autocomplete="email">' +
    '              <span class="vsp-popup-placeholder" aria-hidden="true"><span data-vsp-i18n="phEmail">Email</span> <span class="vsp-popup-req">*</span></span>' +
    '            </div>' +
    '            <p class="vsp-popup-error" id="vsp-popup-err-email" role="alert"></p>' +
    '          </div>' +
    '          <div class="vsp-popup-field" data-vsp-field="phone">' +
    '            <label class="vsp-popup-sr-only" for="vsp-popup-phone" data-vsp-i18n="labelPhone">Số điện thoại / WhatsApp</label>' +
    '            <div class="vsp-popup-input-wrap">' +
    '              <svg class="vsp-popup-field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>' +
    '              <input id="vsp-popup-phone" name="phone" type="tel" class="vsp-popup-control" placeholder=" " autocomplete="tel">' +
    '              <span class="vsp-popup-placeholder" aria-hidden="true" data-vsp-i18n="phPhone">Số điện thoại / WhatsApp</span>' +
    '            </div>' +
    '            <p class="vsp-popup-error" id="vsp-popup-err-phone" role="alert"></p>' +
    '          </div>' +
    '          <div class="vsp-popup-field vsp-popup-field-full" data-vsp-field="country">' +
    '            <label class="vsp-popup-sr-only" for="vsp-popup-country" data-vsp-i18n="labelCountry">Quốc gia</label>' +
    '            <div class="vsp-popup-input-wrap">' +
    '              <svg class="vsp-popup-field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>' +
    '              <select id="vsp-popup-country" name="country" class="vsp-popup-control vsp-popup-select vsp-popup-is-empty"><option value="" data-vsp-i18n="optCountryDefault">Quốc gia</option></select>' +
    '              <svg class="vsp-popup-select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>' +
    '            </div>' +
    '            <p class="vsp-popup-error" id="vsp-popup-err-country" role="alert"></p>' +
    '          </div>' +
    '          <div class="vsp-popup-field vsp-popup-field-full" data-vsp-field="product_interest">' +
    '            <label class="vsp-popup-sr-only" for="vsp-popup-product" data-vsp-i18n="labelProduct">Sản phẩm quan tâm</label>' +
    '            <div class="vsp-popup-input-wrap">' +
    '              <svg class="vsp-popup-field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7.5 4.27 9 5.15"></path><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path><path d="m3.3 7 8.7 5 8.7-5"></path><path d="M12 22V12"></path></svg>' +
    '              <select id="vsp-popup-product" name="product_interest" class="vsp-popup-control vsp-popup-select vsp-popup-is-empty"><option value="" data-vsp-i18n="optProductDefault">Sản phẩm quan tâm</option></select>' +
    '              <svg class="vsp-popup-select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>' +
    '            </div>' +
    '            <p class="vsp-popup-error" id="vsp-popup-err-product_interest" role="alert"></p>' +
    '          </div>' +
    '          <div class="vsp-popup-field vsp-popup-field-full" data-vsp-field="message">' +
    '            <label class="vsp-popup-sr-only" for="vsp-popup-message" data-vsp-i18n="labelMessage">Nhu cầu / Số lượng dự kiến</label>' +
    '            <div class="vsp-popup-input-wrap vsp-popup-textarea-wrap">' +
    '              <svg class="vsp-popup-field-icon vsp-popup-textarea-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path><path d="M8 10h.01"></path><path d="M12 10h.01"></path><path d="M16 10h.01"></path></svg>' +
    '              <textarea id="vsp-popup-message" name="message" class="vsp-popup-control vsp-popup-textarea" rows="3" placeholder=" "></textarea>' +
    '              <span class="vsp-popup-placeholder vsp-popup-placeholder-textarea" aria-hidden="true" data-vsp-i18n="phMessage">Nhu cầu / Số lượng dự kiến hoặc nội dung yêu cầu</span>' +
    '            </div>' +
    '            <p class="vsp-popup-error" id="vsp-popup-err-message" role="alert"></p>' +
    '          </div>' +
    '        </div>' +
    '        <div class="vsp-popup-status" id="vsp-popup-status" role="status" aria-live="polite"></div>' +
    '        <button type="submit" class="vsp-popup-submit" id="vsp-popup-submit">' +
    '          <svg class="vsp-popup-submit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path></svg>' +
    '          <span class="vsp-popup-spinner" aria-hidden="true"></span>' +
    '          <span class="vsp-popup-submit-text" data-vsp-i18n="submitBtn">GỬI YÊU CẦU BÁO GIÁ &amp; NHẬN CATALOGUE</span>' +
    '        </button>' +
    '        <p class="vsp-popup-privacy">' +
    '          <svg class="vsp-popup-privacy-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path><path d="m9 12 2 2 4-4"></path></svg>' +
    '          <span data-vsp-i18n="privacyNote">Thông tin của bạn chỉ được sử dụng để tư vấn và hỗ trợ theo yêu cầu.</span>' +
    '        </p>' +
    '      </form>' +
    '    </div>' +
    '  </div>' +
    '</div>';

  function getBasePrefix() {
    var scripts = document.querySelectorAll('script[src*="popup.js"]');
    if (scripts.length > 0) {
      var rawSrc = scripts[scripts.length - 1].getAttribute('src') || '';
      return rawSrc.replace(/popup\.js(?:\?.*)?$/, '');
    }
    return './';
  }

  function normalizeLang(code) {
    if (!code) return 'en';
    var lower = String(code).trim().toLowerCase().slice(0, 2);
    return I18N[lower] ? lower : 'en';
  }

  // Popup luôn theo ngôn ngữ của trang đang xem (URL quyết định), mặc định là tiếng Anh.
  function detectLanguage() {
    return normalizeLang(window.VSP_LANG || document.documentElement.lang);
  }

  function getFocusableElements(container) {
    var selector =
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    return Array.prototype.slice.call(container.querySelectorAll(selector)).filter(function (el) {
      return el.offsetParent !== null || el === document.activeElement;
    });
  }

  var state = {
    initialized: false,
    isOpen: false,
    isSubmitting: false,
    lang: 'en',
    previousFocus: null,
    prevHtmlOverflow: '',
    prevBodyOverflow: '',
    prevBodyPaddingRight: '',
    autoTimer: null,
  };

  var els = {};

  function populateSelectOptions(selectEl, items, defaultKey, lang) {
    if (!selectEl) return;
    var currentValue = selectEl.value;
    var dict = I18N[lang] || I18N.vi;

    selectEl.innerHTML = '';
    var defaultOpt = document.createElement('option');
    defaultOpt.value = '';
    defaultOpt.textContent = dict[defaultKey] || '';
    selectEl.appendChild(defaultOpt);

    items.forEach(function (item) {
      var opt = document.createElement('option');
      opt.value = item.value;
      opt.textContent = item.labels[lang] || item.labels.vi;
      selectEl.appendChild(opt);
    });

    selectEl.value = currentValue;
    updateSelectEmptyClass(selectEl);
  }

  function updateSelectEmptyClass(selectEl) {
    if (!selectEl) return;
    if (!selectEl.value) {
      selectEl.classList.add('vsp-popup-is-empty');
    } else {
      selectEl.classList.remove('vsp-popup-is-empty');
    }
  }

  function applyTranslations(lang) {
    state.lang = normalizeLang(lang);
    if (!els.overlay) return;

    var dict = I18N[state.lang] || I18N.vi;
    els.closeBtn.setAttribute('aria-label', dict.closeLabel);

    var nodes = els.overlay.querySelectorAll('[data-vsp-i18n]');
    nodes.forEach(function (node) {
      var key = node.getAttribute('data-vsp-i18n');
      if (dict[key] !== undefined) {
        node.textContent = dict[key];
      }
    });

    populateSelectOptions(els.countrySelect, COUNTRIES, 'optCountryDefault', state.lang);
    populateSelectOptions(els.productSelect, PRODUCTS, 'optProductDefault', state.lang);

    if (els.submitBtn && !state.isSubmitting) {
      els.submitText.textContent = dict.submitBtn;
    }

    // Re-translate visible field errors if any
    ['full_name', 'email'].forEach(function (fieldName) {
      var fieldWrap = els.overlay.querySelector('[data-vsp-field="' + fieldName + '"]');
      if (fieldWrap && fieldWrap.classList.contains('vsp-popup-has-error')) {
        validateField(fieldName);
      }
    });
  }

  function preselectProductFromPath() {
    if (!els.productSelect) return;
    var pathname = window.location.pathname || '';
    var matched = PRODUCTS.find(function (p) {
      return p.slug && pathname.indexOf(p.slug) !== -1;
    });
    if (matched) {
      els.productSelect.value = matched.value;
      updateSelectEmptyClass(els.productSelect);
    }
  }

  function setFieldError(fieldName, message) {
    var fieldWrap = els.overlay.querySelector('[data-vsp-field="' + fieldName + '"]');
    var errEl = document.getElementById('vsp-popup-err-' + fieldName);
    var control = fieldWrap ? fieldWrap.querySelector('.vsp-popup-control') : null;
    if (!fieldWrap || !errEl) return;

    if (message) {
      fieldWrap.classList.add('vsp-popup-has-error');
      errEl.textContent = message;
      if (control) control.setAttribute('aria-invalid', 'true');
    } else {
      fieldWrap.classList.remove('vsp-popup-has-error');
      errEl.textContent = '';
      if (control) control.setAttribute('aria-invalid', 'false');
    }
  }

  function validateField(fieldName) {
    var dict = I18N[state.lang] || I18N.vi;
    if (fieldName === 'full_name') {
      var nameVal = (els.nameInput.value || '').trim();
      if (!nameVal) {
        setFieldError('full_name', dict.errNameRequired);
        return false;
      }
      setFieldError('full_name', '');
      return true;
    }

    if (fieldName === 'email') {
      var emailVal = (els.emailInput.value || '').trim();
      if (!emailVal) {
        setFieldError('email', dict.errEmailRequired);
        return false;
      }
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailRegex.test(emailVal)) {
        setFieldError('email', dict.errEmailInvalid);
        return false;
      }
      setFieldError('email', '');
      return true;
    }

    return true;
  }

  function clearStatus() {
    if (!els.statusBox) return;
    els.statusBox.className = 'vsp-popup-status';
    els.statusBox.innerHTML = '';
  }

  function showStatus(type, htmlMessage) {
    if (!els.statusBox) return;
    els.statusBox.className = 'vsp-popup-status vsp-popup-status-' + type;
    els.statusBox.innerHTML = htmlMessage;
  }

  function setLoading(loading) {
    state.isSubmitting = loading;
    var dict = I18N[state.lang] || I18N.vi;
    els.submitBtn.disabled = loading;
    if (loading) {
      els.submitBtn.classList.add('vsp-popup-is-loading');
      els.submitText.textContent = dict.submittingBtn;
    } else {
      els.submitBtn.classList.remove('vsp-popup-is-loading');
      els.submitText.textContent = dict.submitBtn;
    }
  }

  function lockBodyScroll() {
    var scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    state.prevHtmlOverflow = document.documentElement.style.overflow;
    state.prevBodyOverflow = document.body.style.overflow;
    state.prevBodyPaddingRight = document.body.style.paddingRight;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      var computedPad = parseFloat(window.getComputedStyle(document.body).paddingRight) || 0;
      document.body.style.paddingRight = computedPad + scrollbarWidth + 'px';
    }
  }

  function unlockBodyScroll() {
    document.documentElement.style.overflow = state.prevHtmlOverflow;
    document.body.style.overflow = state.prevBodyOverflow;
    document.body.style.paddingRight = state.prevBodyPaddingRight;
  }

  function markSessionSeen() {
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch (_) { }
  }

  function hasSessionSeen() {
    try {
      return window.sessionStorage.getItem(SESSION_KEY) === '1';
    } catch (_) {
      return false;
    }
  }

  function openPopup(options) {
    if (!state.initialized || state.isOpen) return;
    var opts = options || {};

    // Sync language before displaying
    var detected = detectLanguage();
    if (detected !== state.lang) {
      applyTranslations(detected);
    }

    if (opts.product) {
      els.productSelect.value = opts.product;
      updateSelectEmptyClass(els.productSelect);
    }

    state.previousFocus = document.activeElement;
    state.isOpen = true;
    markSessionSeen();

    if (state.autoTimer) {
      clearTimeout(state.autoTimer);
      state.autoTimer = null;
    }

    lockBodyScroll();
    els.overlay.setAttribute('aria-hidden', 'false');
    els.overlay.classList.add('vsp-popup-is-open');

    window.setTimeout(function () {
      if (state.isOpen && els.nameInput) {
        els.nameInput.focus({ preventScroll: true });
      }
    }, 60);
  }

  function closePopup() {
    if (!state.initialized || !state.isOpen) return;
    state.isOpen = false;
    markSessionSeen();

    els.overlay.classList.remove('vsp-popup-is-open');
    els.overlay.setAttribute('aria-hidden', 'true');
    unlockBodyScroll();

    if (state.previousFocus && typeof state.previousFocus.focus === 'function') {
      state.previousFocus.focus({ preventScroll: true });
    }
    state.previousFocus = null;
  }

  function handleKeyDown(e) {
    if (!state.isOpen) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closePopup();
      return;
    }

    if (e.key === 'Tab') {
      var focusables = getFocusableElements(els.dialog);
      if (focusables.length === 0) return;

      var first = focusables[0];
      var last = focusables[focusables.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first || !els.dialog.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last || !els.dialog.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  }

  async function handleFormSubmit(e) {
    e.preventDefault();
    if (state.isSubmitting) return;

    clearStatus();

    var isNameValid = validateField('full_name');
    var isEmailValid = validateField('email');

    if (!isNameValid) {
      els.nameInput.focus();
      return;
    }
    if (!isEmailValid) {
      els.emailInput.focus();
      return;
    }

    var dict = I18N[state.lang] || I18N.vi;
    var endpoint =
      (window.VSP_POPUP_CONFIG && window.VSP_POPUP_CONFIG.endpoint) ||
      els.form.getAttribute('data-endpoint') ||
      '';

    var payload = {
      full_name: (els.nameInput.value || '').trim(),
      company: (els.companyInput.value || '').trim(),
      email: (els.emailInput.value || '').trim(),
      phone: (els.phoneInput.value || '').trim(),
      country: els.countrySelect.value || '',
      product_interest: els.productSelect.value || '',
      message: (els.messageInput.value || '').trim(),
      language: state.lang,
      source_page: window.location.pathname,
    };

    if (!endpoint) {
      // Never fake a successful submission when no backend API exists
      showStatus('warning', dict.noBackendMsg);
      return;
    }

    setLoading(true);
    try {
      var response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        showStatus('error', dict.submitErrorMsg);
        return;
      }

      var data = null;
      try {
        data = await response.json();
      } catch (_) { }

      if (data && data.success === false) {
        showStatus('error', data.error || dict.submitErrorMsg);
        return;
      }

      els.form.reset();
      updateSelectEmptyClass(els.countrySelect);
      updateSelectEmptyClass(els.productSelect);
      showStatus('success', dict.submitSuccessMsg);
    } catch (_) {
      showStatus('error', dict.submitErrorMsg);
    } finally {
      setLoading(false);
    }
  }

  function bindEvents() {
    els.closeBtn.addEventListener('click', closePopup);

    els.overlay.addEventListener('click', function (e) {
      if (e.target === els.overlay) {
        closePopup();
      }
    });

    document.addEventListener('keydown', handleKeyDown);

    // Trigger buttons across the site ("Liên hệ báo giá" in header, or any [data-vsp-open-popup])
    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-vsp-open-popup], .btn-quote');
      if (trigger) {
        e.preventDefault();
        var presetProduct = trigger.getAttribute('data-vsp-product') || '';
        openPopup({ product: presetProduct });
      }
    });

    els.nameInput.addEventListener('input', function () {
      if (els.overlay.querySelector('[data-vsp-field="full_name"]').classList.contains('vsp-popup-has-error')) {
        validateField('full_name');
      }
    });
    els.nameInput.addEventListener('blur', function () {
      if ((els.nameInput.value || '').trim() !== '') {
        validateField('full_name');
      }
    });

    els.emailInput.addEventListener('input', function () {
      if (els.overlay.querySelector('[data-vsp-field="email"]').classList.contains('vsp-popup-has-error')) {
        validateField('email');
      }
    });
    els.emailInput.addEventListener('blur', function () {
      if ((els.emailInput.value || '').trim() !== '') {
        validateField('email');
      }
    });

    els.countrySelect.addEventListener('change', function () {
      updateSelectEmptyClass(els.countrySelect);
    });

    els.productSelect.addEventListener('change', function () {
      updateSelectEmptyClass(els.productSelect);
    });

    els.form.addEventListener('submit', handleFormSubmit);

    // Ensure mobile virtual keyboard doesn't cover active input
    els.form.addEventListener('focusin', function (e) {
      if (window.innerWidth <= 767 && e.target && typeof e.target.scrollIntoView === 'function') {
        window.setTimeout(function () {
          e.target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 220);
      }
    });

    // Sync language dynamically when <html lang> or localStorage changes
    if (typeof MutationObserver !== 'undefined') {
      var langObserver = new MutationObserver(function () {
        var nextLang = detectLanguage();
        if (nextLang !== state.lang) {
          applyTranslations(nextLang);
        }
      });
      langObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['lang'],
      });
    }

    window.addEventListener('vsp:langchange', function (e) {
      var nextLang = e.detail && e.detail.lang ? e.detail.lang : detectLanguage();
      applyTranslations(nextLang);
    });
  }

  function mountPopupMarkup(markup) {
    if (document.getElementById('vsp-popup-overlay')) return;

    var wrapper = document.createElement('div');
    wrapper.innerHTML = markup;
    var overlay = wrapper.firstElementChild;
    if (!overlay) return;

    document.body.appendChild(overlay);

    var brandLogo = overlay.querySelector('.vsp-popup-brand-logo');
    if (brandLogo) {
      brandLogo.setAttribute('src', getBasePrefix() + 'images/logoVietSpices.png');
    }

    els.overlay = overlay;
    els.dialog = document.getElementById('vsp-popup-dialog');
    els.closeBtn = document.getElementById('vsp-popup-close');
    els.form = document.getElementById('vsp-popup-form');
    els.nameInput = document.getElementById('vsp-popup-full-name');
    els.companyInput = document.getElementById('vsp-popup-company');
    els.emailInput = document.getElementById('vsp-popup-email');
    els.phoneInput = document.getElementById('vsp-popup-phone');
    els.countrySelect = document.getElementById('vsp-popup-country');
    els.productSelect = document.getElementById('vsp-popup-product');
    els.messageInput = document.getElementById('vsp-popup-message');
    els.submitBtn = document.getElementById('vsp-popup-submit');
    els.submitText = els.submitBtn.querySelector('.vsp-popup-submit-text');
    els.statusBox = document.getElementById('vsp-popup-status');

    state.initialized = true;

    applyTranslations(detectLanguage());
    preselectProductFromPath();
    bindEvents();

    if (!hasSessionSeen()) {
      state.autoTimer = window.setTimeout(function () {
        if (!hasSessionSeen() && !state.isOpen) {
          openPopup({ auto: true });
        }
      }, AUTO_DELAY_MS);
    }
  }

  async function init() {
    var basePrefix = getBasePrefix();
    var markup = '';

    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      try {
        var res = await fetch(basePrefix + 'popup.html');
        if (res.ok) {
          markup = await res.text();
        }
      } catch (_) { }
    }

    if (!markup || markup.indexOf('vsp-popup-overlay') === -1) {
      markup = FALLBACK_MARKUP;
    }

    mountPopupMarkup(markup);
  }

  window.VspPopup = {
    open: openPopup,
    close: closePopup,
    setLanguage: function (langCode) {
      applyTranslations(langCode);
    },
    getLanguage: function () {
      return state.lang;
    },
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
