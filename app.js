(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- 0. BILINGUAL DICTIONARY (ID & EN) ---------- */
  const I18N = {
    id: {
      pageTitle: 'Roti Kembang Waru Pak Bas — Warisan Panggang Arang Kotagede Sejak 1983',
      pageDesc:
        'Roti manis delapan kelopak warisan Mataram Islam yang dipanggang bara arang oleh Pak Basiran Basis Hargito dan Bu Gidah di Kampung Bumen, Kotagede, Yogyakarta sejak 1983.',
      skipLink: 'Lewati ke isi utama',
      navFilosofi: '8 Kelopak',
      navDapur: 'Tungku Arang',
      navPesan: 'Kalkulator Roti',
      navRute: 'Rute Gang',
      navTanya: 'Tanya',
      topOrderBtn: 'Pesan',
      menuBtn: 'Fitur',
      menuCloseBtn: 'Tutup',
      drawFiloTitle: '8 Kelopak Waru',
      drawFiloSub: 'Putar makna Asta Brata',
      drawDapurTitle: 'Tungku Arang',
      drawDapurSub: 'Tahap Adon · Bakar · Kemas',
      drawPesanTitle: 'Hitung & Pesan',
      drawPesanSub: 'WhatsApp & DM otomatis',
      drawRuteTitle: 'Rute Gang Bumen',
      drawRuteSub: 'Panduan mobil, motor, jalan',
      drawCeritaTitle: 'Cerita Pak Bas',
      drawCeritaSub: 'Dapur Kotagede sejak 1983',
      drawTanyaTitle: 'Tanya Jawab',
      drawTanyaSub: 'Daya tahan & jam panggang',
      heroLead:
        'Roti manis delapan kelopak panggang bara arang khas Kotagede. Diracik hangat setiap hari oleh Pak Bas dan Bu Gidah di Kampung Bumen sejak 1983.',
      heroCta: 'Pesan roti hangat',
      heroSubCta: 'Lihat rute ke dapur',
      mq1: 'Panggang Bara Arang Sejak 1983',
      mq2: 'Delapan Kelopak Filosofi Asta Brata',
      mq3: 'Tanpa Pengawet · Awet 5–7 Hari Suhu Ruang',
      mq4: 'Kampung Bumen KG III/452 Kotagede Yogyakarta',
      mq5: 'Mulai Rp2.500 Hangat Langsung dari Tungku',
      introTitle: 'Sejak tungku 1983',
      introStmt:
        'Dahulu sajian bangsawan Mataram Islam di Kotagede. Kini tetap dipanggang setiap hari memakai bara arang kayu tanpa pengawet.',
      introBody:
        'Terinspirasi mekarnya bunga pohon waru di Pasar Legi Kotagede. Telur ayam kampung, terigu, gula, dan mentega berpadu menjadi roti empuk harum yang tahan hingga tujuh hari di suhu ruang.',
      stat1Label: 'Resep asli Kotagede',
      stat2Label: 'Makna Asta Brata',
      stat3Label: 'Tahan suhu ruang',
      stat4Label: 'Mulai per buah',
      statPetalsSuffix: ' Kelopak',
      statDaysSuffix: ' Hari',
      introCap1: 'Gerbang pusaka Mataram di Kotagede, awal kisah Roti Kembang Waru.',
      introCap2: 'Gang bata merah Purbayan menuju dapur Kampung Bumen KG III/452.',
      filoTitle: 'Delapan kelopak waru',
      filoIntro:
        'Tiap sisi roti melambangkan Asta Brata: delapan unsur alam pedoman hidup bijak. Ketuk kelopak mana saja untuk membaca maknanya.',
      craftTitle: 'Dapur bara arang',
      craftLead:
        'Tanpa oven listrik atau pengukur digital. Pak Bas dan Bu Gidah menjaga kematangan roti lewat desis cetakan besi dan wangi mentega dari bara arang kayu.',
      tabAdon: 'Adon',
      tabBakar: 'Bakar',
      tabKemas: 'Kemas',
      verbAdon: 'Adon',
      verbBakar: 'Bakar',
      verbKemas: 'Kemas',
      adonLead:
        'Telur ayam kampung, gula, tepung terigu, dan mentega dikocok sampai lembut beraroma tanpa pengawet buatan.',
      adonBody:
        'Takarannya dijaga persis seperti panggangan pertama tahun 1983 sehingga teksturnya padat, lembut, dan cocok ditemani teh hangat.',
      gotoBakar: 'Lanjut ke tahap Bakar',
      bakarLead:
        'Adonan dituang ke cetakan besi delapan kelopak, lalu masuk oven plat dengan bara arang menyala di bawah dan di atas tutupnya.',
      bakarBody:
        'Panas dua arah dari arang kayu membuat tiap kelopak matang merata dengan wangi panggangan klasik yang khas.',
      gotoKemas: 'Lanjut ke tahap Kemas',
      kemasLead:
        'Roti didinginkan alami di rak kayu agar uapnya tuntas, lalu ditata ke kotak oleh-oleh atau besek bambu daun pisang.',
      kemasBody:
        'Tanpa perlu masuk kulkas, roti aman dibawa perjalanan luar kota hingga tujuh hari untuk keluarga maupun hantaran kenduri.',
      gotoPesan: 'Pesan panggangan hangat',
      voicesTitle: 'Kata yang sudah mencicipi',
      voicesMaps: 'Cari ulasan di Google Maps',
      voice1: '“Rasanya otentik, legendaris, tidak ada di tempat lain, dan hanya ada di Yogya.”',
      voice1By: 'Maria, pembeli dari Jakarta, kepada',
      voice2: '“Perpaduan yang cocok untuk teman minum teh di sore hari.”',
      voice2By: 'Brigitta Adelia Dewandari, reporter',
      menuTitle: 'Menu & pesan cepat',
      menuSub:
        'Setia pada satu rasa klasik orisinal sejak 1983. Klik paket untuk menambah ke kalkulator pesanan.',
      pkgSatuan: 'Satuan Hangat Tungku',
      pkgSatuanDesc: 'Cicip langsung selagi hangat dari tungku.',
      pkgKotak10: 'Kotak Oleh-Oleh Isi 10',
      pkgKotak10Desc: 'Kotak rapi praktis dibawa keluar kota.',
      pkgKotak20: 'Kotak Keluarga Isi 20',
      pkgKotak20Desc: 'Teman teh sore dan suguhan tamu rumah.',
      pkgBesek16: 'Besek Bambu Isi 16',
      pkgBesek16Desc: 'Anyaman besek daun pisang untuk hantaran.',
      pkgKenduri50: 'Paket Kenduri 50 Buah',
      pkgKenduri50Desc: 'Arisan, syukuran, pengajian (pesan H-1).',
      pkgHajatan100: 'Paket Hajatan 100 Buah',
      pkgHajatan100Desc: 'Pernikahan & acara adat besar (pesan H-2).',
      addBtn: 'Tambah +1',
      addedBtn: 'Masuk +1',
      orderTitle: 'Meja pesan langsung',
      resetBtn: 'Reset',
      preset1: 'Oleh-oleh (2 kotak)',
      preset2: 'Hantaran (2 besek)',
      preset3: 'Syukuran (50 buah)',
      sumCountLabel: 'Total roti',
      sumTipLabel: 'Saran pesan',
      sumFreshLabel: 'Awet suhu ruang',
      sumTotalLabel: 'Estimasi total',
      lblNama: 'Nama pemesan',
      phNama: 'Contoh: Rina Suryani',
      lblTanggal: 'Tanggal ambil',
      lblMetode: 'Cara terima',
      optPickup: 'Ambil di Gang Bumen',
      optCourier: 'Kurir Instan Jogja',
      optStock: 'Tanya Stok Hari Ini',
      lblCatatan: 'Catatan singkat',
      phCatatan: 'Misal: ambil jam 15.00',
      previewSummary: 'Lihat pratinjau pesan otomatis',
      lblWaOfficial: 'WhatsApp resmi',
      btnWa: 'Kirim via WhatsApp',
      btnIg: 'Salin & DM Instagram',
      aboutTitle: 'Tungku Kampung Bumen',
      aboutLead:
        'Sebelum meracik roti pada 1983, Pak Basiran Basis Hargito dikenal sebagai seniman gamelan dan teater rakyat Kotagede. Bersama Bu Gidah, dapurnya selalu hangat menyambut tamu yang mampir mencicipi roti sambil berbincang sejarah lokal.',
      aboutCaption:
        'Pengunjung kerap duduk santai di teras dapur Pak Bas mendengar kisah pohon waru dan lorong tua Kotagede.',
      mapKitchen: 'Dapur Pak Bas (KG III/452)',
      fact1Label: 'Mulai memanggang',
      fact1Val: 'Tahun 1983',
      fact2Label: 'Akses masuk gang',
      fact2Val: 'Motor & jalan kaki',
      fact3Label: 'Daya tahan',
      fact3Val: '5–7 hari suhu ruang',
      fact4Label: 'Status dapur (WIB)',
      visitTitle: 'Rute ke Gang Bumen',
      routeCar: 'Bawa mobil',
      routeBike: 'Naik motor',
      routeWalk: 'Jalan kaki',
      hoursOpenLbl: 'Jam buka harian',
      hoursBakeLbl: 'Panggang hangat',
      mapsBtn: 'Buka Google Maps',
      visitOrderLink: 'Pesan dulu sebelum mampir',
      faqTitle: 'Tanya jawab dapur',
      q1: 'Tahan berapa lama kalau dibawa ke luar kota?',
      a1: 'Tahan 5 sampai 7 hari di suhu ruang sejuk tanpa perlu masuk kulkas. Panggangan arang atas-bawah membuat roti matang merata dan awet alami.',
      q2: 'Apakah ada varian rasa atau topping modern?',
      a2: 'Pak Bas dan Bu Gidah setia menjaga satu rasa klasik orisinal sejak 1983 dengan wangi telur kampung dan mentega panggang yang khas.',
      q3: 'Harus pesan dulu sebelum datang ke dapur?',
      a3: 'Beli eceran atau 1–2 kotak bisa langsung mampir di jam buka. Untuk pesanan di atas 25 buah, kabari H-1 atau H-2 agar disiapkan panggangan baru.',
      q4: 'Jam berapa waktu terbaik melihat proses panggang?',
      a4: 'Sekitar pukul 11.00 hingga 17.00 WIB saat tungku arang aktif mengepul dan roti baru diangkat hangat dari cetakan.',
      ftCol1: 'Rumah Produksi',
      ftCol2: 'Fitur Halaman',
      ftLink1: 'Sejarah 1983',
      ftLink2: 'Kompas 8 Kelopak',
      ftLink3: 'Tungku Bara Arang',
      ftLink4: 'Meja Pesan Langsung',
      ftCol3: 'Kontak & Lokasi',
      ftLinkWa: 'WhatsApp +62 896-3740-0650',
      ftLinkMap: 'Titik Google Maps',
      ftCol4: 'Jam Dapur',
      ftOpenDaily: 'Buka setiap hari',
      ftBakeHours: 'Panggang hangat 11.00 – 17.00',
      ftLegal:
        'Roti Kembang Waru Pak Bas · Basiran Basis Hargito & Bu Gidah · Kampung Bumen Kotagede Yogyakarta · Karya Kompetisi VibeIT 2026 UII.',
      creditsHtml:
        'Foto kawasan Kotagede: <a href="https://commons.wikimedia.org/w/index.php?curid=165316270">“Pintu depan Pasar Legi Kotagede”</a> oleh Meniirtjakarintan (<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>), <a href="https://commons.wikimedia.org/wiki/Special:Redirect/page/110488559">“Masjid Gedhe Mataram Kotagede”</a> oleh Arry gunawan (<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>), <a href="https://commons.wikimedia.org/w/index.php?curid=103508592">“Poort van de begraafplaats te Kotagede, KITLV 54354”</a> oleh Foto Zindler (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>), <a href="https://commons.wikimedia.org/wiki/File:Kawasan_Roemah_Indisch_Kotagede_Yogyakarta.jpg">“Kawasan Roemah Indisch Kotagede Yogyakarta”</a> oleh Aqilla Rahmi (<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>), dan <a href="https://commons.wikimedia.org/w/index.php?curid=81357497">“Gapura Masjid Agung Kotagede”</a> oleh Fandy Aprianto Rohman (<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>) via Wikimedia Commons. Visual ilustrasi roti dan tungku dibuat khusus untuk karya kompetisi VibeIT 2026.'
    },
    en: {
      pageTitle: 'Roti Kembang Waru Pak Bas — Charcoal-Baked Heritage Bread in Kotagede Since 1983',
      pageDesc:
        'Eight-petaled Javanese heritage sweet bread baked over wood charcoal by Pak Basiran Basis Hargito and Bu Gidah in Kampung Bumen, Kotagede, Yogyakarta since 1983.',
      skipLink: 'Skip to main content',
      navFilosofi: '8 Petals',
      navDapur: 'Charcoal Oven',
      navPesan: 'Order Calculator',
      navRute: 'Alley Route',
      navTanya: 'FAQ',
      topOrderBtn: 'Order',
      menuBtn: 'Tools',
      menuCloseBtn: 'Close',
      drawFiloTitle: '8 Waru Petals',
      drawFiloSub: 'Explore Asta Brata philosophy',
      drawDapurTitle: 'Charcoal Hearth',
      drawDapurSub: 'Mix · Bake · Pack stages',
      drawPesanTitle: 'Order Calculator',
      drawPesanSub: 'Instant WhatsApp & DM',
      drawRuteTitle: 'Alleyway Route',
      drawRuteSub: 'Car, motorbike & walk guide',
      drawCeritaTitle: 'Pak Bas Story',
      drawCeritaSub: 'Kotagede hearth since 1983',
      drawTanyaTitle: 'Kitchen FAQ',
      drawTanyaSub: 'Shelf life & baking hours',
      heroLead:
        'Eight-petaled sweet heritage bread baked over wood charcoal in Kotagede. Handcrafted daily by Pak Bas and Bu Gidah in Kampung Bumen since 1983.',
      heroCta: 'Order fresh bread',
      heroSubCta: 'See kitchen route',
      mq1: 'Wood-Charcoal Baked Since 1983',
      mq2: 'Eight Petals of Asta Brata Philosophy',
      mq3: 'Zero Preservatives · Fresh 5–7 Days at Room Temp',
      mq4: 'Kampung Bumen KG III/452 Kotagede Yogyakarta',
      mq5: 'From Rp2,500 Warm From the Iron Mold',
      introTitle: 'Baked since 1983',
      introStmt:
        'Once served to Mataram Islam nobility in Kotagede. Still baked daily over glowing wood charcoal with zero preservatives.',
      introBody:
        'Shaped after blooming waru tree flowers around Pasar Legi Kotagede. Free-range eggs, flour, sugar, and butter create a fragrant loaf keeping five to seven days at room temperature.',
      stat1Label: 'Original Kotagede recipe',
      stat2Label: 'Asta Brata virtues',
      stat3Label: 'Room-temp shelf life',
      stat4Label: 'Starting per piece',
      statPetalsSuffix: ' Petals',
      statDaysSuffix: ' Days',
      introCap1: 'Carved stone heritage gate in Kotagede, birthplace of Roti Kembang Waru.',
      introCap2: 'Historic red-brick Purbayan lane leading to Kampung Bumen KG III/452.',
      filoTitle: 'Eight waru petals',
      filoIntro:
        'Each petal embodies Asta Brata: eight natural elements guiding wise living. Tap any petal to read its meaning.',
      craftTitle: 'Charcoal hearth',
      craftLead:
        'No electric ovens or digital gauges. Pak Bas and Bu Gidah judge every bake by the sizzle of iron molds and roasted butter aroma.',
      tabAdon: 'Mix',
      tabBakar: 'Bake',
      tabKemas: 'Pack',
      verbAdon: 'Mix',
      verbBakar: 'Bake',
      verbKemas: 'Pack',
      adonLead:
        'Free-range chicken eggs, sugar, wheat flour, and butter are whisked until airy and fragrant without artificial preservatives.',
      adonBody:
        'Every proportion matches Pak Bas’s first 1983 batch, producing a tender crumb best enjoyed alongside hot tea.',
      gotoBakar: 'Continue to Bake stage',
      bakarLead:
        'Batter fills eight-petaled iron molds inside a handmade sheet-iron oven heated by glowing charcoal underneath and on top.',
      bakarBody:
        'Two-way wood-charcoal heat bakes every petal evenly with a smoky golden crust gas ovens cannot replicate.',
      gotoKemas: 'Continue to Pack stage',
      kemasLead:
        'Fresh loaves cool naturally on wooden racks before packing into gift boxes or woven bamboo besek lined with banana leaves.',
      kemasBody:
        'No refrigeration needed. Loaves travel safely out of town for up to seven days as family gifts or traditional feast hampers.',
      gotoPesan: 'Order a fresh batch',
      voicesTitle: 'From those who have tasted it',
      voicesMaps: 'Find reviews on Google Maps',
      voice1: '“The taste is authentic, legendary, found nowhere else, and only in Yogya.”',
      voice1By: 'Maria, a customer from Jakarta (translated), to',
      voice2: '“A combination that goes well with afternoon tea.”',
      voice2By: 'Brigitta Adelia Dewandari, reporter (translated),',
      menuTitle: 'Menu & quick order',
      menuSub:
        'Faithful to one classic original flavour since 1983. Add any package below straight into the order calculator.',
      pkgSatuan: 'Single Warm Loaf',
      pkgSatuanDesc: 'Taste fresh and warm right from the hearth.',
      pkgKotak10: 'Souvenir Box of 10',
      pkgKotak10Desc: 'Neat travel box ideal for out-of-town trips.',
      pkgKotak20: 'Family Box of 20',
      pkgKotak20Desc: 'Made for afternoon tea and welcoming guests.',
      pkgBesek16: 'Bamboo Besek of 16',
      pkgBesek16Desc: 'Woven bamboo basket with banana leaf lining.',
      pkgKenduri50: 'Gathering Pack of 50',
      pkgKenduri50Desc: 'Community feasts & gatherings (order D-1).',
      pkgHajatan100: 'Ceremony Pack of 100',
      pkgHajatan100Desc: 'Weddings & cultural celebrations (order D-2).',
      addBtn: 'Add +1',
      addedBtn: 'Added +1',
      orderTitle: 'Direct order desk',
      resetBtn: 'Reset',
      preset1: 'Jogja Gift (2 boxes)',
      preset2: 'Family Hamper (2 besek)',
      preset3: 'Gathering (50 pcs)',
      sumCountLabel: 'Total loaves',
      sumTipLabel: 'Booking tip',
      sumFreshLabel: 'Fresh until',
      sumTotalLabel: 'Estimated total',
      lblNama: 'Your name',
      phNama: 'e.g. Rina Suryani',
      lblTanggal: 'Pickup date',
      lblMetode: 'Delivery method',
      optPickup: 'Pick up at Gang Bumen',
      optCourier: 'Instant Courier (Jogja)',
      optStock: 'Ask Today’s Bake Stock',
      lblCatatan: 'Short note',
      phCatatan: 'e.g. pick up at 15:00 WIB',
      previewSummary: 'Preview auto-generated message',
      lblWaOfficial: 'Official WhatsApp',
      btnWa: 'Send via WhatsApp',
      btnIg: 'Copy & DM Instagram',
      aboutTitle: 'Kampung Bumen hearth',
      aboutLead:
        'Before baking full-time in 1983, Pak Basiran Basis Hargito performed traditional gamelan and folk theatre in Kotagede. Alongside Bu Gidah, their home kitchen welcomes guests for warm bread and heritage stories.',
      aboutCaption:
        'Visitors often linger on Pak Bas’s porch to hear stories of waru blossoms and old Kotagede alleyways.',
      mapKitchen: 'Pak Bas Kitchen (KG III/452)',
      fact1Label: 'Baking since',
      fact1Val: 'Year 1983',
      fact2Label: 'Alleyway access',
      fact2Val: 'Motorbike & walk',
      fact3Label: 'Shelf life',
      fact3Val: '5–7 days room temp',
      fact4Label: 'Kitchen status (WIB)',
      visitTitle: 'Alley route & hours',
      routeCar: 'By car',
      routeBike: 'By motorbike',
      routeWalk: 'On foot',
      hoursOpenLbl: 'Open daily',
      hoursBakeLbl: 'Hot baking hours',
      mapsBtn: 'Open Google Maps',
      visitOrderLink: 'Reserve ahead before visiting',
      faqTitle: 'Common questions',
      q1: 'How long does the bread stay fresh for travel?',
      a1: 'It stays fresh 5 to 7 days at cool room temperature with no fridge required. Top-and-bottom charcoal baking keeps moisture balanced naturally.',
      q2: 'Are there modern flavours or toppings?',
      a2: 'Pak Bas and Bu Gidah preserve the single 1983 classic recipe, prized for its gentle sweetness, free-range eggs, and smoky butter aroma.',
      q3: 'Should I pre-order before visiting the kitchen?',
      a3: 'For single pieces or 1–2 boxes, feel free to stop by during opening hours. For orders above 25 pieces, message 1–2 days ahead for a dedicated bake.',
      q4: 'When is the best time to watch the charcoal baking?',
      a4: 'Visit between 11:00 and 17:00 WIB when the charcoal iron ovens are actively firing and fresh loaves come warm off the molds.',
      ftCol1: 'Home Bakery',
      ftCol2: 'Page Tools',
      ftLink1: '1983 Heritage',
      ftLink2: '8-Petal Compass',
      ftLink3: 'Charcoal Hearth',
      ftLink4: 'Direct Order Desk',
      ftCol3: 'Contact & Map',
      ftLinkWa: 'WhatsApp +62 896-3740-0650',
      ftLinkMap: 'Google Maps Pin',
      ftCol4: 'Kitchen Hours',
      ftOpenDaily: 'Open every day',
      ftBakeHours: 'Hot baking 11:00 – 17:00',
      ftLegal:
        'Roti Kembang Waru Pak Bas · Basiran Basis Hargito & Bu Gidah · Kampung Bumen Kotagede Yogyakarta · VibeIT 2026 UII Competition Entry.',
      creditsHtml:
        'Kotagede heritage photographs: <a href="https://commons.wikimedia.org/w/index.php?curid=165316270">“Pintu depan Pasar Legi Kotagede”</a> by Meniirtjakarintan (<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>), <a href="https://commons.wikimedia.org/wiki/Special:Redirect/page/110488559">“Masjid Gedhe Mataram Kotagede”</a> by Arry gunawan (<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>), <a href="https://commons.wikimedia.org/w/index.php?curid=103508592">“Poort van de begraafplaats te Kotagede, KITLV 54354”</a> by Foto Zindler (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>), <a href="https://commons.wikimedia.org/wiki/File:Kawasan_Roemah_Indisch_Kotagede_Yogyakarta.jpg">“Kawasan Roemah Indisch Kotagede Yogyakarta”</a> by Aqilla Rahmi (<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>), and <a href="https://commons.wikimedia.org/w/index.php?curid=81357497">“Gapura Masjid Agung Kotagede”</a> by Fandy Aprianto Rohman (<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>) via Wikimedia Commons. Bread and charcoal hearth visuals created specifically for VibeIT 2026.'
    }
  };

  const ASTA_BRATA_DATA = {
    id: [
      {
        id: 'bumi',
        nama: 'Bumi',
        jawa: 'Bantala · Murah hati dan gemar berbagi',
        makna:
          'Seperti tanah yang menumbuhkan apa saja yang ditanam, kelopak Bumi mengingatkan kita untuk jujur dan suka berbagi. Sepotong roti hangat di meja tamu selalu jadi pembuka obrolan akrab.'
      },
      {
        id: 'air',
        nama: 'Air',
        jawa: 'Tirta · Tenang, jernih, dan rendah hati',
        makna:
          'Tetap tenang dan berpikiran jernih saat menghadapi masalah. Air selalu mengalir pelan mencari jalan keluar sambil menyejukkan sekelilingnya tanpa gaduh.'
      },
      {
        id: 'angin',
        nama: 'Angin',
        jawa: 'Maruta · Hadir merata dan mudah memaafkan',
        makna:
          'Menyapa setiap sudut tanpa membeda-bedakan siapa pun. Buat Pak Bas, sikap baik itu peka terhadap sekitar dan mau turun langsung menyapa tetangga.'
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
          'Jadi sumber harapan bagi orang yang butuh dukungan, memberi energi dengan sabar dan konsisten setiap pagi tanpa tergesa-gesa.'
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
        jawa: 'Kartika · Teguh pendirian dan penunjuk arah',
        makna:
          'Punya prinsip kuat yang tidak gampang goyah oleh tren sesaat. Sama seperti dapur Kampung Bumen yang setia menjaga resep asli sejak 1983.'
      },
      {
        id: 'langit',
        nama: 'Langit',
        jawa: 'Akasa · Lapang dada dan mengayomi semua',
        makna:
          'Keluasan hati menerima perbedaan serta merangkul sesama tanpa pilih kasih, menutup lingkaran delapan kelopak Roti Kembang Waru.'
      }
    ],
    en: [
      {
        id: 'bumi',
        nama: 'Earth',
        jawa: 'Bantala · Generous and open-handed',
        makna:
          'Like fertile ground nurturing every seed, the Earth petal reminds us to stay honest and generous. Warm bread on a guest table opens friendly conversation.'
      },
      {
        id: 'air',
        nama: 'Water',
        jawa: 'Tirta · Calm, clear, and humble',
        makna:
          'Keep a clear head in difficult moments. Water flows patiently around obstacles while cooling everything nearby without noise.'
      },
      {
        id: 'angin',
        nama: 'Wind',
        jawa: 'Maruta · Fair to all and quick to forgive',
        makna:
          'Reaching every corner equally without favouritism. For Pak Bas, good character means staying attentive and greeting neighbours warmly.'
      },
      {
        id: 'api',
        nama: 'Fire',
        jawa: 'Agni · Steadfast through every trial',
        makna:
          'Treat hardship as glowing embers that mature character, just as top-and-bottom wood charcoal turns humble batter into golden bread.'
      },
      {
        id: 'matahari',
        nama: 'Sun',
        jawa: 'Surya · Bringing warmth and steady energy',
        makna:
          'Offer steady encouragement to those around you, giving warmth patiently day after day without rushing.'
      },
      {
        id: 'bulan',
        nama: 'Moon',
        jawa: 'Candra · Gentle, soothing, and peaceful',
        makna:
          'Bringing quiet comfort into dark nights, reminding us to speak kindly and nurture peace at home.'
      },
      {
        id: 'bintang',
        nama: 'Stars',
        jawa: 'Kartika · True to principle, a steady compass',
        makna:
          'Stand firm on honest craft rather than fleeting trends, like Pak Bas’s Kampung Bumen hearth keeping one recipe since 1983.'
      },
      {
        id: 'langit',
        nama: 'Sky',
        jawa: 'Akasa · Broad-hearted and welcoming',
        makna:
          'Wide-hearted acceptance embracing neighbours from every walk of life, completing the eight petals of Roti Kembang Waru.'
      }
    ]
  };

  const ROUTES_DATA = {
    id: {
      mobil:
        'Gang Kampung Bumen sempit untuk mobil. Parkirkan kendaraan di Pasar Legi Kotagede atau Masjid Gedhe Mataram, lalu jalan kaki santai 4 menit (280 m) ke timur laut menuju rumah KG III/452.',
      motor:
        'Motor bisa masuk langsung ke gang Kampung Bumen lewat Pasar Legi atau Jl. Mentaok Raya. Pelankan laju di lorong warga Purbayan sampai rumah produksi Pak Bas KG III/452.',
      jalan:
        'Dari pintu depan Pasar Legi Kotagede, susuri gang kecil ke timur laut masuk Purbayan. Wangi mentega dan bara arang biasanya sudah tercium beberapa rumah sebelum RT 23.'
    },
    en: {
      mobil:
        'Kampung Bumen’s historic lane is too narrow for cars. Park safely at Pasar Legi Kotagede or Masjid Gedhe Mataram, then enjoy a 4-minute walk (280 m) northeast to house KG III/452.',
      motor:
        'Motorbikes can ride directly into Kampung Bumen alley via Pasar Legi or Jl. Mentaok Raya. Ride slowly through the residential lane to Pak Bas’s home bakery at KG III/452.',
      jalan:
        'From the main gate of Pasar Legi Kotagede, walk northeast along the brick lane into Purbayan. You will smell warm butter and wood charcoal several houses before RT 23.'
    }
  };

  const PACKAGES_DATA = [
    { id: 'satuan', namaId: 'Satuan Hangat Tungku', namaEn: 'Single Warm Loaf', biji: 1, harga: 2500 },
    { id: 'kotak10', namaId: 'Kotak Oleh-Oleh Isi 10', namaEn: 'Souvenir Box of 10', biji: 10, harga: 25000 },
    { id: 'kotak20', namaId: 'Kotak Keluarga Isi 20', namaEn: 'Family Box of 20', biji: 20, harga: 50000 },
    { id: 'besek16', namaId: 'Besek Bambu Isi 16', namaEn: 'Bamboo Besek of 16', biji: 16, harga: 45000 },
    { id: 'kenduri50', namaId: 'Paket Kenduri 50 Buah', namaEn: 'Gathering Pack of 50', biji: 50, harga: 120000 },
    { id: 'hajatan100', namaId: 'Paket Hajatan 100 Buah', namaEn: 'Ceremony Pack of 100', biji: 100, harga: 235000 }
  ];

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = (params.get('lang') || '').toLowerCase();
      if (qLang === 'en' || qLang === 'id') return qLang;
      const saved = localStorage.getItem('pakbas_lang');
      if (saved === 'en' || saved === 'id') return saved;
    } catch {
      /* ignore storage errors */
    }
    return 'id';
  }

  let currentLang = detectInitialLang();

  /* ---------- 1. STICKY TOP FEATURE BOX, DRAWER & SCROLLSPY ---------- */
  const topBox = document.getElementById('top-box');
  const scrollProgress = document.getElementById('scroll-progress');
  const topBoxToggle = document.getElementById('top-box-toggle');
  const topBoxDrawer = document.getElementById('top-box-drawer');
  const navLinks = [...document.querySelectorAll('.top-nav__link')];
  const topOrderBtn = document.getElementById('top-order-btn');
  const topOrderLabel = document.getElementById('top-order-label');
  const topOrderBadge = document.getElementById('top-order-badge');

  function closeDrawer() {
    if (!topBoxDrawer || !topBoxToggle) return;
    topBoxDrawer.hidden = true;
    topBoxToggle.setAttribute('aria-expanded', 'false');
    topBoxToggle.textContent = I18N[currentLang].menuBtn;
  }

  if (topBoxToggle && topBoxDrawer) {
    topBoxToggle.addEventListener('click', () => {
      const willOpen = topBoxDrawer.hidden;
      topBoxDrawer.hidden = !willOpen;
      topBoxToggle.setAttribute('aria-expanded', String(willOpen));
      topBoxToggle.textContent = willOpen ? I18N[currentLang].menuCloseBtn : I18N[currentLang].menuBtn;
    });

    topBoxDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('click', (e) => {
      if (!topBoxDrawer.hidden && topBox && !topBox.contains(e.target)) {
        closeDrawer();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !topBoxDrawer.hidden) {
        closeDrawer();
        topBoxToggle.focus();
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

  function syncTopBoxChrome() {
    const vh = window.innerHeight;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

    if (scrollProgress) {
      scrollProgress.style.setProperty('--scroll-p', progress.toFixed(4));
    }

    const probeY = vh * 0.36;
    let activeLink = null;
    for (const item of trackedSections) {
      const rect = item.el.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > 90) {
        activeLink = item.link;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('is-current', link === activeLink);
    });
  }

  window.addEventListener('scroll', syncTopBoxChrome, { passive: true });
  window.addEventListener('resize', syncTopBoxChrome, { passive: true });
  syncTopBoxChrome();

  /* ---------- 2. GENUINE SCROLL-TRIGGERED REVEALS, STATS & MAP DRAW ---------- */
  const revealEls = [...document.querySelectorAll('[data-reveal]')];

  document.querySelectorAll('section').forEach((sec) => {
    const items = [...sec.querySelectorAll('[data-reveal]')];
    items.forEach((el, i) => {
      const delay = Math.min(i, 4) * 80;
      el.style.setProperty('--reveal-delay', `${delay}ms`);
    });
  });

  function formatStatNumber(n, useLocale) {
    if (!useLocale) return String(n);
    return new Intl.NumberFormat(currentLang === 'en' ? 'en-US' : 'id-ID').format(n);
  }

  function renderStaticStats() {
    const dict = I18N[currentLang];
    const elPetals = document.getElementById('stat-petals');
    const elDays = document.getElementById('stat-days');
    const elPrice = document.getElementById('stat-price');
    if (elPetals) {
      elPetals.dataset.countSuffix = dict.statPetalsSuffix;
      elPetals.textContent = `8${dict.statPetalsSuffix}`;
    }
    if (elDays) {
      elDays.dataset.countSuffix = dict.statDaysSuffix;
      elDays.textContent = `5–7${dict.statDaysSuffix}`;
    }
    if (elPrice) {
      elPrice.textContent = `Rp${formatStatNumber(2500, true)}`;
    }
  }

  function animateStatValue(el) {
    if (el.dataset.counted === '1') return;
    el.dataset.counted = '1';
    const to = Number(el.dataset.countTo || 0);
    const from = Number(el.dataset.countFrom || 0);
    const prefix = el.dataset.countPrefix || '';
    const useFmt = Boolean(el.dataset.countFormat);
    const start = performance.now();
    const duration = 880;

    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(from + (to - from) * eased);
      const suffix = el.dataset.countSuffix || '';
      el.textContent = `${prefix}${formatStatNumber(val, useFmt)}${suffix}`;
      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = `${prefix}${formatStatNumber(to, useFmt)}${suffix}`;
      }
    }
    requestAnimationFrame(tick);
  }

  const statVals = [...document.querySelectorAll('[data-count-to]')];
  const kotagedeMap = document.getElementById('kotagede-map');

  function sweepReveals() {
    const cutoff = window.innerHeight * 0.93;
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
      { rootMargin: '0px 0px -7% 0px', threshold: 0.06 }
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
        { threshold: 0.3 }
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
        { threshold: 0.2 }
      );
      mapIo.observe(kotagedeMap);
    }

    window.addEventListener('scroll', sweepReveals, { passive: true });
    sweepReveals();
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
    if (kotagedeMap) kotagedeMap.classList.add('is-drawn');
  }

  /* ---------- 2B. CHARCOAL EMBERS ---------- */
  document.querySelectorAll('[data-embers]').forEach((box) => {
    const rand = (min, max) => min + Math.random() * (max - min);
    for (let i = 0; i < Number(box.dataset.embers); i += 1) {
      const spark = document.createElement('i');
      const life = rand(4.5, 9);
      spark.style.cssText = `--x:${rand(0, 100).toFixed(1)}%;--s:${rand(2, 5).toFixed(1)}px;--t:${life.toFixed(1)}s;--d:${(-rand(0, life)).toFixed(1)}s;--sway:${rand(-60, 60).toFixed(0)}px`;
      box.append(spark);
    }
  });

  /* ---------- 3. INTERACTIVE 8-PETAL ASTA BRATA EXPLORER ---------- */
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

  function getPetalsList() {
    return ASTA_BRATA_DATA[currentLang];
  }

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
    const list = getPetalsList();

    list.forEach((item, idx) => {
      const { d, lx, ly } = buildPetalPath(idx);
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', d);
      path.setAttribute('class', `octofoil__wedge${idx === activePetal ? ' is-active' : ''}`);
      path.setAttribute('role', 'button');
      path.setAttribute('tabindex', '0');
      path.setAttribute('aria-label', currentLang === 'en' ? `Petal ${item.nama}` : `Kelopak ${item.nama}`);
      path.dataset.petal = String(idx);
      path.style.setProperty('--n', String(idx));

      path.addEventListener('click', (e) => {
        if (e.detail > 0 && typeof path.blur === 'function') path.blur();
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
      label.style.setProperty('--n', String(idx));
      label.textContent = item.nama;

      petalsGroup.append(path, label);
    });

    petalBtns.forEach((btn, idx) => {
      if (list[idx]) btn.textContent = list[idx].nama;
    });
  }

  // Bloom plays once; without this a language switch would replay it
  if (petalsGroup) {
    petalsGroup.addEventListener('animationend', (e) => {
      if (e.target === petalsGroup.lastElementChild) petalsGroup.classList.add('has-bloomed');
    });
  }

  function restartProgressBar() {
    if (!filosofiProgress) return;
    filosofiProgress.classList.remove('is-running', 'is-paused');
    if (tourTimer && !reducedMotion.matches) {
      void filosofiProgress.offsetWidth;
      filosofiProgress.classList.add('is-running');
      if (isPointerInside) filosofiProgress.classList.add('is-paused');
    }
  }

  function applyFilosofiText(data) {
    if (!filosofiPanel || !filosofiNama || !filosofiJawa || !filosofiMakna) return;
    const total = getPetalsList().length;
    filosofiPanel.setAttribute('aria-labelledby', `tab-${data.id}`);
    if (filosofiUrutan) {
      filosofiUrutan.textContent =
        currentLang === 'en'
          ? `Petal ${activePetal + 1} of ${total}`
          : `Kelopak ${activePetal + 1} dari ${total}`;
    }
    filosofiNama.textContent = data.nama;
    filosofiJawa.textContent = data.jawa;
    filosofiMakna.textContent = data.makna;
  }

  function selectPetal(index, opts = {}) {
    const list = getPetalsList();
    const total = list.length;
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
    const data = list[activePetal];
    const deg = cumulativeStep * 45;

    if (octofoilPointer) octofoilPointer.style.setProperty('--pointer-deg', `${deg}deg`);
    if (rotiOctofoilImg) rotiOctofoilImg.style.setProperty('--bread-rot', `${deg}deg`);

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

    if (filosofiKonten && !reducedMotion.matches && nextIndex !== prevIndex && !opts.instant) {
      const enterClass = opts.backward ? 'is-entering-prev' : 'is-entering-next';
      filosofiKonten.classList.remove('is-entering-next', 'is-entering-prev');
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
      }, 155);
    } else {
      applyFilosofiText(data);
    }

    if (tourTimer) restartProgressBar();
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
    if (filosofiProgress) filosofiProgress.classList.remove('is-running', 'is-paused');
    selectPetal(targetIndex, opts);
    if (!reducedMotion.matches) {
      resumeTimer = window.setTimeout(startAutoTour, MANUAL_PAUSE_MS);
    }
  }

  petalBtns.forEach((btn) => {
    btn.addEventListener('click', () => handleManualPetal(Number(btn.dataset.petal || 0)));
  });

  if (btnPrevPetal) {
    btnPrevPetal.addEventListener('click', () => handleManualPetal(activePetal - 1, { backward: true }));
  }
  if (btnNextPetal) {
    btnNextPetal.addEventListener('click', () => handleManualPetal(activePetal + 1, { forward: true }));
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

  /* ---------- 3B. INTERACTIVE CHARCOAL OVEN STAGE TABS (DESKTOP & MOBILE) ---------- */
  const craftTabBtns = [...document.querySelectorAll('[data-craft-tab]')];
  const craftPanels = [...document.querySelectorAll('[data-craft-panel]')];

  function selectCraftStage(stageKey, animate = true) {
    craftTabBtns.forEach((btn) => {
      const active = btn.dataset.craftTab === stageKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    craftPanels.forEach((panel) => {
      const active = panel.dataset.craftPanel === stageKey;
      panel.classList.toggle('is-active', active);
      if (active && animate && !reducedMotion.matches) {
        panel.classList.remove('is-entering-tab');
        void panel.offsetWidth;
        panel.classList.add('is-entering-tab');
      }
    });
  }

  craftTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectCraftStage(btn.dataset.craftTab || 'adon', true));
  });

  document.querySelectorAll('[data-craft-goto]').forEach((btn) => {
    btn.addEventListener('click', () => selectCraftStage(btn.dataset.craftGoto || 'adon', true));
  });

  /* ---------- 4. INTERACTIVE PRE-ORDER CALCULATOR & BILINGUAL WHATSAPP BUILDER ---------- */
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
  const WA_NUMBER = '6289637400650';
  const orderForm = document.getElementById('form-preorder');
  const btnSalinIg = document.getElementById('btn-salin-ig');
  const resetPesananBtn = document.getElementById('reset-pesanan');
  const feedbackEl = document.getElementById('order-feedback');
  const presetBtns = [...document.querySelectorAll('[data-preset]')];

  function pkgName(pkg) {
    return currentLang === 'en' ? pkg.namaEn : pkg.namaId;
  }

  function formatRupiah(num) {
    const locale = currentLang === 'en' ? 'en-US' : 'id-ID';
    return `Rp${new Intl.NumberFormat(locale).format(num)}`;
  }

  function formatDateLocalized(dateObj) {
    const locale = currentLang === 'en' ? 'en-GB' : 'id-ID';
    return new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(dateObj);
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
    const unitWord = currentLang === 'en' ? 'pcs' : 'buah';

    PACKAGES_DATA.forEach((pkg) => {
      const row = document.createElement('div');
      row.className = 'qty-row';

      const info = document.createElement('div');
      info.className = 'qty-row__info';
      const title = document.createElement('span');
      title.className = 'qty-row__name';
      title.textContent = pkgName(pkg);
      const sub = document.createElement('span');
      sub.className = 'qty-row__sub nums';
      sub.textContent = `${formatRupiah(pkg.harga)} · ${pkg.biji} ${unitWord}`;
      info.append(title, sub);

      const ctrl = document.createElement('div');
      ctrl.className = 'qty-row__ctrl';

      const minus = document.createElement('button');
      minus.type = 'button';
      minus.className = 'qty-btn';
      minus.setAttribute('aria-label', `${currentLang === 'en' ? 'Decrease' : 'Kurangi'} ${pkgName(pkg)}`);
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
      plus.setAttribute('aria-label', `${currentLang === 'en' ? 'Increase' : 'Tambah'} ${pkgName(pkg)}`);
      plus.textContent = '+';
      plus.addEventListener('click', () => {
        qtyState[pkg.id] = (qtyState[pkg.id] || 0) + 1;
        updateOrderUI();
        flyBread(plus);
      });

      ctrl.append(minus, val, plus);
      row.append(info, ctrl);
      orderRowsEl.append(row);
    });
  }

  function computeTotals() {
    let totalBiji = 0;
    let totalHarga = 0;
    PACKAGES_DATA.forEach((pkg) => {
      const count = qtyState[pkg.id] || 0;
      totalBiji += count * pkg.biji;
      totalHarga += count * pkg.harga;
    });
    return { totalBiji, totalHarga };
  }

  function getSelectedMethodLabel() {
    const val = (inputMetode && inputMetode.value) || 'pickup';
    if (currentLang === 'en') {
      if (val === 'courier') return 'Instant Courier (Yogyakarta Area)';
      if (val === 'stock') return 'Check Today’s Fresh Bake Stock';
      return 'Pick up at Kampung Bumen Kitchen';
    }
    if (val === 'courier') return 'Kurir Instan Area Yogyakarta';
    if (val === 'stock') return 'Tanya Stok Panggang Hari Ini';
    return 'Ambil di Dapur Gang Bumen';
  }

  function buildOrderMessage(totals) {
    const isEn = currentLang === 'en';
    const nama = (inputNama && inputNama.value.trim()) || (isEn ? 'Customer' : 'Pelanggan');
    const metode = getSelectedMethodLabel();
    const catatan = (inputCatatan && inputCatatan.value.trim()) || '-';

    let tglTeks = isEn ? 'Flexible with kitchen schedule' : 'Menyesuaikan jadwal dapur';
    if (inputTanggal && inputTanggal.value) {
      const parsed = new Date(`${inputTanggal.value}T08:00:00`);
      if (!Number.isNaN(parsed.getTime())) {
        tglTeks = formatDateLocalized(parsed);
      }
    }

    const chosenLines = PACKAGES_DATA.filter((p) => (qtyState[p.id] || 0) > 0).map(
      (p) => `- ${pkgName(p)} x${qtyState[p.id]} (${formatRupiah(p.harga * qtyState[p.id])})`
    );

    if (isEn) {
      const listStr =
        chosenLines.length > 0
          ? chosenLines.join('\n')
          : '- Please share today’s Roti Kembang Waru availability';
      return [
        'Hello Pak Bas & Roti Kembang Waru Kitchen,',
        `I am ${nama} and would like to order Roti Kembang Waru:`,
        '',
        listStr,
        '',
        `Total loaves: ${totals.totalBiji} pcs`,
        `Estimated total: ${formatRupiah(totals.totalHarga)}`,
        `Planned date: ${tglTeks}`,
        `Delivery method: ${metode}`,
        `Note: ${catatan}`,
        '',
        'Thank you!'
      ].join('\n');
    }

    const daftarPesanan =
      chosenLines.length > 0
        ? chosenLines.join('\n')
        : '- Mohon info ketersediaan panggangan Roti Kembang Waru hari ini';

    return [
      'Sugeng siang Pak Bas & Admin Roti Kembang Waru,',
      `Saya ${nama} ingin memesan Roti Kembang Waru:`,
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

  function flyBread(fromEl) {
    if (reducedMotion.matches || !topOrderBtn || !rotiOctofoilImg) return;
    const from = fromEl.getBoundingClientRect();
    const to = topOrderBtn.getBoundingClientRect();
    const bread = document.createElement('span');
    bread.className = 'fly-bread';
    bread.setAttribute('aria-hidden', 'true');
    const img = new Image();
    img.src = rotiOctofoilImg.src;
    img.alt = '';
    bread.append(img);
    bread.style.left = `${from.left + from.width / 2}px`;
    bread.style.top = `${from.top + from.height / 2}px`;
    document.body.append(bread);

    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    const at = (x, y, scale, turn) => `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale}) rotate(${turn}deg)`;
    const flight = bread.animate(
      [
        { transform: at(0, 0, 0.4, 0), opacity: 0 },
        { transform: at(dx * 0.12, -46, 1, 60), opacity: 1, offset: 0.25 },
        { transform: at(dx, dy, 0.35, 360), opacity: 0.9 }
      ],
      { duration: 780, easing: 'cubic-bezier(0.45, 0, 0.3, 1)' }
    );
    flight.onfinish = flight.oncancel = () => bread.remove();
  }

  let shownHarga = 0;
  let hargaFrame = 0;

  function rollHarga(target) {
    cancelAnimationFrame(hargaFrame);
    const from = shownHarga;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / 420));
      shownHarga = t < 1 ? Math.round((from + (target - from) * (1 - Math.pow(1 - t, 3))) / 500) * 500 : target;
      sumHargaEl.textContent = formatRupiah(shownHarga);
      if (t < 1) hargaFrame = requestAnimationFrame(tick);
    };
    hargaFrame = requestAnimationFrame(tick);
  }

  function updateOrderUI() {
    const isEn = currentLang === 'en';
    const unitWord = isEn ? 'pcs' : 'buah';

    PACKAGES_DATA.forEach((pkg) => {
      const badge = orderRowsEl && orderRowsEl.querySelector(`[data-qty-for="${pkg.id}"]`);
      if (badge) badge.textContent = String(qtyState[pkg.id] || 0);
    });

    const totals = computeTotals();
    if (sumBijiEl) sumBijiEl.textContent = `${totals.totalBiji} ${unitWord}`;

    if (topOrderBtn && topOrderLabel && topOrderBadge) {
      const prevBadge = topOrderBadge.textContent;
      topOrderLabel.textContent = I18N[currentLang].topOrderBtn;
      topOrderBadge.textContent = totals.totalBiji > 0 ? String(totals.totalBiji) : '';
      if (prevBadge !== topOrderBadge.textContent && !reducedMotion.matches) {
        topOrderBtn.classList.add('is-popping');
        window.setTimeout(() => topOrderBtn.classList.remove('is-popping'), 240);
      }
    }

    if (sumHargaEl) {
      const nextText = formatRupiah(totals.totalHarga);
      if (sumHargaEl.textContent !== nextText) {
        if (reducedMotion.matches) {
          sumHargaEl.textContent = nextText;
        } else {
          rollHarga(totals.totalHarga);
          sumHargaEl.classList.add('is-bumped');
          window.setTimeout(() => sumHargaEl.classList.remove('is-bumped'), 240);
        }
      }
    }

    if (sumSaranEl) {
      if (totals.totalBiji === 0) {
        sumSaranEl.textContent = isEn ? 'Ask daily stock' : 'Tanya stok harian';
      } else if (totals.totalBiji <= 25) {
        sumSaranEl.textContent = isEn ? 'Available today' : 'Bisa pesan hari ini';
      } else if (totals.totalBiji <= 60) {
        sumSaranEl.textContent = isEn ? 'Order 1 day ahead' : 'Sebaiknya pesan H-1';
      } else {
        sumSaranEl.textContent = isEn ? 'Pre-order 2 days ahead' : 'Pre-order minimal H-2';
      }
    }

    if (sumAwetEl) {
      if (inputTanggal && inputTanggal.value) {
        const base = new Date(`${inputTanggal.value}T08:00:00`);
        if (!Number.isNaN(base.getTime())) {
          base.setDate(base.getDate() + 6);
          sumAwetEl.textContent = formatDateLocalized(base);
        } else {
          sumAwetEl.textContent = isEn ? '5–7 days' : '5–7 hari';
        }
      } else {
        sumAwetEl.textContent = isEn ? '5–7 days' : '5–7 hari';
      }
    }

    if (previewPesan) {
      previewPesan.value = buildOrderMessage(totals);
    }
  }

  function showFeedback(msg) {
    if (feedbackEl) feedbackEl.textContent = msg;
  }

  document.querySelectorAll('[data-add-item]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.addItem;
      if (id && Object.prototype.hasOwnProperty.call(qtyState, id)) {
        qtyState[id] += 1;
        presetBtns.forEach((b) => b.classList.remove('is-selected'));
        updateOrderUI();
        flyBread(btn);
        const pkg = PACKAGES_DATA.find((p) => p.id === id);
        showFeedback(
          currentLang === 'en'
            ? `${pkg ? pkgName(pkg) : 'Package'} added to calculator.`
            : `${pkg ? pkgName(pkg) : 'Paket'} ditambahkan ke kalkulator.`
        );
        btn.classList.add('is-added');
        btn.textContent = I18N[currentLang].addedBtn;
        window.setTimeout(() => {
          btn.classList.remove('is-added');
          btn.textContent = I18N[currentLang].addBtn;
        }, 800);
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
      showFeedback(
        currentLang === 'en'
          ? 'Quick preset applied. Enter your name and pickup date below.'
          : 'Paket cepat diterapkan. Tinggal isi nama dan tanggal ambil.'
      );
    });
  });

  if (resetPesananBtn) {
    resetPesananBtn.addEventListener('click', () => {
      Object.keys(qtyState).forEach((k) => {
        qtyState[k] = 0;
      });
      presetBtns.forEach((b) => b.classList.remove('is-selected'));
      updateOrderUI();
      showFeedback(currentLang === 'en' ? 'Quantities reset to zero.' : 'Jumlah paket direset ke nol.');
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
      const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
      showFeedback(
        currentLang === 'en'
          ? 'Opening WhatsApp with your formatted order...'
          : 'Membuka WhatsApp dengan rincian pesanan Anda...'
      );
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

      if (currentLang === 'en') {
        showFeedback(
          copied
            ? 'Order copied! Opening @rotikembangwaru_pakbas on Instagram...'
            : 'Opening @rotikembangwaru_pakbas. Copy your message from the preview box.'
        );
      } else {
        showFeedback(
          copied
            ? 'Format pesanan disalin! Membuka Instagram @rotikembangwaru_pakbas...'
            : 'Membuka Instagram @rotikembangwaru_pakbas. Salin teks dari pratinjau.'
        );
      }

      window.open('https://www.instagram.com/rotikembangwaru_pakbas/', '_blank', 'noopener,noreferrer');
    });
  }

  /* ---------- 5. LIVE WIB KITCHEN STATUS (STICKY TOP BOX + STORY CARD) ---------- */
  const statusDapurEl = document.getElementById('status-dapur-wib');
  const topStatusTextEl = document.getElementById('top-status-text');

  function updateKitchenStatus() {
    const isEn = currentLang === 'en';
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
      const sep = isEn ? ':' : '.';
      const jamStr = `${String(hour).padStart(2, '0')}${sep}${minute} WIB`;

      let label;
      if (hour >= 11 && hour < 17) {
        label = isEn ? `Hot baking · ${jamStr}` : `Panggang hangat · ${jamStr}`;
      } else if (hour >= 8 && hour < 20) {
        label = isEn ? `Open now · ${jamStr}` : `Buka · ${jamStr}`;
      } else {
        label = isEn ? `Opens 08:00 · ${jamStr}` : `Tutup · Buka 08.00`;
      }

      if (statusDapurEl) statusDapurEl.textContent = label;
      if (topStatusTextEl) topStatusTextEl.textContent = label;
    } catch {
      const fallback = isEn ? 'Open daily 08:00–20:00' : 'Buka 08.00–20.00 WIB';
      if (statusDapurEl) statusDapurEl.textContent = fallback;
      if (topStatusTextEl) topStatusTextEl.textContent = fallback;
    }
  }

  /* ---------- 6. INTERACTIVE ALLEYWAY ROUTE SWITCHER ---------- */
  const routeBtns = [...document.querySelectorAll('.route-tabs__btn')];
  const routeTextEl = document.getElementById('rute-teks');
  let activeRoute = 'mobil';
  let routeTimer = null;

  function renderRouteText(animate = false) {
    const text = ROUTES_DATA[currentLang][activeRoute];
    if (!routeTextEl || !text) return;
    if (routeTimer) clearTimeout(routeTimer);
    if (animate && !reducedMotion.matches) {
      routeTextEl.classList.add('is-swapping');
      routeTimer = window.setTimeout(() => {
        routeTextEl.textContent = text;
        routeTextEl.classList.remove('is-swapping');
      }, 135);
    } else {
      routeTextEl.textContent = text;
    }
  }

  routeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeRoute = btn.dataset.route || 'mobil';
      routeBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderRouteText(true);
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

  /* ---------- 8. APPLY LANGUAGE (ID / EN) INSTANTLY ---------- */
  const langBtns = [...document.querySelectorAll('[data-lang-btn]')];

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'id';
    const dict = I18N[currentLang];

    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.pageDesc);

    langBtns.forEach((btn) => {
      const active = btn.dataset.langBtn === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (key && dict[key] != null) {
        if (el === topBoxToggle && topBoxDrawer && !topBoxDrawer.hidden) {
          el.textContent = dict.menuCloseBtn;
        } else {
          el.textContent = dict[key];
        }
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (key && dict[key] != null) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    const mapKitchenLbl = document.getElementById('map-kitchen-label');
    if (mapKitchenLbl) mapKitchenLbl.textContent = dict.mapKitchen;

    const creditsEl = document.getElementById('footer-credits');
    if (creditsEl) creditsEl.innerHTML = dict.creditsHtml;

    renderStaticStats();
    renderOctofoil();
    selectPetal(activePetal, { instant: true });
    renderOrderRows();
    updateOrderUI();
    updateKitchenStatus();
    renderRouteText(false);
    if (feedbackEl) feedbackEl.textContent = '';

    try {
      localStorage.setItem('pakbas_lang', currentLang);
    } catch {
      /* ignore storage errors */
    }
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.langBtn || 'id';
      if (next !== currentLang) applyLanguage(next);
    });
  });

  /* ---------- INITIALIZE ---------- */
  setDefaultDate();
  applyLanguage(currentLang);
  startAutoTour();
  fitFooterWordmark();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fitFooterWordmark);
  }
  window.addEventListener('resize', fitFooterWordmark);
})();
