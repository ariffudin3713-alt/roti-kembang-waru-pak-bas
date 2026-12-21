(() => {
  'use strict';

  /* ---------- 1. FLOATING NAVIGATION, SCROLLSPY & FLOATING ORDER SHORTCUT ---------- */
  const topNav = document.getElementById('top-nav');
  const scrollProgress = document.getElementById('scroll-progress');
  const navToggle = document.querySelector('.top-nav__toggle');
  const navList = document.getElementById('nav-daftar');
  const navLinks = [...document.querySelectorAll('.top-nav__link')];
  const floatOrder = document.getElementById('float-order');
  const floatOrderLabel = document.getElementById('float-order-label');
  const floatOrderBadge = document.getElementById('float-order-badge');
  const footerEl = document.querySelector('.footer');
  const orderBoxEl = document.querySelector('.order-box');

  function closeMobileNav() {
    if (!navList || !navToggle) return;
    navList.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.textContent = 'Menu';
  }

  if (navToggle && navList) {
    navToggle.addEventListener('click', () => {
      const open = navList.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.textContent = open ? 'Tutup' : 'Menu';
    });

    navList.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileNav);
    });

    document.addEventListener('click', (e) => {
      if (navList.classList.contains('is-open') && topNav && !topNav.contains(e.target)) {
        closeMobileNav();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navList.classList.contains('is-open')) {
        closeMobileNav();
        navToggle.focus();
      }
    });
  }

  const trackedSections = navLinks
    .map((link) => {
      const id = (link.getAttribute('href') || '').replace('#', '');
      const el = id ? document.getElementById(id) : null;
      return el ? { link, el } : null;
    })
    .filter(Boolean);

  function syncFloatingChrome() {
    const vh = window.innerHeight;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

    if (scrollProgress) {
      scrollProgress.style.setProperty('--scroll-p', progress.toFixed(4));
    }

    if (footerEl) {
      const fRect = footerEl.getBoundingClientRect();
      const topOnGold = fRect.top <= 44 && fRect.bottom > 20;
      if (topNav) {
        topNav.classList.toggle('is-on-gold', topOnGold);
      }
      if (scrollProgress) {
        scrollProgress.classList.toggle('is-on-gold', fRect.top <= 6 && fRect.bottom > 0);
      }
      if (floatOrder) {
        floatOrder.classList.toggle('is-on-gold', fRect.top <= vh - 20);
      }
    }

    if (floatOrder && orderBoxEl) {
      const oRect = orderBoxEl.getBoundingClientRect();
      const insideOrder = oRect.top < vh * 0.68 && oRect.bottom > vh * 0.32;
      floatOrder.classList.toggle('is-at-target', insideOrder);
    }

    const probeY = vh * 0.32;
    let activeLink = null;
    for (const item of trackedSections) {
      const rect = item.el.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > 80) {
        activeLink = item.link;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('is-current', link === activeLink);
    });
  }

  window.addEventListener('scroll', syncFloatingChrome, { passive: true });
  window.addEventListener('resize', syncFloatingChrome, { passive: true });
  syncFloatingChrome();

  /* ---------- 2. SCROLL REVEAL, INK-FILL, STAT COUNT-UP & MAP DRAW ---------- */
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const revealEls = [...document.querySelectorAll('[data-reveal], [data-craft-copy]')];

  document.querySelectorAll('section').forEach((sec) => {
    const items = [...sec.querySelectorAll('[data-reveal]')];
    items.forEach((el, i) => {
      const delay = Math.min(i, 4) * 75;
      el.style.setProperty('--reveal-delay', `${delay}ms`);
    });
  });

  if (CSS.supports('animation-timeline: view()') && !reducedMotion.matches) {
    document.querySelectorAll('[data-fill]').forEach((el) => {
      const words = el.textContent.trim().split(/\s+/);
      el.textContent = '';
      words.forEach((word, i) => {
        const span = document.createElement('span');
        span.textContent = word;
        el.append(span, i < words.length - 1 ? ' ' : '');
      });
      el.classList.add('is-filling');
    });
  }

  function animateStatValue(el) {
    if (el.dataset.counted === '1') return;
    el.dataset.counted = '1';
    const to = Number(el.dataset.countTo || 0);
    const from = Number(el.dataset.countFrom || 0);
    const prefix = el.dataset.countPrefix || '';
    const suffix = el.dataset.countSuffix || '';
    const useIdFmt = el.dataset.countFormat === 'id';
    const fmt = (n) => (useIdFmt ? new Intl.NumberFormat('id-ID').format(n) : String(n));
    const start = performance.now();
    const duration = 950;

    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(from + (to - from) * eased);
      el.textContent = `${prefix}${fmt(val)}${suffix}`;
      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = `${prefix}${fmt(to)}${suffix}`;
      }
    }
    requestAnimationFrame(tick);
  }

  const statVals = [...document.querySelectorAll('[data-count-to]')];
  const kotagedeMap = document.getElementById('kotagede-map');

  function sweepReveals() {
    const cutoff = window.innerHeight + 120;
    for (const el of revealEls) {
      if (!el.classList.contains('is-in') && el.getBoundingClientRect().top <= cutoff) {
        el.classList.add('is-in');
      }
    }
  }

  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px 200px 0px', threshold: 0.01 }
    );
    revealEls.forEach((el) => io.observe(el));

    if (statVals.length) {
      const statIo = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              animateStatValue(entry.target);
              statIo.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.35 }
      );
      statVals.forEach((el) => statIo.observe(el));
    }

    if (kotagedeMap) {
      const mapIo = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              kotagedeMap.classList.add('is-drawn');
              mapIo.unobserve(kotagedeMap);
            }
          }
        },
        { threshold: 0.25 }
      );
      mapIo.observe(kotagedeMap);
    }

    window.addEventListener('scroll', sweepReveals, { passive: true });
    sweepReveals();
    window.setTimeout(() => {
      revealEls.forEach((el) => el.classList.add('is-in'));
      if (kotagedeMap) kotagedeMap.classList.add('is-drawn');
    }, 1800);
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
    if (kotagedeMap) kotagedeMap.classList.add('is-drawn');
  }

  /* ---------- 3. INTERACTIVE 8-PETAL ASTA BRATA EXPLORER ---------- */
  const ASTA_BRATA = [
    {
      id: 'bumi',
      nama: 'Bumi',
      jawa: 'Bantala · Murah hati dan gemar berbagi',
      makna:
        'Seperti tanah yang menumbuhkan apa saja yang ditanam, kelopak Bumi mengingatkan kita untuk jujur dan suka berbagi. Sepotong roti hangat di meja tamu selalu jadi pembuka obrolan yang akrab.'
    },
    {
      id: 'air',
      nama: 'Air',
      jawa: 'Tirta · Tenang, jernih, dan rendah hati',
      makna:
        'Tetap tenang dan berpikiran jernih saat menghadapi masalah. Air selalu mengalir pelan mencari jalan keluar sambil menyejukkan sekelilingnya tanpa perlu gaduh.'
    },
    {
      id: 'angin',
      nama: 'Angin',
      jawa: 'Maruta · Hadir merata dan mudah memaafkan',
      makna:
        'Menyapa setiap sudut tanpa membeda-bedakan siapa pun. Buat Pak Bas, sikap yang baik itu peka terhadap sekitar dan mau turun langsung menyapa tetangga.'
    },
    {
      id: 'api',
      nama: 'Api',
      jawa: 'Agni · Tegas dan tahan menghadapi ujian',
      makna:
        'Melihat kesulitan sebagai bara yang mematangkan diri. Persis seperti arang di atas dan bawah oven besi yang mengubah adonan sederhana menjadi roti harum.'
    },
    {
      id: 'matahari',
      nama: 'Matahari',
      jawa: 'Surya · Memberi terang dan semangat baru',
      makna:
        'Jadi sumber harapan bagi orang yang sedang butuh dukungan, memberi energi dengan sabar dan konsisten tanpa terburu-buru.'
    },
    {
      id: 'bulan',
      nama: 'Bulan',
      jawa: 'Candra · Teduh, lembut, dan menenangkan',
      makna:
        'Hadir membawa rasa teduh di tengah malam. Mengingatkan kita untuk bertutur kata hangat, sabar, dan menjaga suasana damai bersama keluarga.'
    },
    {
      id: 'bintang',
      nama: 'Bintang',
      jawa: 'Kartika · Teguh pendirian dan jadi penunjuk arah',
      makna:
        'Punya prinsip kuat yang tidak gampang goyah oleh tren sesaat. Sama seperti dapur Kampung Bumen yang tetap setia pada satu resep asli sejak 1983.'
    },
    {
      id: 'langit',
      nama: 'Langit',
      jawa: 'Akasa · Lapang dada dan mengayomi semua',
      makna:
        'Keluasan hati untuk menerima perbedaan serta merangkul sesama tanpa pilih kasih, menutup lingkaran delapan kelopak Roti Kembang Waru.'
    }
  ];

  const petalsGroup = document.getElementById('octofoil-petals');
  const octofoilPointer = document.getElementById('octofoil-pointer');
  const rotiOctofoilImg = document.getElementById('roti-octofoil-img');
  const petalBtns = [...document.querySelectorAll('.petal-nav__btn')];
  const filosofiSection = document.getElementById('filosofi');
  const filosofiPanel = document.getElementById('panel-filosofi');
  const filosofiKonten = document.getElementById('filosofi-konten');
  const filosofiProgress = document.getElementById('filosofi-progress');
  const filosofiUrutan = document.getElementById('filosofi-urutan');
  const filosofiNama = document.getElementById('filosofi-nama');
  const filosofiJawa = document.getElementById('filosofi-jawa');
  const filosofiMakna = document.getElementById('filosofi-makna');
  const btnPrevPetal = document.getElementById('btn-kelopak-prev');
  const btnNextPetal = document.getElementById('btn-kelopak-next');

  const TOUR_INTERVAL_MS = 4400;
  const MANUAL_PAUSE_MS = 6500;
  let activePetal = 0;
  let cumulativeStep = 0;
  let tourTimer = null;
  let resumeTimer = null;
  let swapTimer = null;
  let isPointerInside = false;

  function buildPetalPath(index) {
    const cx = 250;
    const cy = 250;
    const step = (Math.PI * 2) / 8;
    const centerAngle = -Math.PI / 2 + index * step;
    const a1 = centerAngle - step / 2 + 0.035;
    const a2 = centerAngle + step / 2 - 0.035;
    const rInner = 132;
    const rShoulder = 192;
    const rTip = 244;

    const x1 = cx + rInner * Math.cos(a1);
    const y1 = cy + rInner * Math.sin(a1);
    const sx1 = cx + rShoulder * Math.cos(a1);
    const sy1 = cy + rShoulder * Math.sin(a1);

    const c1Angle = centerAngle - step * 0.28;
    const c2Angle = centerAngle + step * 0.28;
    const cx1 = cx + rTip * Math.cos(c1Angle);
    const cy1 = cy + rTip * Math.sin(c1Angle);
    const cx2 = cx + rTip * Math.cos(c2Angle);
    const cy2 = cy + rTip * Math.sin(c2Angle);

    const sx2 = cx + rShoulder * Math.cos(a2);
    const sy2 = cy + rShoulder * Math.sin(a2);
    const x2 = cx + rInner * Math.cos(a2);
    const y2 = cy + rInner * Math.sin(a2);

    const labelR = 186;
    const lx = cx + labelR * Math.cos(centerAngle);
    const ly = cy + labelR * Math.sin(centerAngle);

    const d = [
      `M ${x1.toFixed(1)} ${y1.toFixed(1)}`,
      `L ${sx1.toFixed(1)} ${sy1.toFixed(1)}`,
      `C ${cx1.toFixed(1)} ${cy1.toFixed(1)}, ${cx2.toFixed(1)} ${cy2.toFixed(1)}, ${sx2.toFixed(1)} ${sy2.toFixed(1)}`,
      `L ${x2.toFixed(1)} ${y2.toFixed(1)}`,
      `A ${rInner} ${rInner} 0 0 0 ${x1.toFixed(1)} ${y1.toFixed(1)}`,
      'Z'
    ].join(' ');

    return { d, lx, ly };
  }

  function renderOctofoil() {
    if (!petalsGroup) return;
    petalsGroup.innerHTML = '';

    ASTA_BRATA.forEach((item, idx) => {
      const { d, lx, ly } = buildPetalPath(idx);
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', d);
      path.setAttribute('class', `octofoil__wedge${idx === activePetal ? ' is-active' : ''}`);
      path.setAttribute('role', 'button');
      path.setAttribute('tabindex', '0');
      path.setAttribute('aria-label', `Kelopak ${item.nama}`);
      path.dataset.petal = String(idx);

      path.addEventListener('click', () => {
        handleManualPetal(idx);
      });

      path.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleManualPetal(idx);
        }
      });

      const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      label.setAttribute('x', lx.toFixed(1));
      label.setAttribute('y', ly.toFixed(1));
      label.setAttribute('class', `octofoil__label${idx === activePetal ? ' is-active' : ''}`);
      label.textContent = item.nama;

      petalsGroup.append(path, label);
    });
  }

  function restartProgressBar() {
    if (!filosofiProgress) return;
    filosofiProgress.classList.remove('is-running', 'is-paused');
    if (tourTimer && !reducedMotion.matches) {
      void filosofiProgress.offsetWidth;
      filosofiProgress.classList.add('is-running');
      if (isPointerInside) {
        filosofiProgress.classList.add('is-paused');
      }
    }
  }

  function applyFilosofiText(data) {
    if (!filosofiPanel || !filosofiNama || !filosofiJawa || !filosofiMakna) return;
    filosofiPanel.setAttribute('aria-labelledby', `tab-${data.id}`);
    if (filosofiUrutan) {
      filosofiUrutan.textContent = `Kelopak ${activePetal + 1} dari ${ASTA_BRATA.length}`;
    }
    filosofiNama.textContent = data.nama;
    filosofiJawa.textContent = data.jawa;
    filosofiMakna.textContent = data.makna;
  }

  function selectPetal(index, opts = {}) {
    const total = ASTA_BRATA.length;
    const nextIndex = ((index % total) + total) % total;
    const prevIndex = activePetal;

    if (opts.forward) {
      cumulativeStep += 1;
    } else if (opts.backward) {
      cumulativeStep -= 1;
    } else if (nextIndex !== prevIndex) {
      let delta = nextIndex - prevIndex;
      if (delta > total / 2) delta -= total;
      if (delta < -total / 2) delta += total;
      cumulativeStep += delta;
    }

    activePetal = nextIndex;
    const data = ASTA_BRATA[activePetal];
    const deg = cumulativeStep * 45;

    if (octofoilPointer) {
      octofoilPointer.style.setProperty('--pointer-deg', `${deg}deg`);
    }
    if (rotiOctofoilImg) {
      rotiOctofoilImg.style.setProperty('--bread-rot', `${deg}deg`);
    }

    petalBtns.forEach((btn, idx) => {
      const selected = idx === activePetal;
      btn.classList.toggle('is-active', selected);
      btn.setAttribute('aria-selected', String(selected));
    });

    if (petalsGroup) {
      petalsGroup.querySelectorAll('.octofoil__wedge').forEach((w, idx) => {
        w.classList.toggle('is-active', idx === activePetal);
      });
      petalsGroup.querySelectorAll('.octofoil__label').forEach((l, idx) => {
        l.classList.toggle('is-active', idx === activePetal);
      });
    }

    if (swapTimer) {
      clearTimeout(swapTimer);
      swapTimer = null;
    }

    if (filosofiKonten && !reducedMotion.matches && nextIndex !== prevIndex) {
      const enterClass = opts.backward ? 'is-entering-prev' : 'is-entering-next';
      filosofiKonten.classList.remove('is-entering', 'is-entering-next', 'is-entering-prev');
      filosofiKonten.classList.add('is-leaving');
      swapTimer = window.setTimeout(() => {
        applyFilosofiText(data);
        filosofiKonten.classList.remove('is-leaving');
        filosofiKonten.classList.add(enterClass);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            filosofiKonten.classList.remove(enterClass);
          });
        });
      }, 175);
    } else {
      applyFilosofiText(data);
    }

    if (tourTimer) {
      restartProgressBar();
    }
  }

  function clearAutoTimers() {
    if (tourTimer) {
      clearInterval(tourTimer);
      tourTimer = null;
    }
    if (resumeTimer) {
      clearTimeout(resumeTimer);
      resumeTimer = null;
    }
  }

  function startAutoTour() {
    if (reducedMotion.matches) return;
    clearAutoTimers();
    tourTimer = setInterval(() => {
      if (!isPointerInside && !document.hidden) {
        selectPetal(activePetal + 1, { forward: true });
      }
    }, TOUR_INTERVAL_MS);
    restartProgressBar();
  }

  function handleManualPetal(targetIndex, opts = {}) {
    clearAutoTimers();
    if (filosofiProgress) {
      filosofiProgress.classList.remove('is-running', 'is-paused');
    }
    selectPetal(targetIndex, opts);
    if (!reducedMotion.matches) {
      resumeTimer = window.setTimeout(() => {
        startAutoTour();
      }, MANUAL_PAUSE_MS);
    }
  }

  petalBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      handleManualPetal(Number(btn.dataset.petal || 0));
    });
  });

  if (btnPrevPetal) {
    btnPrevPetal.addEventListener('click', () => {
      handleManualPetal(activePetal - 1, { backward: true });
    });
  }

  if (btnNextPetal) {
    btnNextPetal.addEventListener('click', () => {
      handleManualPetal(activePetal + 1, { forward: true });
    });
  }

  if (filosofiSection) {
    const pauseHover = () => {
      isPointerInside = true;
      if (filosofiProgress) filosofiProgress.classList.add('is-paused');
    };
    const resumeHover = () => {
      isPointerInside = false;
      if (filosofiProgress) filosofiProgress.classList.remove('is-paused');
    };
    const stageEl = filosofiSection.querySelector('.showcase__stage');
    const navEl = filosofiSection.querySelector('.petal-nav');
    [stageEl, navEl].forEach((el) => {
      if (!el) return;
      el.addEventListener('pointerenter', pauseHover);
      el.addEventListener('pointerleave', resumeHover);
    });
  }

  renderOctofoil();
  startAutoTour();

  /* ---------- 3B. CHARCOAL KITCHEN STAGE TABS & DESKTOP SCROLL SYNC ---------- */
  const craftTabBtns = [...document.querySelectorAll('[data-craft-tab]')];
  const craftPanels = [...document.querySelectorAll('[data-craft-panel]')];

  function selectCraftStage(stageKey, opts = {}) {
    craftTabBtns.forEach((btn) => {
      const active = btn.dataset.craftTab === stageKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    craftPanels.forEach((panel) => {
      const active = panel.dataset.craftPanel === stageKey;
      panel.classList.toggle('is-active', active);
      if (active) {
        panel.querySelectorAll('[data-reveal], [data-craft-copy]').forEach((el) => el.classList.add('is-in'));
        if (opts.animate && !reducedMotion.matches && window.innerWidth <= 720) {
          panel.classList.remove('is-entering-tab');
          void panel.offsetWidth;
          panel.classList.add('is-entering-tab');
        }
      }
    });

    if (opts.scrollTarget) {
      if (window.innerWidth <= 720) {
        const dapurSec = document.getElementById('dapur');
        if (dapurSec) {
          dapurSec.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
        }
      } else {
        const targetPanel = craftPanels.find((p) => p.dataset.craftPanel === stageKey);
        if (targetPanel) {
          targetPanel.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'center' });
        }
      }
    }
  }

  craftTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.craftTab || 'adon';
      selectCraftStage(key, {
        animate: true,
        scrollTarget: window.innerWidth > 720
      });
    });
  });

  document.querySelectorAll('[data-craft-goto]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectCraftStage(btn.dataset.craftGoto || 'adon', { animate: true, scrollTarget: true });
    });
  });

  if ('IntersectionObserver' in window && craftPanels.length) {
    const craftStageIo = new IntersectionObserver(
      (entries) => {
        if (window.innerWidth <= 720) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const key = entry.target.dataset.craftPanel;
            if (key) {
              craftTabBtns.forEach((btn) => {
                const active = btn.dataset.craftTab === key;
                btn.classList.toggle('is-active', active);
                btn.setAttribute('aria-selected', String(active));
              });
            }
          }
        }
      },
      { rootMargin: '-38% 0px -38% 0px', threshold: 0.05 }
    );
    craftPanels.forEach((panel) => craftStageIo.observe(panel));
  }

  /* ---------- 4. INTERACTIVE PRE-ORDER CALCULATOR & SELLER CONTACT ---------- */
  const PACKAGES = [
    { id: 'satuan', nama: 'Satuan Hangat Tungku', biji: 1, harga: 2500 },
    { id: 'kotak10', nama: 'Kotak Oleh-Oleh Isi 10', biji: 10, harga: 25000 },
    { id: 'kotak20', nama: 'Kotak Keluarga Isi 20', biji: 20, harga: 50000 },
    { id: 'besek16', nama: 'Besek Bambu Tradisi Isi 16', biji: 16, harga: 45000 },
    { id: 'kenduri50', nama: 'Paket Kenduri 50 Buah', biji: 50, harga: 120000 },
    { id: 'hajatan100', nama: 'Paket Hajatan Adat 100 Buah', biji: 100, harga: 235000 }
  ];

  const qtyState = {
    satuan: 0,
    kotak10: 1,
    kotak20: 0,
    besek16: 0,
    kenduri50: 0,
    hajatan100: 0
  };

  const orderRowsEl = document.getElementById('order-rows');
  const sumBijiEl = document.getElementById('sum-biji');
  const sumSaranEl = document.getElementById('sum-saran');
  const sumAwetEl = document.getElementById('sum-awet');
  const sumHargaEl = document.getElementById('sum-harga');
  const inputNama = document.getElementById('input-nama');
  const inputTanggal = document.getElementById('input-tanggal');
  const inputMetode = document.getElementById('input-metode');
  const inputCatatan = document.getElementById('input-catatan');
  const previewPesan = document.getElementById('preview-pesan');
  const inputWaTujuan = document.getElementById('input-wa-tujuan');
  const orderForm = document.getElementById('form-preorder');
  const btnSalinIg = document.getElementById('btn-salin-ig');
  const resetPesananBtn = document.getElementById('reset-pesanan');
  const feedbackEl = document.getElementById('order-feedback');

  const rupiahFmt = new Intl.NumberFormat('id-ID');
  const tanggalFmt = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  function formatRupiah(num) {
    return `Rp${rupiahFmt.format(num)}`;
  }

  function setDefaultDate() {
    if (!inputTanggal) return;
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    inputTanggal.value = `${yyyy}-${mm}-${dd}`;
  }

  function renderOrderRows() {
    if (!orderRowsEl) return;
    orderRowsEl.innerHTML = '';

    PACKAGES.forEach((pkg) => {
      const row = document.createElement('div');
      row.className = 'qty-row';

      const info = document.createElement('div');
      info.className = 'qty-row__info';
      const title = document.createElement('span');
      title.className = 'qty-row__name';
      title.textContent = pkg.nama;
      const sub = document.createElement('span');
      sub.className = 'qty-row__sub nums';
      sub.textContent = `${formatRupiah(pkg.harga)} · ${pkg.biji} buah`;
      info.append(title, sub);

      const ctrl = document.createElement('div');
      ctrl.className = 'qty-row__ctrl';

      const minus = document.createElement('button');
      minus.type = 'button';
      minus.className = 'qty-btn';
      minus.setAttribute('aria-label', `Kurangi ${pkg.nama}`);
      minus.textContent = '−';
      minus.addEventListener('click', () => {
        qtyState[pkg.id] = Math.max(0, (qtyState[pkg.id] || 0) - 1);
        updateOrderUI();
      });

      const val = document.createElement('span');
      val.className = 'qty-val nums';
      val.dataset.qtyFor = pkg.id;
      val.textContent = String(qtyState[pkg.id] || 0);

      const plus = document.createElement('button');
      plus.type = 'button';
      plus.className = 'qty-btn';
      plus.setAttribute('aria-label', `Tambah ${pkg.nama}`);
      plus.textContent = '+';
      plus.addEventListener('click', () => {
        qtyState[pkg.id] = (qtyState[pkg.id] || 0) + 1;
        updateOrderUI();
      });

      ctrl.append(minus, val, plus);
      row.append(info, ctrl);
      orderRowsEl.append(row);
    });
  }

  function buildOrderMessage(totals) {
    const nama = (inputNama && inputNama.value.trim()) || 'Pelanggan';
    const metode = (inputMetode && inputMetode.value) || 'Ambil di Dapur Gang Bumen';
    const catatan = (inputCatatan && inputCatatan.value.trim()) || '-';

    let tglTeks = 'Menyesuaikan jadwal dapur';
    if (inputTanggal && inputTanggal.value) {
      const parsed = new Date(`${inputTanggal.value}T08:00:00`);
      if (!Number.isNaN(parsed.getTime())) {
        tglTeks = tanggalFmt.format(parsed);
      }
    }

    const chosenLines = PACKAGES.filter((p) => (qtyState[p.id] || 0) > 0).map(
      (p) => `- ${p.nama} x${qtyState[p.id]} (${formatRupiah(p.harga * qtyState[p.id])})`
    );

    const daftarPesanan =
      chosenLines.length > 0
        ? chosenLines.join('\n')
        : '- Mohon info ketersediaan panggangan Roti Kembang Waru hari ini';

    return [
      'Sugeng siang Pak Bas & Admin Roti Kembang Waru,',
      `Saya ${nama} ingin memesan / menanyakan Roti Kembang Waru:`,
      '',
      daftarPesanan,
      '',
      `Total roti: ${totals.totalBiji} buah`,
      `Estimasi biaya: ${formatRupiah(totals.totalHarga)}`,
      `Tanggal rencana: ${tglTeks}`,
      `Cara terima: ${metode}`,
      `Catatan: ${catatan}`,
      '',
      'Matur nuwun.'
    ].join('\n');
  }

  function computeTotals() {
    let totalBiji = 0;
    let totalHarga = 0;

    PACKAGES.forEach((pkg) => {
      const count = qtyState[pkg.id] || 0;
      totalBiji += count * pkg.biji;
      totalHarga += count * pkg.harga;
    });

    return { totalBiji, totalHarga };
  }

  function updateOrderUI() {
    PACKAGES.forEach((pkg) => {
      const badge = orderRowsEl && orderRowsEl.querySelector(`[data-qty-for="${pkg.id}"]`);
      if (badge) badge.textContent = String(qtyState[pkg.id] || 0);
    });

    const totals = computeTotals();
    if (sumBijiEl) sumBijiEl.textContent = `${totals.totalBiji} buah`;
    if (floatOrder && floatOrderLabel && floatOrderBadge) {
      const prevBadge = floatOrderBadge.textContent;
      if (totals.totalBiji > 0) {
        floatOrderLabel.textContent = 'Pesan';
        floatOrderBadge.textContent = `${totals.totalBiji}`;
        floatOrder.setAttribute('aria-label', `Lompat ke meja pesan roti (${totals.totalBiji} buah dipilih)`);
      } else {
        floatOrderLabel.textContent = 'Pesan roti';
        floatOrderBadge.textContent = '';
        floatOrder.setAttribute('aria-label', 'Lompat ke meja pesan roti');
      }
      if (prevBadge !== floatOrderBadge.textContent && !reducedMotion.matches) {
        floatOrder.classList.add('is-popping');
        window.setTimeout(() => floatOrder.classList.remove('is-popping'), 280);
      }
    }
    if (sumHargaEl) {
      const nextText = formatRupiah(totals.totalHarga);
      if (sumHargaEl.textContent !== nextText) {
        sumHargaEl.textContent = nextText;
        if (!reducedMotion.matches) {
          sumHargaEl.classList.add('is-bumped');
          window.setTimeout(() => sumHargaEl.classList.remove('is-bumped'), 260);
        }
      }
    }

    if (sumSaranEl) {
      if (totals.totalBiji === 0) {
        sumSaranEl.textContent = 'Tanya stok harian';
      } else if (totals.totalBiji <= 25) {
        sumSaranEl.textContent = 'Bisa datang / pesan hari ini';
      } else if (totals.totalBiji <= 60) {
        sumSaranEl.textContent = 'Disarankan pesan H-1';
      } else {
        sumSaranEl.textContent = 'Wajib pre-order minimal H-2';
      }
    }

    if (sumAwetEl) {
      if (inputTanggal && inputTanggal.value) {
        const base = new Date(`${inputTanggal.value}T08:00:00`);
        if (!Number.isNaN(base.getTime())) {
          base.setDate(base.getDate() + 6);
          sumAwetEl.textContent = tanggalFmt.format(base);
        } else {
          sumAwetEl.textContent = '5–7 hari sejak dipanggang';
        }
      } else {
        sumAwetEl.textContent = '5–7 hari sejak dipanggang';
      }
    }

    if (previewPesan) {
      previewPesan.value = buildOrderMessage(totals);
    }
  }

  function showFeedback(msg) {
    if (!feedbackEl) return;
    feedbackEl.textContent = msg;
  }

  const presetBtns = [...document.querySelectorAll('[data-preset]')];

  document.querySelectorAll('[data-add-item]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.addItem;
      if (id && Object.prototype.hasOwnProperty.call(qtyState, id)) {
        qtyState[id] += 1;
        presetBtns.forEach((b) => b.classList.remove('is-selected'));
        updateOrderUI();
        const pkg = PACKAGES.find((p) => p.id === id);
        showFeedback(`${pkg ? pkg.nama : 'Paket'} masuk ke daftar pesanan.`);
        btn.classList.add('is-added');
        btn.textContent = 'Masuk +1';
        window.setTimeout(() => {
          btn.classList.remove('is-added');
          btn.textContent = 'Tambah';
        }, 850);
        const orderBox = document.querySelector('.order-box');
        if (orderBox && window.innerWidth < 1024) {
          orderBox.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'nearest' });
        }
      }
    });
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      Object.keys(qtyState).forEach((k) => {
        qtyState[k] = 0;
      });
      presetBtns.forEach((b) => b.classList.toggle('is-selected', b === btn));
      const preset = btn.dataset.preset;
      if (preset === 'oleholeh') qtyState.kotak10 = 2;
      if (preset === 'hantaran') qtyState.besek16 = 2;
      if (preset === 'hajatan') qtyState.kenduri50 = 1;
      updateOrderUI();
      showFeedback('Paket cepat diterapkan. Tinggal isi nama dan tanggal ambil.');
    });
  });

  if (resetPesananBtn) {
    resetPesananBtn.addEventListener('click', () => {
      Object.keys(qtyState).forEach((k) => {
        qtyState[k] = 0;
      });
      presetBtns.forEach((b) => b.classList.remove('is-selected'));
      updateOrderUI();
      showFeedback('Jumlah paket sudah direset ke nol.');
    });
  }

  [inputNama, inputTanggal, inputMetode, inputCatatan].forEach((el) => {
    if (el) {
      el.addEventListener('input', updateOrderUI);
      el.addEventListener('change', updateOrderUI);
    }
  });

  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const totals = computeTotals();
      const text = buildOrderMessage(totals);
      const rawPhone = (inputWaTujuan && inputWaTujuan.value) || '6281234567890';
      const cleanPhone = rawPhone.replace(/\D/g, '') || '6281234567890';
      const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
      showFeedback('Membuka WhatsApp dengan rincian pesanan Anda...');
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (btnSalinIg) {
    btnSalinIg.addEventListener('click', async () => {
      const totals = computeTotals();
      const text = buildOrderMessage(totals);
      let copied = false;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(text);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied && previewPesan) {
        previewPesan.focus();
        previewPesan.select();
        try {
          copied = document.execCommand('copy');
        } catch {
          copied = false;
        }
      }

      showFeedback(
        copied
          ? 'Format pesanan berhasil disalin. Membuka profil Instagram @rotikembangwaru_pakbas...'
          : 'Membuka Instagram @rotikembangwaru_pakbas. Salin teks dari kotak pratinjau di atas.'
      );

      window.open('https://www.instagram.com/rotikembangwaru_pakbas/', '_blank', 'noopener,noreferrer');
    });
  }

  const previewDrawer = document.getElementById('preview-drawer');
  if (previewDrawer && window.innerWidth <= 720) {
    previewDrawer.open = false;
  }

  setDefaultDate();
  renderOrderRows();
  updateOrderUI();

  /* ---------- 5. LIVE WIB KITCHEN STATUS ---------- */
  const statusDapurEl = document.getElementById('status-dapur-wib');

  function updateKitchenStatus() {
    if (!statusDapurEl) return;
    try {
      const parts = new Intl.DateTimeFormat('id-ID', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).formatToParts(new Date());

      const hPart = parts.find((p) => p.type === 'hour');
      const mPart = parts.find((p) => p.type === 'minute');
      const hour = hPart ? Number(hPart.value) : 9;
      const minute = mPart ? mPart.value : '00';
      const jamStr = `${String(hour).padStart(2, '0')}.${minute} WIB`;

      if (hour >= 11 && hour < 17) {
        statusDapurEl.textContent = `Panggang hangat (${jamStr})`;
      } else if (hour >= 8 && hour < 20) {
        statusDapurEl.textContent = `Buka hari ini (${jamStr})`;
      } else {
        statusDapurEl.textContent = `Tutup · Buka 08.00 (${jamStr})`;
      }
    } catch {
      statusDapurEl.textContent = 'Buka setiap hari 08.00–20.00';
    }
  }

  updateKitchenStatus();

  /* ---------- 6. INTERACTIVE ALLEYWAY ROUTE SWITCHER ---------- */
  const ROUTES = {
    mobil:
      'Gang Kampung Bumen cukup sempit untuk mobil. Kamu bisa parkir di area Pasar Legi Kotagede atau Masjid Gedhe Mataram, lalu jalan kaki santai sekitar 4 menit (280 meter) ke arah timur laut menuju rumah KG III/452.',
    motor:
      'Motor bisa masuk langsung ke gang Kampung Bumen lewat arah Pasar Legi atau Jalan Mentaok Raya. Cukup pelankan laju di lorong warga Purbayan sampai ketemu rumah produksi Pak Bas nomor KG III/452.',
    jalan:
      'Dari pintu depan Pasar Legi Kotagede, susuri gang kecil ke timur laut masuk Kelurahan Purbayan. Biasanya wangi mentega dan bara arang sudah mulai tercium beberapa rumah sebelum sampai di RT 23.'
  };

  const routeBtns = [...document.querySelectorAll('.route-tabs__btn')];
  const routeTextEl = document.getElementById('rute-teks');
  let routeTimer = null;

  routeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.route || 'mobil';
      routeBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (routeTextEl && ROUTES[key]) {
        if (routeTimer) clearTimeout(routeTimer);
        if (!reducedMotion.matches) {
          routeTextEl.classList.add('is-swapping');
          routeTimer = window.setTimeout(() => {
            routeTextEl.textContent = ROUTES[key];
            routeTextEl.classList.remove('is-swapping');
          }, 150);
        } else {
          routeTextEl.textContent = ROUTES[key];
        }
      }
    });
  });

  /* ---------- 7. EXACT FIT FOR FOOTER SVG WORDMARK ---------- */
  const wordmarkSvg = document.getElementById('footer-wordmark');
  const wordmarkText = document.getElementById('footer-wordmark-text');

  function fitFooterWordmark() {
    if (!wordmarkSvg || !wordmarkText) return;
    try {
      const box = wordmarkText.getBBox();
      if (box.width > 0 && box.height > 0) {
        const padX = 4;
        const padY = 4;
        wordmarkSvg.setAttribute(
          'viewBox',
          `${(box.x - padX).toFixed(1)} ${(box.y - padY).toFixed(1)} ${(box.width + padX * 2).toFixed(1)} ${(box.height + padY * 2).toFixed(1)}`
        );
      }
    } catch {
      /* keep static fallback viewBox */
    }
  }

  fitFooterWordmark();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fitFooterWordmark);
  }
  window.addEventListener('resize', fitFooterWordmark);
})();
