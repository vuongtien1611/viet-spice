/* VIETSPICES – tương tác giao diện (không phụ thuộc thư viện) */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Chữ hiển thị bằng JavaScript được trang cung cấp theo ngôn ngữ (xem i18n/locales/scripts.json).
  var text = window.VSP_I18N || {};
  var pageLang = document.documentElement.lang || 'en';
  var fill = function (template, values) {
    return String(template || '').replace(/\{(\w+)\}/g, function (_, key) { return values[key]; });
  };

  /* ---------- Header: đổ bóng khi cuộn, menu di động ---------- */
  function initHeader() {
    var header = $('.vs-header');
    if (!header) return;
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 6); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    var burger = $('.vs-burger', header);
    var drawer = $('.vs-drawer', header);
    if (!burger || !drawer) return;
    var setOpen = function (open) {
      drawer.hidden = !open;
      burger.setAttribute('aria-expanded', String(open));
    };
    burger.addEventListener('click', function () { setOpen(drawer.hidden); });
    drawer.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.hidden) { setOpen(false); burger.focus(); }
    });
    window.matchMedia('(min-width: 1280px)').addEventListener('change', function (e) { if (e.matches) setOpen(false); });
  }

  /* ---------- Bộ chọn ngôn ngữ: liên kết tới đúng trang ở ngôn ngữ khác, ghi nhớ lựa chọn ---------- */
  function initLanguage() {
    var box = $('.vs-lang');
    if (!box) return;
    var btn = $('.vs-lang__btn', box);
    var menu = $('.vs-lang__menu', box);
    var setOpen = function (open) {
      menu.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
    };
    btn.addEventListener('click', function () { setOpen(menu.hidden); });
    $$('.vs-lang__opt', box).forEach(function (opt) {
      var remember = function () {
        try { localStorage.setItem('vsp_lang', opt.dataset.lang); } catch (_) {}
      };
      opt.addEventListener('click', function () {
        remember();
        // Giữ nguyên tham số và vị trí neo của trang đang xem.
        if (location.search || location.hash) opt.href = opt.href.split(/[?#]/)[0] + location.search + location.hash;
      });
      opt.addEventListener('auxclick', remember);
    });
    document.addEventListener('mousedown', function (e) { if (!box.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) { setOpen(false); btn.focus(); }
    });
  }

  /* ---------- Hiệu ứng xuất hiện khi cuộn ---------- */
  function initReveal() {
    var items = $$('[data-reveal]');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Hero slider ---------- */
  function initHero() {
    var hero = $('[data-slider]');
    if (!hero) return;
    var slides = $$('.vs-slide', hero);
    var dots = $$('.vs-dot', hero);
    var index = 0;
    var timer = null;
    var paused = false;

    var show = function (next) {
      index = (next + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        var active = i === index;
        slide.classList.toggle('is-active', active);
        slide.inert = !active;
        if (active) $$('img[loading="lazy"]', slide).forEach(function (img) { img.loading = 'eager'; });
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === index);
        dot.setAttribute('aria-current', i === index ? 'true' : 'false');
      });
    };
    var stop = function () { clearInterval(timer); timer = null; };
    var start = function () {
      stop();
      if (!paused && !reduceMotion.matches && slides.length > 1) {
        timer = setInterval(function () { if (!document.hidden) show(index + 1); }, 6500);
      }
    };

    dots.forEach(function (dot, i) { dot.addEventListener('click', function () { show(i); start(); }); });
    hero.addEventListener('mouseenter', function () { paused = true; stop(); });
    hero.addEventListener('mouseleave', function () { paused = false; start(); });
    hero.addEventListener('focusin', function () { paused = true; stop(); });
    hero.addEventListener('focusout', function () { paused = false; start(); });

    var startX = null;
    hero.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var delta = e.changedTouches[0].clientX - startX;
      if (Math.abs(delta) > 50) { show(index + (delta < 0 ? 1 : -1)); start(); }
      startX = null;
    }, { passive: true });

    show(0);
    start();
  }

  /* ---------- Băng chuyền sản phẩm ---------- */
  function initRail() {
    var rail = $('[data-rail]');
    if (!rail) return;
    var prev = $('[data-rail-prev]');
    var next = $('[data-rail-next]');
    var step = function () {
      var card = rail.firstElementChild;
      return card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap || 0) : 260;
    };
    var sync = function () {
      prev.disabled = rail.scrollLeft <= 2;
      next.disabled = rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 2;
    };
    prev.addEventListener('click', function () { rail.scrollBy({ left: -step(), behavior: 'smooth' }); });
    next.addEventListener('click', function () { rail.scrollBy({ left: step(), behavior: 'smooth' }); });
    rail.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  }

  /* ---------- Thư viện ảnh (nút phát) ---------- */
  function initGallery() {
    var dialog = $('#vs-gallery');
    var openers = $$('[data-gallery-open]');
    if (!dialog || !openers.length || typeof dialog.showModal !== 'function') {
      openers.forEach(function (b) { b.hidden = true; });
      return;
    }
    var base = dialog.dataset.base || '';
    var shots = [
      ['pepper-vine-1000.webp', text.shot1],
      ['terraces-1448.webp', text.shot2],
      ['farm-800.webp', text.shot3],
      ['port-800.webp', text.shot4]
    ];
    var img = $('img', dialog);
    var caption = $('[data-gallery-caption]', dialog);
    var index = 0;
    var timer = null;
    var show = function (next) {
      index = (next + shots.length) % shots.length;
      img.src = base + shots[index][0];
      img.alt = shots[index][1];
      caption.textContent = shots[index][1] + ' ' + text.illustration + ' · ' + (index + 1) + '/' + shots.length;
    };
    var play = function () {
      clearInterval(timer);
      if (!reduceMotion.matches) timer = setInterval(function () { show(index + 1); }, 3500);
    };
    openers.forEach(function (b) {
      b.addEventListener('click', function () { show(0); dialog.showModal(); play(); });
    });
    $('[data-gallery-prev]', dialog).addEventListener('click', function () { show(index - 1); play(); });
    $('[data-gallery-next]', dialog).addEventListener('click', function () { show(index + 1); play(); });
    $('[data-gallery-close]', dialog).addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', function () { clearInterval(timer); });
  }

  /* ---------- Danh mục sản phẩm: tìm kiếm, lọc, sắp xếp, yêu thích, phân trang ---------- */
  function initCatalogue() {
    var grid = $('[data-catalogue]');
    if (!grid) return;

    var PAGE_SIZE = 8;
    var FAV_KEY = 'vsp_favorites';
    var items = $$('[data-product]', grid);
    var extras = $$('[data-extra]', grid);
    var search = $('#vs-search');
    var sort = $('#vs-sort');
    var checks = $$('.vs-filters input[type="checkbox"]');
    var catButtons = $$('.vs-catbtn');
    var pager = $('.vs-pager');
    var empty = $('.vs-empty');
    var count = $('.vs-count');
    var category = 'all';
    var page = 1;

    var fold = function (text) {
      return String(text).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
    };
    // Giữ lại cả dạng có dấu: gõ "tỏi" không nên khớp "tôi", gõ "toi" thì khớp mọi dấu.
    var matches = function (item, query) {
      if (!query) return true;
      var haystack = (item.dataset.name + ' ' + item.dataset.keywords).toLowerCase().normalize('NFC');
      var q = query.toLowerCase().normalize('NFC');
      return fold(q) === q ? fold(haystack).indexOf(q) !== -1 : haystack.indexOf(q) !== -1;
    };
    var has = function (item, attr, value) { return item.dataset[attr].split(' ').indexOf(value) !== -1; };

    var button = function (label, html, opts) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', label);
      b.innerHTML = html;
      if (opts.current) b.setAttribute('aria-current', 'page');
      if (opts.disabled) b.disabled = true;
      if (opts.go) b.addEventListener('click', function () {
        page = opts.go;
        render();
        $('.vs-shop').scrollIntoView({ behavior: 'smooth' });
      });
      return b;
    };

    function render() {
      var query = search.value.trim();
      var groups = {};
      checks.forEach(function (c) {
        if (c.checked) (groups[c.name] = groups[c.name] || []).push(c.value);
      });

      var found = items.filter(function (item) {
        if (category !== 'all' && !has(item, 'category', category)) return false;
        if (!matches(item, query)) return false;
        return Object.keys(groups).every(function (name) {
          return groups[name].some(function (value) { return has(item, name, value); });
        });
      });

      found.sort(function (a, b) {
        if (sort.value === 'az') return a.dataset.name.localeCompare(b.dataset.name, pageLang);
        if (sort.value === 'za') return b.dataset.name.localeCompare(a.dataset.name, pageLang);
        if (sort.value === 'fav') {
          var diff = Number(b.querySelector('.vs-fav').getAttribute('aria-pressed') === 'true') -
            Number(a.querySelector('.vs-fav').getAttribute('aria-pressed') === 'true');
          if (diff) return diff;
        }
        return Number(a.dataset.order) - Number(b.dataset.order);
      });

      var filtered = category !== 'all' || query !== '' || Object.keys(groups).length > 0;
      var all = filtered ? found : found.concat(extras);
      var pages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
      page = Math.min(page, pages);
      var visible = all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

      items.concat(extras).forEach(function (el) { el.hidden = true; });
      all.forEach(function (el) { grid.appendChild(el); });
      visible.forEach(function (el) { el.hidden = false; el.classList.add('is-in'); });

      empty.hidden = found.length > 0;
      count.textContent = fill(text.count, { n: found.length, total: items.length });

      pager.textContent = '';
      pager.hidden = !all.length;
      pager.appendChild(button(text.prevPage, '«', { disabled: page === 1, go: page - 1 || 1 }));
      for (var i = 1; i <= pages; i++) {
        pager.appendChild(button(fill(text.page, { n: i }), String(i), { current: i === page, go: i }));
      }
      pager.appendChild(button(text.nextPage, '»', { disabled: page === pages, go: page + 1 }));
    }

    var reset = function () { page = 1; render(); };

    search.addEventListener('input', reset);
    sort.addEventListener('change', reset);
    checks.forEach(function (c) { c.addEventListener('change', reset); });
    catButtons.forEach(function (b) {
      b.addEventListener('click', function () {
        category = b.dataset.filter;
        catButtons.forEach(function (other) { other.setAttribute('aria-pressed', String(other === b)); });
        reset();
      });
    });
    $$('[data-clear]').forEach(function (b) {
      b.addEventListener('click', function () {
        search.value = '';
        sort.value = 'default';
        checks.forEach(function (c) { c.checked = false; });
        catButtons[0].click();
      });
    });

    $$('[data-view]').forEach(function (b) {
      b.addEventListener('click', function () {
        grid.classList.toggle('is-list', b.dataset.view === 'list');
        $$('[data-view]').forEach(function (other) { other.setAttribute('aria-pressed', String(other === b)); });
      });
    });

    var toggle = $('.vs-filter-toggle');
    var filters = $('.vs-filters');
    toggle.addEventListener('click', function () {
      var open = filters.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    var favorites = [];
    try { favorites = JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch (_) {}
    $$('.vs-fav', grid).forEach(function (b) {
      var id = b.dataset.fav;
      b.setAttribute('aria-pressed', String(favorites.indexOf(id) !== -1));
      b.addEventListener('click', function () {
        var on = b.getAttribute('aria-pressed') !== 'true';
        b.setAttribute('aria-pressed', String(on));
        favorites = favorites.filter(function (x) { return x !== id; });
        if (on) favorites.push(id);
        try { localStorage.setItem(FAV_KEY, JSON.stringify(favorites)); } catch (_) {}
        if (sort.value === 'fav') render();
      });
    });

    render();
  }

  /* ---------- Nút Zalo: kênh đang được cập nhật ---------- */
  function initZalo() {
    var btn = $('.vs-float__zalo');
    if (!btn) return;
    var toast = null;
    var timer = null;
    btn.addEventListener('click', function () {
      if (!toast) {
        toast = document.createElement('div');
        toast.className = 'vs-toast';
        toast.setAttribute('role', 'status');
        document.body.appendChild(toast);
      }
      toast.textContent = text.zalo;
      toast.hidden = false;
      clearTimeout(timer);
      timer = setTimeout(function () { toast.hidden = true; }, 5000);
    });
  }

  function init() {
    initHeader();
    initLanguage();
    initHero();
    initRail();
    initGallery();
    initCatalogue();
    initZalo();
    initReveal();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
