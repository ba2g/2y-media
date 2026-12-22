(function () {
  'use strict';
  var Y2_HOME = true;
  var ASSET = 'https://2y-site.vercel.app/';
  var V = '?v=hq8';
  // 2Y kategori -> Ticimax adresi
  var CAT = { yeni: '/yeni-sezon', jean: '/denim-jean', ceket: '/denim-ceket', tisort: '/tshirt', tum: '/tum-urunler' };
  // "Tüm Ürünler" adresi menüdeki aynı adlı başlıktan okunur; bulunamazsa bu adres kullanılır
  var ALL_FALLBACK = CAT.tum;
  // ---- ana sayfa içeriği ----
  var HERO = { title: 'YENİ SEZON DENİM',
    text: 'Baggy, İspanyol paça ve kargo kesimler. Taş işleme, aplike ve ağır yıkamalarla tek tek elden geçen denim.',
    cta: 'KOLEKSİYONU GÖR →' };
  // ---- ARA BANT: yürüyüş videosu, "Öne Çıkanlar" sıralarının arasında tam genişlikte ----
  // afterRow: kaçıncı sıradan sonra gelsin (0 = gösterme) · href: tıklanınca gidilecek sayfa (boşsa Tüm Ürünler)
  var WALK = {
    src: 'https://cdn.jsdelivr.net/gh/ba2g/2y-media@4ed70bd250400e8ed63d4df00371572066e5092c/banner/yuruyus-hd.mp4',
    poster: 'https://cdn.jsdelivr.net/gh/ba2g/2y-media@4ed70bd250400e8ed63d4df00371572066e5092c/banner/yuruyus-hd.jpg',
    afterRow: 5,
    href: ''
  };

  // ---- ÖNE ÇIKANLAR: ürün + video karışık düzen ----
  // Her sırada 3 kare var: 1 video + 2 ürün, hepsi aynı boyda; videonun yeri sırayla ortada, sağda, solda.
  // FEATURED: öne çıkacak ürünlerin adresleri, istediğiniz sırayla (sıra başına 2 ürün). Boş bırakılırsa ana sayfa ürün bloğundaki ilk ürünler kullanılır.
  var FEATURED = [
    '/nakis-detayli-oversize-fit-parasut-takim', '/nakis-ve-fermuar-detayli-oversize-fit-takim',   // 1. sıra: tam boy, siyah takımlar
    '/sakura-nakisli-oversize-fit-takim', '/cizgili-nakis-logolu-denim-takim',   // 2. sıra: tam boy, koyu takımlar
    '/japanese-art-desenli-fermuarli-denim-takim', '/kanji-desenli-fermuarli-denim-takim',   // 3. sıra: tam boy, desenli denim takımlar
    '/red-cross-patch-detayli-crop-fit-sweatshirt', '/acik-yaka-ince-sweatshirt',   // 4. sıra: üst beden, siyah-beyaz
    '/2y-premium-oversize-fit-kalp-aplikeli-tisort-68', '/puskul-detayli-crop-fit-ceket',   // 5. sıra: üst beden, mavi tonlar
    '/cow-pattern-baggy-fit-jean', '/2y-premium-baggy-fit-pacasi-fermuarli-jean-siyah-yikama-67',   // 6. sıra: alt beden, beyaz fon
    '/tas-ve-drop-detayli-baggy-fit-jean', '/crochet-kapama-baggy-fit-jean',   // 7. sıra: alt beden, siyah
    '/traditional-jean', '/kaplan-cizgili-kahve-yikamali-baggy-jean',   // 8. sıra: alt beden, desenli
    '/fume-yildiz-nakisli-bol-paca-jean', '/hac-yamali-baggy-fit-jean',   // 9. sıra: alt beden, siyah
    '/siyah-ejderha-nakisli-baggy-jean', '/mavi-kamuflaj-panelli-baggy-jean',   // 10. sıra: gri fon
    '/katli-diz-detayli-yirtik-jean', '/kum-yikamali-koyu-mavi-yirtik-baggy-jean',   // 11. sıra: gri fon
  ];
  // Ürün ana sayfanın Ticimax ürün bloğunda varsa oradaki kart (fiyatıyla) kullanılır; yoksa aşağıdaki ad + fotoğrafla, fiyatsız gösterilir.
  var CARD_IMG = 'https://static.ticimax.cloud/cdn-cgi/image/width=900,quality=85,format=webp/76450/Uploads/UrunResimleri/buyuk/';
  var CARDS = {
    '/nakis-detayli-oversize-fit-parasut-takim': ['Nakış Detaylı Oversize Fit Paraşüt Takım', 'hg-292t2y-gallery-siyah-beyaz-esofman--58113-.jpg'],
    '/nakis-ve-fermuar-detayli-oversize-fit-takim': ['Nakış ve Fermuar Detaylı Oversize Fit Takım', 'aj-6520yarim-fermuarli-esofman-takimi--0c4cb4.jpg'],
    '/sakura-nakisli-oversize-fit-takim': ['Sakura Nakışlı Oversize Fit Takım', 'aj-6568sakura-cicegi-baskili-esofman-t-0f7ee1.jpg'],
    '/cizgili-nakis-logolu-denim-takim': ['Çizgili Nakış Logolu Denim Takım', 'pmt-2015unf-cizgili-denim-ceket-lacive-6bd1bf.jpg'],
    '/japanese-art-desenli-fermuarli-denim-takim': ['Japanese Art Desenli Fermuarlı Denim Takım', '0826pmt1972erkek-cicek-jakarli-kot-tak-c-47f1.jpg'],
    '/kanji-desenli-fermuarli-denim-takim': ['Kanji Desenli Fermuarlı Denim Takım', '0826pmt1971japan-japon-motifli-denim-c-a75caa.jpg'],
    '/red-cross-patch-detayli-crop-fit-sweatshirt': ['Red Cross Patch Detaylı Crop Fit Sweatshirt', 'aj-6531red-cross-kirmizi-baskili-sweat-3fdbe-.jpg'],
    '/acik-yaka-ince-sweatshirt': ['Açık Yaka İnce Sweatshirt', 'aj-6274acik-yaka-ince-sweatshirt-beyaz-4136-b.jpg'],
    '/2y-premium-oversize-fit-kalp-aplikeli-tisort-68': ['Kalp Aplikeli Oversize Fit T-Shirt', 'hg-283erkek-oversize-kalp-aplikeli-yik-a7a430.jpg'],
    '/puskul-detayli-crop-fit-ceket': ['Püskül Detaylı Crop Fit Denim Ceket', 'cm-1251puskul-detayli-crop-fit-denim-c-513d-5.jpg'],
    '/cow-pattern-baggy-fit-jean': ['Cow Pattern Baggy Fit Jean', 'c-1728inek-desenli-cow-pattern-baggy-f--4088-.jpg'],
    '/2y-premium-baggy-fit-pacasi-fermuarli-jean-siyah-yikama-67': ['Paçası Fermuarlı Baggy Fit Jean Siyah Yıkama', 's-3345erkek-baggy-fit-pacasi-fermuarli-8-4530.jpg'],
    '/tas-ve-drop-detayli-baggy-fit-jean': ['Taş ve Drop Detaylı Baggy Fit Jean', 'c-1214-1yildiz-desenli-siyah-star-jean--c652e.jpg'],
    '/crochet-kapama-baggy-fit-jean': ['Crochet Kapama Baggy Fit Jean', 'c-2005kanca-kapamali-siyah-jean-erkek--dbf5-4.jpg'],
    '/traditional-jean': ['Traditional Jean', 'es-3278traditional-geleneksel-motifli---c9e15.jpg'],
    '/hac-yamali-baggy-fit-jean': ['Haç Yamalı Baggy Fit Jean', '0726c1951erkek-baggy-fit-hac-yamali-si--f59ff.jpg'],
    '/fume-yildiz-nakisli-bol-paca-jean': ['Füme Yıldız Nakışlı Bol Paça Jean', '0826c1996bol-paca-jean-fume-yildiz-nak-d6f-93.jpg'],
    '/kaplan-cizgili-kahve-yikamali-baggy-jean': ['Kaplan Çizgili Kahve Yıkamalı Baggy Jean', '0225c1216baggy-jean-kaplan-cizgili-kah-6a33-8.jpg'],
    '/siyah-ejderha-nakisli-baggy-jean': ['Siyah Ejderha Nakışlı Baggy Jean', '0826c1967baggy-jean-siyah-ejderha-naki-78d472.jpg'],
    '/mavi-kamuflaj-panelli-baggy-jean': ['Mavi Kamuflaj Panelli Baggy Jean', '0526c1894baggy-jean-mavi-kamuflaj-pane-8af699.jpg'],
    '/katli-diz-detayli-yirtik-jean': ['Katlı Diz Detaylı Yırtık Jean', '0425c1340katli-diz-detayli-yirtik-jean-a8dd-a.jpg'],
    '/kum-yikamali-koyu-mavi-yirtik-baggy-jean': ['Kum Yıkamalı Koyu Mavi Yırtık Baggy Jean', '0126c1721baggy-jean-kum-yikamali-koyu--41a9b7.jpg'],
  };
  var MIX_ROWS = 11;                // sıra sayısı; her sırada toplam 3 kare: 1 video + 2 ürün, hepsi aynı boyda
  var MIX_PER_ROW = 2;              // sıra başına ürün
  var MIX_VIDEO_POS = [1, 2, 0];    // videonun yeri sırayla: 1 ortada, 2 sağda, 0 solda
  var PRODUCT_COUNT = MIX_ROWS * MIX_PER_ROW;
  var LOOK = { kicker: 'AYIN KOMBİNİ', title: 'BAŞTAN AYAĞA DENİM',
    text: 'Ayın kombinlerinden ilham alın, görünümün tamamını tek tıkla alışverişe dönüştürün.',
    cta: 'GÖRÜNÜMÜN TAMAMINI AL →', href: '', // boşsa "Tüm Ürünler" adresine gider
    items: [['dikey-02', 'ceket', 'DENİM CEKET', 'Denim ceket kombini'],
            ['dikey-08', 'jean', 'JEAN', 'Jean kombini'],
            ['dikey-06', 'tisort', 'ÜST GİYİM', 'Üst giyim kombini']] };
  // Atölye / Journal: text ve href doldurulan sütun görünür; ikisi de boşsa bölüm hiç çıkmaz
  var STORY = [
    { kicker: 'ATÖLYE', title: 'HER YIRTIK BİR KARAR.', text: '', cta: 'ATÖLYEYİ GÖR →', href: '' },
    { kicker: 'JOURNAL', title: 'SOKAKTAN NOTLAR.', text: '', cta: "JOURNAL'I OKU →", href: '' }
  ];

  // ---- ürün videoları: 6'lı sıralar halinde (12 video = 2 sıra). Liste boşsa bölüm hiç çıkmaz ----
  // src: video adresi (mp4) · href: tıklanınca gidilecek ürün sayfası · poster: video yüklenmeden görünen kare (isteğe bağlı)
  var VIDEO_TITLE = 'HAREKET HALİNDE';
  // videolar GitHub'daki ba2g/2y-media deposunda (urun klasörü) durur; depoya yeni video eklenince adresteki sürüm kodu güncellenir
  var VIDEO_BASE = 'https://cdn.jsdelivr.net/gh/ba2g/2y-media@bb050fbc475819b1e70416d44fb6c014ac877161/urun/';
  var VIDEOS = [
    { src: VIDEO_BASE + 'aj-6521.mp4', poster: VIDEO_BASE + 'aj-6521.jpg', href: '/flok-garnili-nakis-detayli-oversize-fit-takim' },
    { src: VIDEO_BASE + 'es3322.mp4', poster: VIDEO_BASE + 'es3322.jpg', href: '/kamuflaj-baggy-fit-jean' },
    { src: VIDEO_BASE + 'm-1022.mp4', poster: VIDEO_BASE + 'm-1022.jpg', href: '/western-denim-ceket' },
    { src: VIDEO_BASE + 'aj-6530.mp4', poster: VIDEO_BASE + 'aj-6530.jpg', href: '/dreamcatcher-oversize-sweatshirt' },
    { src: VIDEO_BASE + 'aj-6508.mp4', poster: VIDEO_BASE + 'aj-6508.jpg', href: '/unloose-seritli-oversize-fit-sweatshirt' },
    { src: VIDEO_BASE + '0224b9354.mp4', poster: VIDEO_BASE + '0224b9354.jpg', href: '/siyah-beyaz-agartma-efektli-yirtik-jean' },
    { src: VIDEO_BASE + 'm-9813-1.mp4', poster: VIDEO_BASE + 'm-9813-1.jpg', href: '/tas-ve-drop-detayli-denim-ceket1' },
    { src: VIDEO_BASE + '0625es3176-2.mp4', poster: VIDEO_BASE + '0625es3176-2.jpg', href: '/gri-kamuflaj-hac-aplikeli-kargo-pantolon' },
    { src: VIDEO_BASE + '0726c1951.mp4', poster: VIDEO_BASE + '0726c1951.jpg', href: '/hac-yamali-baggy-fit-jean' },
    { src: VIDEO_BASE + 'es-3329.mp4', poster: VIDEO_BASE + 'es-3329.jpg', href: '/denim-jean' },
    { src: VIDEO_BASE + 'es-3318.mp4', poster: VIDEO_BASE + 'es-3318.jpg', href: '/denim-jean' },
  ];

  // ---- İngilizce sayfa (/en): aynı düzen, İngilizce metin ----
  var EN = /^\/en(\/|$)/i.test(location.pathname);
  var TXT = { yeni: 'ÖNE ÇIKANLAR', tum: 'TÜM ÜRÜNLER →' };
  if (EN) {
    // İngilizce kategori adresleri (Ticimax'in mevcut kategoriler için ürettiği /en adresleri)
    CAT = { yeni: '/en/yenI-sezon-26', jean: '/en/jean-30', ceket: '/en/denIm-ceket-32', tisort: '/en/tshirt-3', tum: '/en/tum-urunler-42' };
    ALL_FALLBACK = CAT.tum;
    HERO = { title: 'NEW SEASON DENIM',
      text: 'Baggy, flared and cargo cuts. Denim finished piece by piece with stonework, appliqué and heavy washes.',
      cta: 'VIEW THE COLLECTION →' };
    LOOK.kicker = 'LOOK OF THE MONTH'; LOOK.title = 'DENIM, HEAD TO TOE';
    LOOK.text = 'Take inspiration from this month\'s looks and shop the full outfit in one click.';
    LOOK.cta = 'SHOP THE FULL LOOK →';
    LOOK.items[0][2] = 'DENIM JACKETS'; LOOK.items[0][3] = 'Denim jacket look';
    LOOK.items[1][2] = 'JEANS'; LOOK.items[1][3] = 'Jeans look';
    LOOK.items[2][2] = 'TOPS'; LOOK.items[2][3] = 'Tops look';
    STORY[0].kicker = 'ATELIER'; STORY[0].title = 'EVERY RIP IS A DECISION.'; STORY[0].cta = 'SEE THE ATELIER →';
    STORY[1].title = 'NOTES FROM THE STREET.'; STORY[1].cta = 'READ THE JOURNAL →';
    TXT = { yeni: 'FEATURED', tum: 'ALL PRODUCTS →' };
    VIDEO_TITLE = 'IN MOTION';
  }

  var d = document;
  function ready(fn) { if (d.readyState !== 'loading') fn(); else d.addEventListener('DOMContentLoaded', fn); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function img(n, alt) { return '<img src="' + ASSET + 'img/lg/' + n + '.jpg' + V + '" alt="' + esc(alt) + '" loading="lazy" decoding="async">'; }
  function allHref() {
    var as = d.querySelectorAll('.newHeaderNavUl > li > a');
    for (var i = 0; i < as.length; i++) {
      var h = as[i].getAttribute('href');
      if (h && h.charAt(0) !== '#' && /t[üu]m\s+[üu]r[üu]nler|all\s+products|shop\s+all/i.test(as[i].textContent || '')) return h;
    }
    return ALL_FALLBACK;
  }

  function buildHome() {
    var holder = d.getElementById('mainHolder_divDesign');
    if (!Y2_HOME || !holder || !d.querySelector('#divIcerik.homepage') || d.querySelector('.y2home')) return;
    var all = allHref(), html = '';
    html += '<div class="y2-hero"><video muted loop playsinline preload="metadata" poster="' + ASSET + 'media/banner-poster.jpg" aria-hidden="true"></video>' +
      '<h1 class="y2-sr">' + esc(HERO.title) + '</h1><div class="y2-hero-side">' +
      '<a class="y2-btn" href="' + esc(all) + '">' + esc(HERO.cta) + '</a></div></div>';
    var allVids = VIDEOS.filter(function (v) { return v && v.src; });
    var vidHtml = function (v) { return '<a class="y2-v" href="' + esc(v.href || all) + '"><video muted loop playsinline preload="none" data-src="' + esc(v.src) + '"' + (v.poster ? ' poster="' + esc(v.poster) + '"' : '') + ' aria-hidden="true"></video></a>'; };
    var mixVids = allVids.slice(0, MIX_ROWS), rows = '';
    for (var r = 0; r < MIX_ROWS; r++) {
      var pos = MIX_VIDEO_POS[r % MIX_VIDEO_POS.length], cells = [];
      for (var k = 0; k < MIX_PER_ROW; k++) cells.push('<div class="y2-slot" data-y2></div>');
      if (mixVids[r]) cells.splice(Math.min(pos, cells.length), 0, vidHtml(mixVids[r]));
      rows += '<div class="y2-mix-row y2-vpos' + pos + '">' + cells.join('') + '</div>';
      if (WALK.src && WALK.afterRow === r + 1) rows += '<a class="y2-band" href="' + esc(WALK.href || all) + '"><video muted loop playsinline preload="none" data-src="' + esc(WALK.src) + '" poster="' + esc(WALK.poster) + '" aria-hidden="true"></video></a>';
    }
    html += '<div class="y2-new"><div class="y2-head"><h2>' + esc(TXT.yeni) + '</h2><a href="' + esc(all) + '">' + esc(TXT.tum) + '</a></div><div class="y2-mix">' + rows + '</div></div>';
    html += '<div class="y2-look"><div class="y2-head"><h2>' + esc(LOOK.kicker) + '</h2></div><div class="y2-look-grid">' +
      LOOK.items.map(function (t) { return '<a href="' + esc(CAT[t[1]] || all) + '">' + img(t[0], t[3]) + '<span>' + esc(t[2]) + ' →</span></a>'; }).join('') + '</div></div>';
    // karışık düzende kullanılmayan videolar altta 6'lı tek sıra
    var vids = allVids.slice(mixVids.length, mixVids.length + 6);
    if (vids.length === 6) html += '<div class="y2-vid"><div class="y2-head"><h2>' + esc(VIDEO_TITLE) + '</h2></div><div class="y2-vid-grid">' + vids.map(vidHtml).join('') + '</div></div>';
    var story = STORY.filter(function (s) { return s.text && s.href; });
    if (story.length) html += '<div class="y2-story">' + story.map(function (s) {
      return '<div><div class="y2-kicker">' + esc(s.kicker) + '</div><h2>' + esc(s.title) + '</h2><p>' + esc(s.text) + '</p><a href="' + esc(s.href) + '">' + esc(s.cta) + '</a></div>';
    }).join('') + '</div>';
    var wrap = d.createElement('section'); wrap.className = 'y2 y2home'; wrap.innerHTML = html;
    holder.insertBefore(wrap, holder.firstChild);
    fillProducts(holder, wrap, 0);
    // video: ekran genişliğine göre kalite; "hareketi azalt" açıksa oynatılmaz, kapak görseli kalır
    var v = wrap.querySelector('video');
    if (v && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      v.src = ASSET + 'media/' + (matchMedia('(max-width:900px)').matches ? 'banner-720.mp4' : 'banner-1080.mp4'); v.muted = true;
      var p = v.play && v.play(); if (p && p.catch) p.catch(function () {});
    }
    // ürün videoları: yalnızca ekrana girince yüklenir ve oynar, ekrandan çıkınca durur
    var pv = wrap.querySelectorAll('.y2-vid video, .y2-mix video');
    if (pv.length) {
      var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      var show = function (el, on) {
        if (on && !el.getAttribute('src')) { el.preload = still ? 'metadata' : 'auto'; el.src = el.getAttribute('data-src'); }
        if (still) return;
        if (on) { el.muted = true; var q = el.play && el.play(); if (q && q.catch) q.catch(function () {}); } else if (el.pause) el.pause();
      };
      if (window.IntersectionObserver) {
        var io = new IntersectionObserver(function (es) { es.forEach(function (e) { show(e.target, e.isIntersecting); }); }, { rootMargin: '200px 0px' });
        pv.forEach(function (el) { io.observe(el); });
      } else pv.forEach(function (el) { show(el, true); });
    }
    d.documentElement.classList.add('y2-home');
  }

  // Ürün kartları: önce ana sayfadaki Ticimax ürün bloklarından alınır; FEATURED'da olup sayfada bulunmayanlar
  // "Tüm Ürünler" listesinden çekilir (bir kez, oturum boyunca saklanır).
  function fixCard(c) {
    c.querySelectorAll('img').forEach(function (im) {
      var u = im.getAttribute('data-src') || im.getAttribute('data-original');
      if (u && im.getAttribute('src') !== u) im.src = u;
      im.classList.remove('owl-lazy', 'lazyImage'); im.classList.add('loaded'); im.style.opacity = '';
    });
    return c;
  }
  function hrefOf(c) { var a = c.querySelector('a.detailUrl'); return a ? (a.getAttribute('href') || '').split('?')[0] : ''; }
  function place(wrap, list) {
    var slots = wrap.querySelectorAll('.y2-slot'), i = 0;
    list.forEach(function (c) { while (i < slots.length && slots[i].firstChild) i++; if (i < slots.length) slots[i].appendChild(fixCard(c)); });
    wrap.querySelectorAll('.y2-mix-row').forEach(function (row) {
      var filled = row.querySelectorAll('.y2-slot > .productItem').length;
      row.classList.toggle('y2-empty', !filled);
    });
    scan(wrap);
  }
  function fromList(want, done) {
    var found = {}, key = 'y2cards', cached = null;
    try { cached = JSON.parse(sessionStorage.getItem(key) || 'null'); } catch (e) {}
    var build = function (html) { var t = d.createElement('div'); t.innerHTML = html; return t.firstElementChild; };
    if (cached) want.forEach(function (h) { if (cached[h]) found[h] = build(cached[h]); });
    var missing = want.filter(function (h) { return !found[h]; });
    if (!missing.length || !window.fetch || !window.DOMParser) { done(found); return; }
    var base = (CAT.tum || '/tum-urunler'), page = 1, store = cached || {};
    (function next() {
      if (page > 6 || !missing.length) { try { sessionStorage.setItem(key, JSON.stringify(store)); } catch (e) {} done(found); return; }
      fetch(base + '?sayfa=' + (page++), { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
        var doc = new DOMParser().parseFromString(t, 'text/html'), items = doc.querySelectorAll('.productItem'), any = false;
        items.forEach(function (it) {
          var h = hrefOf(it); if (!h) return; any = true;
          var i = missing.indexOf(h); if (i < 0) return;
          found[h] = d.importNode(it, true); store[h] = it.outerHTML; missing.splice(i, 1);
        });
        if (!any) page = 99;
        next();
      }).catch(function () { done(found); });
    })();
  }
  function staticCard(h) {
    var c = CARDS[h]; if (!c) return null;
    var el = d.createElement('div'); el.className = 'productItem y2-static';
    el.innerHTML = '<div class="productImage"><a class="detailLink detailUrl" href="' + esc(h) + '" title="' + esc(c[0]) + '"><img src="' + esc(CARD_IMG + c[1]) + '" alt="' + esc(c[0]) + '" loading="lazy" decoding="async"></a></div>' +
      '<div class="productDetail"><div class="productName detailUrl"><a href="' + esc(h) + '" title="' + esc(c[0]) + '">' + esc(c[0]) + '</a></div></div>';
    return el;
  }
  function fillProducts(holder, wrap, n) {
    var seen = {}, cards = [], byHref = {};
    holder.querySelectorAll('.productItem').forEach(function (c) {
      if (c.closest('.owl-item.cloned') || c.closest('.y2home')) return;
      var h = hrefOf(c);
      if (!h || seen[h]) return; seen[h] = 1; cards.push(c); byHref[h] = c;
    });
    var want = FEATURED.map(function (h) { return String(h).split('?')[0]; }).slice(0, PRODUCT_COUNT);
    if (!want.length && cards.length < PRODUCT_COUNT && n < 12) { setTimeout(function () { fillProducts(holder, wrap, n + 1); }, 300); return; }
    if (!want.length) {
      // seçim yapılmamış: sayfadaki ilk ürünler; yetmezse listeden tamamla
      if (cards.length >= PRODUCT_COUNT) { place(wrap, cards.slice(0, PRODUCT_COUNT)); return; }
      var have = cards.slice();
      fetchFirst(PRODUCT_COUNT, seen, function (extra) { place(wrap, have.concat(extra).slice(0, PRODUCT_COUNT)); });
      return;
    }
    // seçilmiş ürünler: sayfadaki kart (fiyatlı) > hazır ad + fotoğraf > "Tüm Ürünler" listesinden çekme
    var list = [], need = [];
    want.forEach(function (h, i) { var c = byHref[h] || staticCard(h); list[i] = c; if (!c) need.push(h); });
    if (!need.length) { place(wrap, list); return; }
    fromList(need, function (found) {
      place(wrap, list.map(function (c, i) { return c || found[want[i]] || null; }).filter(Boolean));
    });
  }
  function fetchFirst(count, seen, done) {
    if (!window.fetch || !window.DOMParser) { done([]); return; }
    fetch((CAT.tum || '/tum-urunler'), { credentials: 'same-origin' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
      var doc = new DOMParser().parseFromString(t, 'text/html'), out = [];
      doc.querySelectorAll('.productItem').forEach(function (it) { var h = hrefOf(it); if (h && !seen[h] && out.length < count) { seen[h] = 1; out.push(d.importNode(it, true)); } });
      done(out);
    }).catch(function () { done([]); });
  }

  function headerHeight() {
    var h = d.getElementById('headerNew'); if (!h) return;
    d.documentElement.style.setProperty('--y-hdr', Math.round(h.getBoundingClientRect().height) + 'px');
  }

  // Ürün kartında 2. fotoğrafı hover'da göster (ürün sayfasındaki 2. görselden, bir kez)
  var cache = {};
  function hoverImage(card) {
    if (card.getAttribute('data-y')) return; card.setAttribute('data-y', '1');
    var a = card.querySelector('.productImage a.detailUrl'), im = card.querySelector('.productImage img');
    if (!a || !im || !window.fetch || matchMedia('(hover:none)').matches) return;
    card.addEventListener('mouseenter', function once() {
      card.removeEventListener('mouseenter', once);
      var href = a.getAttribute('href'); if (!href) return;
      var p = cache[href] || (cache[href] = fetch(href, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
        var m = h.match(/fullSliderFigure[\s\S]*?fullSliderFigure[\s\S]*?(?:data-src|src)="([^"]+urunresimleri[^"]+)"/);
        return m ? m[1] : null;
      }).catch(function () { return null; }));
      p.then(function (src) {
        if (!src) return; var h = new Image(); h.className = 'y-hover loaded'; h.alt = ''; h.decoding = 'async'; h.src = src;
        h.onload = function () { im.parentNode.appendChild(h); };
      });
    });
  }
  function scan(root) { if (root.querySelectorAll) root.querySelectorAll('.productItem').forEach(hoverImage); }

  ready(function () {
    d.documentElement.classList.add('y2');
    headerHeight(); addEventListener('resize', headerHeight);
    try { buildHome(); } catch (e) { if (window.console) console.warn('2Y ana sayfa', e); }
    // ürün sayfası: "Bedeninizi Kontrol Ediniz" notunu beden seçiminin altına al
    try { var oz = d.getElementById('divOzelAlan3'), sec = d.getElementById('divUrunEkSecenek'); if (oz && sec && sec.parentNode && !sec.contains(oz)) sec.parentNode.insertBefore(oz, sec.nextSibling); } catch (e) {}
    // Sepete Ekle başarılı olunca doğrudan sepet/ödeme sayfasına geç
    try {
      var prevCb = window.AddToCartCallback;
      window.AddToCartCallback = function () {
        try { if (typeof prevCb === 'function') prevCb.apply(this, arguments); } catch (e) {}
        setTimeout(function () {
          try { if (window.cart && cart.add && typeof cart.add.redirectToCart === 'function') { cart.add.redirectToCart(0); return; } } catch (e) {}
          location.href = (window.siteSettings && siteSettings.aktifSepetUrl) || '/sepetim';
        }, 60);
      };
    } catch (e) {}
    // Beden Rehberi: beden/renk değişince Ticimax alanı yeniden çizerse bağlantı kaybolmasın; ürüne özel tablo
    // /Uploads/EditorUploads/beden-<STOK KODU>.jpg varsa o gösterilir, yoksa genel tablo kalır
    var guideSrc = '/Uploads/EditorUploads/bedentablosu.jpg', guideKod = null, guideT = 0;
    function ensureGuide() {
      var sec = d.getElementById('divUrunEkSecenek'); if (!sec || !sec.parentNode) return;
      var links = d.querySelectorAll('.bedenT'), i;
      for (i = 1; i < links.length; i++) links[i].parentNode.removeChild(links[i]);
      var link = links[0];
      if (!link) {
        link = d.createElement('div'); link.className = 'bedenT';
        link.innerHTML = '<a class="fancybox bedenTablosu" href="#bedenTablosu">' + (EN ? 'Size Guide' : 'Beden Rehberi') + '</a>';
      }
      if (sec.nextSibling !== link) sec.parentNode.insertBefore(link, sec.nextSibling);
      var box = d.getElementById('bedenTablosu');
      if (!box) {
        box = d.createElement('div'); box.id = 'bedenTablosu'; box.style.display = 'none';
        box.innerHTML = '<img class="img-responsive" src="' + guideSrc + '" alt="">';
        (d.querySelector('.PriceList') || d.body).appendChild(box);
      }
      var a = link.querySelector('a');
      if (a && !a.getAttribute('data-y2') && window.jQuery && jQuery.fn && jQuery.fn.fancybox) { a.setAttribute('data-y2', '1'); try { jQuery(a).fancybox(); } catch (e) {} }
      var oz = d.getElementById('divOzelAlan3');
      if (oz && link.nextSibling !== oz) link.parentNode.insertBefore(oz, link.nextSibling);
      var img = box.querySelector('img'), pm = window.productDetailModel, kod = pm && pm.product && pm.product.stokKodu;
      if (img && img.getAttribute('src') !== guideSrc) img.src = guideSrc;
      if (img && kod && kod !== guideKod) {
        guideKod = kod;
        var names = [String(kod).toLowerCase(), String(kod)], n = 0;
        (function next() {
          if (n >= names.length) return;
          var u = '/Uploads/EditorUploads/beden-' + encodeURIComponent(names[n++]) + '.jpg', t = new Image();
          t.onload = function () { guideSrc = u; var im = d.querySelector('#bedenTablosu img'); if (im) im.src = u; }; t.onerror = next; t.src = u;
        })();
      }
    }
    // ürün sayfası (masaüstü): "Benzer Ürünler"den ilk 3'ü solda alt alta; ürün görseli ortada, bilgiler sağda
    var RAIL_COUNT = 3, railTry = 0;
    function buildRail() {
      var top = d.querySelector('#ProductDetailMain .TopDet'); if (!top || top.querySelector('.y2-rail')) return;
      var src = d.getElementById('divBenzerUrun'), seen = {}, cards = [];
      if (src) src.querySelectorAll('.productItem').forEach(function (c) {
        var a = c.querySelector('a.detailUrl'), h = a && a.getAttribute('href');
        if (h && !seen[h] && cards.length < RAIL_COUNT) { seen[h] = 1; cards.push(c); }
      });
      if (!cards.length) { if (++railTry < 15) setTimeout(buildRail, 400); return; }
      var rail = d.createElement('aside'); rail.className = 'y2-rail';
      rail.innerHTML = '<h2>' + (EN ? 'YOU MAY ALSO LIKE' : 'ÖNERİLENLER') + '</h2><div class="y2-rail-list"></div>';
      var list = rail.firstChild.nextSibling;
      cards.forEach(function (c) {
        var k = c.cloneNode(true);
        k.querySelectorAll('img').forEach(function (im) {
          var u = im.getAttribute('data-src') || im.getAttribute('data-original');
          if (u) im.src = u; im.classList.remove('owl-lazy', 'lazyImage'); im.classList.add('loaded'); im.style.opacity = '';
        });
        k.removeAttribute('style'); list.appendChild(k);
      });
      top.insertBefore(rail, top.firstChild); top.classList.add('y2-has-rail');
      d.documentElement.classList.add('y2-rail-on');
    }
    if (d.getElementById('ProductDetailMain')) setTimeout(buildRail, 300);
    // üst bar hep görünür: sayfa kaydırılınca küçülür (html'e y2-scrolled sınıfı eklenir)
    (function () {
      var root = d.documentElement, tick = false;
      function upd() { tick = false; root.classList.toggle('y2-scrolled', (window.pageYOffset || root.scrollTop || 0) > 24); }
      window.addEventListener('scroll', function () { if (!tick) { tick = true; (window.requestAnimationFrame || setTimeout)(upd); } }, { passive: true });
      upd();
    })();
    function guideSoon() { clearTimeout(guideT); guideT = setTimeout(function () { try { ensureGuide(); } catch (e) {} }, 200); }
    if (d.getElementById('ProductDetailMain') || d.querySelector('.ProductDetail')) { setTimeout(guideSoon, 900); setTimeout(guideSoon, 2500); }
    scan(d);
    if (window.MutationObserver) new MutationObserver(function (ms) {
      if (d.getElementById('divUrunEkSecenek') || d.getElementById('ProductDetailMain')) guideSoon();
      ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) { if (n.classList && n.classList.contains('productItem')) hoverImage(n); else scan(n); } }); });
    }).observe(d.body, { childList: true, subtree: true });
  });
})();
