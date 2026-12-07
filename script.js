/* ============================================================
   Before Monday — Landing Page etkileşimleri
   (telefon demosu, senaryolar, tema, dil, yıldızlar, e-posta)
   ============================================================ */

(function () {
  'use strict';

  // ---------- Ayarlar ----------
  // Örnek profil uygulamadaki varsayılanlarla aynı:
  // birikim 200.000 ₺ / günlük zorunlu gider 2.000 ₺ → 100 Güvenlik Günü
  var BASE_DAYS = 100;
  var SCALE_MAX = 365; // ölçek çubuğu uygulamadaki gibi 365 güne kadar

  // E-posta toplama: Netlify Forms üzerinden toplanır.
  // Formlar index.html'de data-netlify="true" ile işaretlidir ve
  // gönderimler Netlify panelindeki "waitlist" formunda birikir.
  // NETLIFY_FORMS=false yapılıp FORM_ENDPOINT'e bir URL (ör. Formspree)
  // yazılırsa bunun yerine o servise gönderilir.
  var NETLIFY_FORMS = true;
  var FORM_ENDPOINT = '';

  var REDUCED_MOTION = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Çeviriler ----------
  var I18N = {
    en: {
      title_tag: 'Before Monday — If your income stopped tomorrow, how many days would you last?',
      meta_desc: 'Before Monday is a financial decision simulator. It turns your money into Safety Days — the number of days you could survive if your income stopped — and shows how every decision changes that number. Now on the App Store for iPhone; Android coming soon.',
      nav_how: 'How it works',
      nav_features: 'Features',
      nav_app: 'The app',
      nav_story: 'Story',
      nav_game: 'Game',
      nav_cta: 'Download',
      eyebrow: 'YOUR FINANCIAL DECISION SIMULATOR',
      hero_l1: 'If your income stopped tomorrow,',
      hero_l2: '<span class="grad-text">how many days</span> would you last?',
      days_label: 'DAYS',
      hint: '👇 Pick a decision. Watch what it does to your future.',
      chip_phone: 'New phone',
      chip_car: 'Car down payment',
      chip_rent: 'Rent +40%',
      chip_save: 'Save ₺6,000/mo',
      chip_reset: 'Reset',
      sub: '<strong>Before Monday</strong> doesn’t track your spending — it shows your future. See <em>instantly</em> how many days every decision costs you, or earns you.',
      email_ph: 'your email',
      join_btn: 'Notify me for Android',
      form_note: 'On Android? Leave your email and we’ll tell you the day it lands on Google Play.',
      badge_soon: 'Coming soon',
      badge_ios: 'Download',
      cta_download: 'Download on the App Store',
      q1: 'Can I afford this phone?',
      q2: 'What if I lose my job?',
      q3: 'How many days does a rent hike cost me?',
      q4: 'How far does this debt set me back?',
      q5: 'When do I reach the safe zone?',
      cmp_tag_old: 'Other apps',
      cmp_old_h: '“Where did my money go?”',
      cmp_old_p: 'Categories, charts, past transactions… You look backwards, feel guilty, and nothing changes.',
      cmp_new_h: '“What happens if I do this?”',
      cmp_new_p: 'Make a decision, see its outcome. You look forward, get clarity, and take control.',
      how_eyebrow: 'HOW IT WORKS',
      how_title: 'See your future in 3 minutes',
      s1h: 'Enter your numbers',
      s1p: 'Income, rent, essentials, savings. No bank connection, no account. Takes 2 minutes.',
      s2h: 'Meet your Safety Days',
      s2p: 'One number tells you how long you’d last if your income stopped today: <strong class="grad-text">your number</strong>.',
      s3h: 'Simulate your decisions',
      s3p: 'A phone, a car, new debt? See the outcome before you buy: <strong>−34 days</strong> or <strong>+85 days</strong>?',
      shots_eyebrow: 'FROM THE APP',
      shots_title: 'No clutter. One number.',
      ph_text: 'Your screenshot',
      feat_eyebrow: 'FEATURES',
      feat_title: 'Not a budgeting app.<br/><span class="grad-text">A future simulator.</span>',
      f1h: 'Safety Days',
      f1p: 'Your financial resilience in a single number. No spreadsheets, no ratios, no clutter — just how many days you’d last.',
      f2h: 'Scenario simulation',
      f2p: 'Job loss, big purchase, rent hike, new debt… See the outcome of every scenario before you live it.',
      f3h: 'Your risk zone',
      f3p: 'Red, amber or green — always know where you stand and how far the safe zone is.',
      f4h: 'One next step',
      f4p: 'Not 10 tips. One clear step: “Save 500 a month, reach the safe zone in 6 months.”',
      f5h: 'No judgment',
      f5p: 'It never says “you spend too much.” It just tells the truth: “This decision takes you from 91 days to 62.”',
      f6h: 'Your data stays yours',
      f6p: 'No bank account linking. You enter your numbers, and they stay on your device.',
      final_h: 'What’s your number?',
      final_sub: 'Most people never find out. Be one of the first who do.',
      final_note: 'On Android? Leave your email — Google Play is next.',
      footer_privacy: 'Privacy',
      footer_support: 'Support',
      footer_tag: '© 2026 Before Monday. Not financial advice — financial clarity.',
      // Telefon demosu (metinler uygulamanın app_strings.dart dosyasıyla aynı)
      app_setup: 'Your numbers',
      app_income: 'Monthly income',
      app_rent: 'Rent',
      app_ess: 'Essentials',
      app_savings: 'Savings',
      app_calc: 'Calculating your Safety Days…',
      app_header: 'YOUR SAFETY DAYS',
      app_cap1: 'If your income stopped today, you could cover',
      app_cap2: 'essential expenses for this long.',
      sc0: 'start',
      sc30: 'critical',
      sc90: 'steady',
      sc180: 'strong',
      sc365: 'exceptional',
      zone_critical: 'CRITICAL',
      zone_vulnerable: 'VULNERABLE',
      zone_stable: 'STABLE',
      zone_resilient: 'RESILIENT',
      zone_antifragile: 'ANTIFRAGILE',
      sim_hint: 'Tap a decision below 👇',
      // JS mesajları
      delta_days: 'days',
      form_invalid: 'Please enter a valid email address. 🙏',
      form_saving: 'Saving…',
      form_success_note: 'You’re on the list! 🎉 We’ll email you when it lands on Google Play.',
      form_success_btn: 'Joined ✓',
      form_error: 'Something went wrong — please try again.'
    },
    tr: {
      title_tag: 'Before Monday — Gelirin yarın kesilse, kaç gün dayanırsın?',
      meta_desc: 'Before Monday bir finansal karar simülatörüdür. Paranı Güvenlik Günlerine — gelirin kesilse kaç gün dayanacağına — çevirir ve her kararın bu sayıyı nasıl değiştirdiğini gösterir. Şimdi App Store’da, Android yakında.',
      nav_how: 'Nasıl çalışır',
      nav_features: 'Özellikler',
      nav_app: 'Uygulama',
      nav_story: 'Hikâye',
      nav_game: 'Oyun',
      nav_cta: 'İndir',
      eyebrow: 'FİNANSAL KARAR SİMÜLATÖRÜN',
      hero_l1: 'Gelirin yarın kesilse,',
      hero_l2: '<span class="grad-text">kaç gün</span> ayakta kalırsın?',
      days_label: 'GÜN',
      hint: '👇 Bir karar seç, geleceğine ne yaptığını izle.',
      chip_phone: 'Yeni telefon',
      chip_car: 'Araba peşinatı',
      chip_rent: 'Kiraya %40 zam',
      chip_save: 'Ayda 6.000₺ biriktir',
      chip_reset: 'Sıfırla',
      sub: '<strong>Before Monday</strong> harcamalarını takip etmez — geleceğini gösterir. Her kararın sana kaç gün kazandırdığını ya da kaybettirdiğini <em>anında</em> gör.',
      email_ph: 'e-posta adresin',
      join_btn: 'Android için haber ver',
      form_note: 'Android mi kullanıyorsun? E-postanı bırak, Google Play’e geldiği gün haber verelim.',
      badge_soon: 'Yakında',
      badge_ios: 'İndir',
      cta_download: 'App Store’dan indir',
      q1: 'Bu telefonu alabilir miyim?',
      q2: 'İşimi kaybedersem ne olur?',
      q3: 'Kira zammı bana kaç güne mal olur?',
      q4: 'Bu borç beni ne kadar geriye atar?',
      q5: 'Güvenli bölgeye ne zaman ulaşırım?',
      cmp_tag_old: 'Diğer uygulamalar',
      cmp_old_h: '“Param nereye gitti?”',
      cmp_old_p: 'Kategoriler, grafikler, geçmiş harcamalar… Geriye bakarsın, suçlu hissedersin, hiçbir şey değişmez.',
      cmp_new_h: '“Bunu yaparsam ne olur?”',
      cmp_new_p: 'Kararını ver, sonucunu gör. Geleceğe bakarsın, netleşirsin, kontrolü eline alırsın.',
      how_eyebrow: 'NASIL ÇALIŞIR',
      how_title: '3 dakikada geleceğini gör',
      s1h: 'Rakamlarını gir',
      s1p: 'Gelir, kira, temel giderler, birikim. Banka bağlantısı yok, hesap açma yok. 2 dakika sürer.',
      s2h: 'Güvenlik Günlerini öğren',
      s2p: 'Gelirin bugün kesilse kaç gün dayanacağını tek bir sayı söyler: <strong class="grad-text">senin sayın</strong>.',
      s3h: 'Kararlarını simüle et',
      s3p: 'Telefon mu, araba mı, yeni borç mu? Almadan önce sonucunu gör: <strong>−34 gün</strong> mü, <strong>+85 gün</strong> mü?',
      shots_eyebrow: 'UYGULAMADAN',
      shots_title: 'Karmaşa yok. Tek bir sayı var.',
      ph_text: 'Ekran görüntün',
      feat_eyebrow: 'ÖZELLİKLER',
      feat_title: 'Bütçe uygulaması değil.<br/><span class="grad-text">Gelecek simülatörü.</span>',
      f1h: 'Güvenlik Günleri',
      f1p: 'Finansal dayanıklılığın tek bir sayıda. Excel yok, oran yok, karmaşa yok — sadece kaç gün dayanacağın.',
      f2h: 'Senaryo simülasyonu',
      f2p: 'İş kaybı, büyük alışveriş, kira zammı, yeni borç… Her senaryonun sonucunu yaşamadan önce gör.',
      f3h: 'Risk bölgen',
      f3p: 'Kırmızı, sarı ya da yeşil — nerede durduğunu ve güvenli bölgeye ne kadar kaldığını her an bil.',
      f4h: 'Tek adım öneri',
      f4p: '10 tavsiye değil, tek net adım: “Ayda 6.000₺ biriktir, 6 ayda güvenli bölgeye ulaş.”',
      f5h: 'Yargılamaz',
      f5p: '“Çok harcıyorsun” demez. Sadece gerçeği söyler: “Bu karar seni 91 günden 62 güne indirir.”',
      f6h: 'Verin sende kalır',
      f6p: 'Banka hesabı bağlamana gerek yok. Rakamlarını sen girersin, veriler cihazında kalır.',
      final_h: 'Senin sayın kaç?',
      final_sub: 'Çoğu insan bunu hiç öğrenemiyor. Sen ilk öğrenenlerden ol.',
      final_note: 'Android mi kullanıyorsun? E-postanı bırak, sıradaki Google Play.',
      footer_privacy: 'Gizlilik',
      footer_support: 'Destek',
      footer_tag: '© 2026 Before Monday. Finansal tavsiye değil — finansal netlik.',
      // Telefon demosu (uygulamanın app_strings.dart metinleriyle aynı)
      app_setup: 'Rakamların',
      app_income: 'Aylık gelir',
      app_rent: 'Kira',
      app_ess: 'Zorunlu giderler',
      app_savings: 'Birikim',
      app_calc: 'Güvenlik Günlerin hesaplanıyor…',
      app_header: 'GÜVENLİK GÜNÜN',
      app_cap1: 'Gelirin bugün sıfırlansa, zorunlu giderlerini',
      app_cap2: 'bu süre boyunca karşılayabilirsin.',
      sc0: 'başlangıç',
      sc30: 'kritik',
      sc90: 'dengeli',
      sc180: 'güçlü',
      sc365: 'istisnai',
      zone_critical: 'KRİTİK',
      zone_vulnerable: 'KIRILGAN',
      zone_stable: 'DENGELİ',
      zone_resilient: 'GÜÇLÜ',
      zone_antifragile: 'ANTİKIRILGAN',
      sim_hint: 'Aşağıdan bir karar seç 👇',
      // JS mesajları
      delta_days: 'gün',
      form_invalid: 'Geçerli bir e-posta adresi gir. 🙏',
      form_saving: 'Kaydediliyor…',
      form_success_note: 'Listedesin! 🎉 Google Play’e geldiğinde ilk sana haber vereceğiz.',
      form_success_btn: 'Katıldın ✓',
      form_error: 'Bir şeyler ters gitti, lütfen tekrar dene.'
    }
  };

  var lang = 'en';

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || '';
  }

  function formatMoney(n) {
    return lang === 'tr'
      ? n.toLocaleString('tr-TR') + ' ₺'
      : '₺' + n.toLocaleString('en-US');
  }

  // ---------- Bölgeler (uygulamadaki SafetyDaysCalculator ile aynı) ----------
  // Kritik → antikırılgan: kırmızı → turuncu → yeşil. İlk üçü iki temada da
  // aynı; yeşil uçtaki ikisi koyu temada açılıyor ki okunabilir kalsın.
  function zoneOf(days) {
    var light = document.documentElement.getAttribute('data-theme') === 'light';
    if (days < 30) return { key: 'critical', color: '#FF4D2E' };
    if (days < 90) return { key: 'vulnerable', color: '#FF8163' };
    if (days < 180) return { key: 'stable', color: '#FF8A3D' };
    if (days < 365) return { key: 'resilient', color: light ? '#2E7D5B' : '#4FB489' };
    return { key: 'antifragile', color: light ? '#1F6B54' : '#2E7D5B' };
  }

  function hexToRgba(hex, alpha) {
    var v = parseInt(hex.slice(1), 16);
    return 'rgba(' + (v >> 16) + ',' + ((v >> 8) & 255) + ',' + (v & 255) + ',' + alpha + ')';
  }

  function easeOutExpo(p) {
    return p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
  }

  // ---------- Telefon demosu: öğeler ----------
  var counterEl = document.getElementById('dayCounter');
  var unitEl = document.getElementById('hpUnit');
  var zoneDotEl = document.getElementById('hpZoneDot');
  var zoneLabelEl = document.getElementById('hpZoneLabel');
  var fillEl = document.getElementById('hpFill');
  var markerEl = document.getElementById('hpMarker');
  var simEl = document.getElementById('hpSim');
  var glowEl = document.getElementById('gaugeGlow');
  var setupEl = document.getElementById('hpSetup');
  var mainEl = document.getElementById('hpMain');

  var currentDays = 0;
  var animFrame = null;
  var activeChip = null;
  var introDone = false;

  function applyZone(days) {
    var zone = zoneOf(days);
    var c = zone.color;
    unitEl.style.color = c;
    zoneDotEl.style.background = c;
    zoneDotEl.style.boxShadow = '0 0 10px 2px ' + hexToRgba(c, 0.45);
    zoneLabelEl.style.color = c;
    zoneLabelEl.textContent = t('zone_' + zone.key);
    markerEl.style.setProperty('background', c);
    fillEl.style.background = 'linear-gradient(90deg, #FF4D2E, ' + c + ')';
    glowEl.style.background = 'radial-gradient(circle, ' + hexToRgba(c, 0.22) + ', transparent 66%)';
  }

  function setScale(days) {
    var pct = Math.min(days / SCALE_MAX, 1) * 100;
    fillEl.style.width = pct + '%';
    markerEl.style.left = pct + '%';
  }

  function animateTo(target, duration) {
    if (animFrame) cancelAnimationFrame(animFrame);
    var from = currentDays;
    var start = null;

    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var value = Math.round(from + (target - from) * easeOutExpo(p));
      counterEl.textContent = String(value);
      applyZone(value);
      if (p < 1) {
        animFrame = requestAnimationFrame(tick);
      } else {
        currentDays = target;
      }
    }

    setScale(target);
    animFrame = requestAnimationFrame(tick);
    // Gizli sekmede rAF çalışmazsa son değer yine de yerine otursun
    setTimeout(function () {
      if (currentDays !== target) {
        currentDays = target;
        counterEl.textContent = String(target);
        applyZone(target);
      }
    }, duration + 400);
  }

  function renderSim() {
    if (!activeChip) {
      simEl.classList.remove('active');
      simEl.innerHTML = '<span class="hp-sim-hint">' + t('sim_hint') + '</span>';
      return;
    }
    var delta = parseInt(activeChip.dataset.delta, 10);
    var target = BASE_DAYS + delta;
    var label = activeChip.querySelector('span').textContent;
    var emoji = activeChip.dataset.emoji;
    var sign = delta > 0 ? '+' : '−';
    simEl.classList.add('active');
    simEl.innerHTML =
      '<span class="hp-sim-emoji">' + emoji + '</span>' +
      '<span class="hp-sim-body"><b>' + label + '</b>' +
      '<span class="hp-sim-nums">' + BASE_DAYS + ' → ' + target + '</span></span>' +
      '<span class="hp-pill ' + (delta > 0 ? 'pos' : 'neg') + '">' +
      sign + Math.abs(delta) + ' ' + t('delta_days') + '</span>';
  }

  // ---------- Açılış dizisi: rakamlar girilir → hesaplanır → sonuç ----------
  var moneyRows = Array.prototype.slice.call(document.querySelectorAll('.hp-row'));

  function countMoney(el, duration) {
    var target = parseInt(el.dataset.amount, 10);
    var start = null;

    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      el.textContent = formatMoney(Math.round(target * easeOutExpo(p)));
      if (p < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
    setTimeout(function () { el.textContent = formatMoney(target); }, duration + 200);
  }

  function finishIntro(skipCount) {
    if (introDone) return;
    introDone = true;
    setupEl.classList.add('is-hidden');
    mainEl.classList.remove('is-hidden');
    if (skipCount) {
      currentDays = BASE_DAYS;
      counterEl.textContent = String(BASE_DAYS);
      applyZone(BASE_DAYS);
      setScale(BASE_DAYS);
    } else {
      animateTo(BASE_DAYS, 1600);
    }
  }

  function runIntro() {
    if (REDUCED_MOTION) {
      finishIntro(true);
      return;
    }
    moneyRows.forEach(function (row, i) {
      setTimeout(function () {
        row.classList.add('on');
        countMoney(row.querySelector('.hp-val'), 550);
      }, 500 + i * 420);
    });
    var calcAt = 500 + moneyRows.length * 420 + 200;
    setTimeout(function () { setupEl.classList.add('calc'); }, calcAt);
    setTimeout(function () { finishIntro(false); }, calcAt + 1350);
  }

  window.addEventListener('load', runIntro);
  // Sekme arka planda açıldıysa bile demo 6 sn içinde sonuca ulaşsın
  setTimeout(function () { finishIntro(true); }, 6000);

  // ---------- Senaryo çipleri ----------
  var chips = document.querySelectorAll('.chip');

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      if (!introDone) finishIntro(true);
      chips.forEach(function (c) { c.classList.remove('active'); });

      if (chip.dataset.reset) {
        activeChip = null;
        animateTo(BASE_DAYS, 900);
        renderSim();
        return;
      }

      chip.classList.add('active');
      activeChip = chip;
      animateTo(BASE_DAYS + parseInt(chip.dataset.delta, 10), 900);
      renderSim();
    });
  });

  // ---------- Dil ----------
  function applyLang(next) {
    lang = I18N[next] ? next : 'en';
    document.documentElement.lang = lang;
    document.title = t('title_tag');
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta_desc'));

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n'));
      if (val) el.innerHTML = val;
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-ph'));
      if (val) el.setAttribute('placeholder', val);
    });

    // Para değerleri ve dinamik telefon içerikleri yeni dile göre tazelenir
    moneyRows.forEach(function (row) {
      var val = row.querySelector('.hp-val');
      if (introDone || row.classList.contains('on')) {
        val.textContent = formatMoney(parseInt(val.dataset.amount, 10));
      }
    });
    applyZone(currentDays || BASE_DAYS);
    renderSim();

    var langBtn = document.getElementById('langToggle');
    if (langBtn) langBtn.textContent = lang === 'en' ? 'TR' : 'EN';

    try { localStorage.setItem('bm_lang', lang); } catch (e) {}
  }

  // ---------- Tema ----------
  function applyTheme(next) {
    var theme = next === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    var meta = document.getElementById('metaTheme');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#FDF6F0' : '#140C09');
    try { localStorage.setItem('bm_theme', theme); } catch (e) {}
  }

  // ---------- Yıldızlar (koyu tema; şafakta sönen yıldızlar) ----------
  (function makeStars() {
    var wrap = document.getElementById('stars');
    if (!wrap) return;
    var count = 46;
    var html = '';
    for (var i = 0; i < count; i++) {
      var size = (Math.random() * 2 + 1).toFixed(1);
      html += '<span class="star" style="' +
        'left:' + (Math.random() * 100).toFixed(2) + '%;' +
        'top:' + (Math.random() * 55).toFixed(2) + '%;' +
        'width:' + size + 'px;height:' + size + 'px;' +
        '--tw:' + (Math.random() * 4 + 2.5).toFixed(1) + 's;' +
        '--td:' + (Math.random() * 5).toFixed(1) + 's;' +
        '--to:' + (Math.random() * 0.5 + 0.25).toFixed(2) + ';' +
        '"></span>';
    }
    wrap.innerHTML = html;
  })();

  // ---------- Scroll reveal ----------
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(function (el) {
    observer.observe(el);
  });

  // ---------- E-posta formları ----------
  function bindForm(formId, noteId) {
    var form = document.getElementById(formId);
    var note = document.getElementById(noteId);
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var input = form.querySelector('input[type="email"]');
      var email = (input.value || '').trim();

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        note.textContent = t('form_invalid');
        note.className = 'form-note';
        input.focus();
        return;
      }

      var button = form.querySelector('button');
      button.disabled = true;
      button.textContent = t('form_saving');

      function success() {
        form.classList.add('success');
        note.textContent = t('form_success_note');
        note.className = 'form-note success';
        button.textContent = t('form_success_btn');
        input.disabled = true;
      }

      function failure() {
        button.disabled = false;
        button.textContent = t('join_btn');
        note.textContent = t('form_error');
        note.className = 'form-note';
      }

      if (NETLIFY_FORMS) {
        // Netlify Forms: form verisini URL-encoded olarak site köküne POST et.
        var formName = form.getAttribute('name') || 'waitlist';
        var params = new URLSearchParams();
        params.append('form-name', formName);
        params.append('email', email);
        params.append('lang', lang);
        fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: params.toString()
        })
          .then(function (res) { return res.ok ? success() : failure(); })
          .catch(failure);
      } else if (FORM_ENDPOINT) {
        fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ email: email, lang: lang })
        })
          .then(function (res) { return res.ok ? success() : failure(); })
          .catch(failure);
      } else {
        // Demo modu: endpoint tanımlanana kadar adresleri tarayıcıda saklar.
        try {
          var saved = JSON.parse(localStorage.getItem('bm_waitlist') || '[]');
          if (saved.indexOf(email) === -1) saved.push(email);
          localStorage.setItem('bm_waitlist', JSON.stringify(saved));
        } catch (err) { /* localStorage kapalıysa sorun değil */ }
        setTimeout(success, 500);
      }
    });
  }

  bindForm('emailForm', 'formNote');
  bindForm('emailForm2', 'formNote2');

  // ---------- Başlangıç durumu ----------
  // Dil: ?lang= parametresi > kayıtlı tercih > tarayıcı dili > EN
  var urlLang = new URLSearchParams(location.search).get('lang');
  var savedLang = null;
  try { savedLang = localStorage.getItem('bm_lang'); } catch (e) {}
  var browserLang = (navigator.language || '').toLowerCase().indexOf('tr') === 0 ? 'tr' : null;
  applyLang(urlLang || savedLang || browserLang || 'en');

  // Tema: kayıtlı tercih > koyu (marka varsayılanı)
  var savedTheme = null;
  try { savedTheme = localStorage.getItem('bm_theme'); } catch (e) {}
  applyTheme(savedTheme || 'dark');

  // ---------- Düğmeler ----------
  document.getElementById('langToggle').addEventListener('click', function () {
    applyLang(lang === 'en' ? 'tr' : 'en');
  });

  document.getElementById('themeToggle').addEventListener('click', function () {
    var current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'light' ? 'dark' : 'light');
    // Yeşil uçtaki iki bölgenin rengi temaya bağlı, tazelenmeli
    if (introDone) applyZone(currentDays);
  });
})();
