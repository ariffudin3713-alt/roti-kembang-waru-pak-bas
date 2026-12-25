(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- 0. BILINGUAL DICTIONARY (ID & EN) ---------- */
  const I18N = {
    id: {
      altHero: 'Tiga roti kembang waru berkelopak delapan berwarna cokelat keemasan di samping cetakan besi tempa dan tungku bara arang',
      altArsip: 'Foto arsip hitam putih gerbang batu berukir kompleks makam di Kotagede',
      altGapura: 'Gapura batu bertingkat dan tembok bata merah Masjid Gedhe Mataram Kotagede di bawah pohon besar',
      altRoti: 'Tampak atas satu buah Roti Kembang Waru delapan kelopak berwarna cokelat keemasan',
      altCetakan: 'Roti kembang waru matang berdampingan dengan cetakan besi delapan kelopak di meja kayu tua',
      altOven: 'Oven kotak plat besi tradisional dengan bara arang menyala di kolong bawah dan di atas tutup besi',
      altBesek: 'Empat buah roti kembang waru keemasan disusun di atas daun pisang dalam anyaman besek bambu',
      altMasjid: 'Pendopo kayu Masjid Gedhe Mataram Kotagede yang menyala hangat di waktu senja',
      altPasar: 'Fasad pintu depan Pasar Legi Kotagede dengan aksara Jawa sebagai patokan utama menuju Kampung Bumen',
      altGang: 'Sudut tembok putih klasik dan tanaman berbunga di gang kawasan pusaka Kotagede Yogyakarta',
      ariaTopBox: 'Fitur cepat dan navigasi',
      ariaStatus: 'Status jam dapur saat ini',
      ariaNav: 'Fitur penting',
      ariaOrder: 'Lompat ke meja pesan roti',
      ariaAsta: 'Delapan unsur Asta Brata',
      ariaWheel: 'Diagram delapan kelopak Roti Kembang Waru',
      ariaPrev: 'Kelopak sebelumnya',
      ariaNext: 'Kelopak berikutnya',
      ariaStages: 'Tahap pembuatan roti',
      ariaPresets: 'Pilihan cepat skenario pesanan',
      ariaRows: 'Pengatur jumlah paket',
      ariaMap: 'Peta skematik lorong Pasar Legi menuju Kampung Bumen',
      ariaRoute: 'Pilih kendaraan menuju lokasi',
      mapTitle: 'Skema lorong dari Pasar Legi Kotagede ke Dapur Pak Bas di Kampung Bumen KG III/452',
      lblPreview: 'Pratinjau pesan otomatis ke penjual',
      errPast: 'Tanggal ambil sudah lewat. Pilih hari ini atau sesudahnya.',
      errLead1: 'Pesanan di atas 25 buah perlu dipesan minimal H-1. Ganti tanggal ambil.',
      errLead2: 'Pesanan di atas 60 buah perlu dipesan minimal H-2. Ganti tanggal ambil.',
      pageTitle: 'Roti Kembang Waru Pak Bas — Warisan Panggang Arang Kotagede Sejak 1983',
      pageDesc:
        'Roti manis delapan kelopak warisan Mataram Islam yang dipanggang bara arang oleh Pak Basiran Basis Hargito dan Bu Gidah di Kampung Bumen, Kotagede, Yogyakarta sejak 1983.',
      skipLink: 'Lewati ke isi utama',
      navFilosofi: '8 Kelopak',
      navDapur: 'Tungku Arang',
      navPesan: 'Menu & Pesan',
      navRute: 'Rute Gang',
      navTanya: 'Tanya',
      topOrderBtn: 'Pesan',
      menuBtn: 'Menu',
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
      drawCeritaSub: 'Seniman gamelan yang membuat roti',
      drawTanyaTitle: 'Tanya Jawab',
      drawTanyaSub: 'Daya tahan & jam panggang',
      heroLead: 'Roti manis delapan kelopak khas Kotagede, dipanggang dengan bara arang oleh Pak Bas dan Bu Gidah sejak 1983. Rp2.500 per buah.',
      heroCta: 'Pesan roti',
      heroSubCta: 'Lihat rute ke dapur',
      introTitle: 'Roti tua dari Kotagede',
      introStmt: 'Dahulu sajian bangsawan Mataram Islam. Kini dipanggang setiap hari di Kampung Bumen.',
      introBody: 'Bentuknya meniru bunga pohon waru di sekitar Pasar Legi Kotagede. Bahannya telur ayam kampung, terigu, gula, dan mentega.',
      introCap1: 'Gerbang kompleks makam di Kotagede. Foto arsip Foto Zindler, koleksi KITLV.',
      introCap2: 'Gapura Masjid Gedhe Mataram Kotagede.',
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
      adonBody: 'Takarannya tidak berubah sejak panggangan pertama. Teksturnya padat, lembut, dan cocok ditemani teh.',
      gotoBakar: 'Lanjut ke tahap Bakar',
      bakarLead:
        'Adonan dituang ke cetakan besi delapan kelopak, lalu masuk oven plat dengan bara arang menyala di bawah dan di atas tutupnya.',
      bakarBody: 'Panas dari dua arah membuat tiap kelopak matang merata.',
      gotoKemas: 'Lanjut ke tahap Kemas',
      kemasLead:
        'Roti didinginkan alami di rak kayu agar uapnya tuntas, lalu ditata ke kotak oleh-oleh atau besek bambu daun pisang.',
      kemasBody: 'Tidak perlu masuk kulkas. Roti tahan 5–7 hari di suhu ruang, cukup untuk dibawa ke luar kota.',
      gotoPesan: 'Pesan roti',
      craftNote: 'Gambar roti dan tungku di halaman ini adalah ilustrasi, bukan foto dapur Pak Bas.',
      voicesTitle: 'Kata yang sudah mencicipi',
      voicesMaps: 'Cari ulasan di Google Maps',
      voice1: '“Rasanya otentik, legendaris, tidak ada di tempat lain, dan hanya ada di Yogya.”',
      voice1By: 'Maria, pembeli dari Jakarta, kepada',
      voice2: '“Perpaduan yang cocok untuk teman minum teh di sore hari.”',
      voice2By: 'Brigitta Adelia Dewandari, reporter',
      menuTitle: 'Menu & pesan',
      menuSub: 'Hanya satu rasa. Atur jumlahnya di sini, lalu kirim pesanan lewat WhatsApp.',
      orderTitle: 'Rincian pesanan',
      resetBtn: 'Reset',
      preset1: 'Oleh-oleh (2 kotak)',
      preset2: 'Hantaran (2 besek)',
      preset3: 'Syukuran (50 buah)',
      sumCountLabel: 'Total roti',
      sumTipLabel: 'Saran pesan',
      sumFreshLabel: 'Awet sampai',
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
      aboutTitle: 'Pak Bas dan Bu Gidah',
      aboutLead: 'Sebelum membuat roti, Pak Basiran Basis Hargito dikenal sebagai seniman gamelan dan teater rakyat Kotagede. Bersama Bu Gidah, ia menerima tamu yang mampir mencicipi roti sambil berbincang sejarah lokal.',
      aboutCaption: 'Masjid Gedhe Mataram Kotagede, salah satu tempat parkir sebelum jalan kaki ke dapur.',
      mapKitchen: 'Dapur Pak Bas (KG III/452)',
      mapWalk: '4 menit · 280 m',
      mapNorth: 'U',
      fact4Label: 'Dapur sekarang',
      visitTitle: 'Rute ke Gang Bumen',
      routeCar: 'Bawa mobil',
      routeBike: 'Naik motor',
      routeWalk: 'Jalan kaki',
      hoursOpenLbl: 'Jam buka harian',
      hoursBakeLbl: 'Jam panggang',
      mapsBtn: 'Buka Google Maps',
      visitOrderLink: 'Pesan dulu sebelum mampir',
      faqTitle: 'Tanya jawab dapur',
      q1: 'Tahan berapa lama kalau dibawa ke luar kota?',
      a1: 'Tahan 5 sampai 7 hari di suhu ruang yang sejuk, tanpa masuk kulkas.',
      q2: 'Apakah ada varian rasa atau topping?',
      a2: 'Tidak ada. Pak Bas dan Bu Gidah hanya membuat satu rasa, dari resep yang sama sejak awal.',
      q3: 'Harus pesan dulu sebelum datang ke dapur?',
      a3: 'Beli eceran atau 1–2 kotak bisa langsung mampir di jam buka. Untuk pesanan di atas 25 buah, kabari H-1 atau H-2 agar disiapkan panggangan baru.',
      q4: 'Jam berapa waktu terbaik melihat proses panggang?',
      a4: 'Sekitar pukul 11.00 sampai 17.00 WIB, saat tungku menyala dan roti baru keluar dari cetakan.',
      ftCol1: 'Rumah Produksi',
      ftCol2: 'Halaman ini',
      ftLink1: 'Asal-usul roti',
      ftLink2: '8 Kelopak',
      ftLink3: 'Tungku Arang',
      ftLink4: 'Menu & Pesan',
      ftCol3: 'Kontak & Lokasi',
      ftLinkWa: 'WhatsApp +62 896-3740-0650',
      ftLinkMap: 'Titik Google Maps',
      ftCol4: 'Jam Dapur',
      ftOpenDaily: 'Buka setiap hari',
      ftBakeHours: 'Panggang 11.00 – 17.00',
      ftLegal:
        'Roti Kembang Waru Pak Bas · Basiran Basis Hargito & Bu Gidah · Kampung Bumen Kotagede Yogyakarta · Karya Kompetisi VibeIT 2026 UII.',
      creditsHtml:
        'Foto kawasan Kotagede: <a href="https://commons.wikimedia.org/w/index.php?curid=165316270">“Pintu depan Pasar Legi Kotagede”</a> oleh Meniirtjakarintan (<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>), <a href="https://commons.wikimedia.org/wiki/Special:Redirect/page/110488559">“Masjid Gedhe Mataram Kotagede”</a> oleh Arry gunawan (<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>), <a href="https://commons.wikimedia.org/w/index.php?curid=103508592">“Poort van de begraafplaats te Kotagede, KITLV 54354”</a> oleh Foto Zindler (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>), <a href="https://commons.wikimedia.org/wiki/File:Kawasan_Roemah_Indisch_Kotagede_Yogyakarta.jpg">“Kawasan Roemah Indisch Kotagede Yogyakarta”</a> oleh Aqilla Rahmi (<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>), dan <a href="https://commons.wikimedia.org/w/index.php?curid=81357497">“Gapura Masjid Agung Kotagede”</a> oleh Fandy Aprianto Rohman (<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>) via Wikimedia Commons. Visual ilustrasi roti dan tungku dibuat khusus untuk karya kompetisi VibeIT 2026.'
    },
    en: {
      altHero: 'Three golden eight-petaled kembang waru breads beside a wrought-iron mold and a charcoal hearth',
      altArsip: 'Black and white archive photo of the carved stone gate of a burial complex in Kotagede',
      altGapura: 'Tiered stone gateway and red brick wall of the Great Mataram Mosque of Kotagede under a large tree',
      altRoti: 'Top view of one golden eight-petaled Roti Kembang Waru',
      altCetakan: 'Baked kembang waru bread next to an eight-petaled iron mold on an old wooden table',
      altOven: 'Traditional sheet-iron box oven with glowing charcoal underneath and on top of the lid',
      altBesek: 'Four golden kembang waru breads on banana leaves in a woven bamboo besek',
      altMasjid: 'Warmly lit wooden pavilion of the Great Mataram Mosque of Kotagede at dusk',
      altPasar: 'Front entrance of Pasar Legi Kotagede with Javanese script, the main landmark on the way to Kampung Bumen',
      altGang: 'Classic white wall and flowering plants in a lane of the Kotagede heritage area, Yogyakarta',
      ariaTopBox: 'Quick features and navigation',
      ariaStatus: 'Current kitchen status',
      ariaNav: 'Main sections',
      ariaOrder: 'Jump to the order desk',
      ariaAsta: 'Eight elements of Asta Brata',
      ariaWheel: 'Eight-petal diagram of Roti Kembang Waru',
      ariaPrev: 'Previous petal',
      ariaNext: 'Next petal',
      ariaStages: 'Bread making stages',
      ariaPresets: 'Quick order presets',
      ariaRows: 'Package quantities',
      ariaMap: 'Schematic map of the lane from Pasar Legi to Kampung Bumen',
      ariaRoute: 'Choose how you get there',
      mapTitle: 'Lane map from Pasar Legi Kotagede to Pak Bas’s kitchen in Kampung Bumen KG III/452',
      lblPreview: 'Preview of the automatic message to the seller',
      errPast: 'That pickup date has passed. Choose today or later.',
      errLead1: 'Orders above 25 pieces need at least 1 day. Change the pickup date.',
      errLead2: 'Orders above 60 pieces need at least 2 days. Change the pickup date.',
      pageTitle: 'Roti Kembang Waru Pak Bas — Charcoal-Baked Heritage Bread in Kotagede Since 1983',
      pageDesc:
        'Eight-petaled Javanese heritage sweet bread baked over wood charcoal by Pak Basiran Basis Hargito and Bu Gidah in Kampung Bumen, Kotagede, Yogyakarta since 1983.',
      skipLink: 'Skip to main content',
      navFilosofi: '8 Petals',
      navDapur: 'Charcoal Oven',
      navPesan: 'Menu & Order',
      navRute: 'Alley Route',
      navTanya: 'FAQ',
      topOrderBtn: 'Order',
      menuBtn: 'Menu',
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
      drawCeritaSub: 'A gamelan player who bakes',
      drawTanyaTitle: 'Kitchen FAQ',
      drawTanyaSub: 'Shelf life & baking hours',
      heroLead: 'Eight-petaled sweet bread from Kotagede, baked over charcoal by Pak Bas and Bu Gidah since 1983. Rp2,500 each.',
      heroCta: 'Order bread',
      heroSubCta: 'See kitchen route',
      introTitle: 'An old bread from Kotagede',
      introStmt: 'Once served to Mataram Islam nobility. Now baked every day in Kampung Bumen.',
      introBody: 'Its shape follows the waru flowers around Pasar Legi Kotagede. It is made with free-range eggs, flour, sugar, and butter.',
      introCap1: 'Gate of the Kotagede burial complex. Archive photo by Foto Zindler, KITLV collection.',
      introCap2: 'Gateway of the Great Mataram Mosque of Kotagede.',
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
      adonBody: 'The proportions have not changed since the first batch. The crumb is dense, soft, and good with tea.',
      gotoBakar: 'Continue to Bake stage',
      bakarLead:
        'Batter fills eight-petaled iron molds inside a handmade sheet-iron oven heated by glowing charcoal underneath and on top.',
      bakarBody: 'Heat from both sides bakes every petal evenly.',
      gotoKemas: 'Continue to Pack stage',
      kemasLead:
        'Fresh loaves cool naturally on wooden racks before packing into gift boxes or woven bamboo besek lined with banana leaves.',
      kemasBody: 'No fridge needed. The bread keeps 5–7 days at room temperature, long enough to travel.',
      gotoPesan: 'Order bread',
      craftNote: 'Bread and oven images on this page are illustrations, not photos of Pak Bas’s kitchen.',
      voicesTitle: 'From those who have tasted it',
      voicesMaps: 'Find reviews on Google Maps',
      voice1: '“The taste is authentic, legendary, found nowhere else, and only in Yogya.”',
      voice1By: 'Maria, a customer from Jakarta (translated), to',
      voice2: '“A combination that goes well with afternoon tea.”',
      voice2By: 'Brigitta Adelia Dewandari, reporter (translated),',
      menuTitle: 'Menu & order',
      menuSub: 'One flavour only. Set the quantities here, then send the order on WhatsApp.',
      orderTitle: 'Your order',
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
      aboutTitle: 'Pak Bas and Bu Gidah',
      aboutLead: 'Before he baked bread, Pak Basiran Basis Hargito was known in Kotagede for gamelan and folk theatre. He and Bu Gidah welcome guests who stop by to taste the bread and talk about local history.',
      aboutCaption: 'Masjid Gedhe Mataram Kotagede, one of the places to park before walking to the kitchen.',
      mapKitchen: 'Pak Bas Kitchen (KG III/452)',
      mapWalk: '4 min · 280 m',
      mapNorth: 'N',
      fact4Label: 'Kitchen now',
      visitTitle: 'Alley route & hours',
      routeCar: 'By car',
      routeBike: 'By motorbike',
      routeWalk: 'On foot',
      hoursOpenLbl: 'Open daily',
      hoursBakeLbl: 'Baking hours',
      mapsBtn: 'Open Google Maps',
      visitOrderLink: 'Reserve ahead before visiting',
      faqTitle: 'Common questions',
      q1: 'How long does the bread stay fresh for travel?',
      a1: 'It keeps 5 to 7 days at cool room temperature, no fridge required.',
      q2: 'Are there other flavours or toppings?',
      a2: 'No. Pak Bas and Bu Gidah make one flavour, from the same recipe they started with.',
      q3: 'Should I pre-order before visiting the kitchen?',
      a3: 'For single pieces or 1–2 boxes, feel free to stop by during opening hours. For orders above 25 pieces, message 1–2 days ahead for a dedicated bake.',
      q4: 'When is the best time to watch the charcoal baking?',
      a4: 'Between 11:00 and 17:00 WIB, when the oven is lit and new loaves come out of the molds.',
      ftCol1: 'Home Bakery',
      ftCol2: 'On this page',
      ftLink1: 'Where it comes from',
      ftLink2: '8 Petals',
      ftLink3: 'Charcoal Oven',
      ftLink4: 'Menu & Order',
      ftCol3: 'Contact & Map',
      ftLinkWa: 'WhatsApp +62 896-3740-0650',
      ftLinkMap: 'Google Maps Pin',
      ftCol4: 'Kitchen Hours',
      ftOpenDaily: 'Open every day',
      ftBakeHours: 'Baking 11:00 – 17:00',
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
    { id: 'satuan', namaId: 'Satuan Hangat Tungku', namaEn: 'Single Warm Loaf', descId: 'Beli satu dulu untuk mencicipi.', descEn: 'Buy one first to taste.', biji: 1, harga: 2500 },
    { id: 'kotak10', namaId: 'Kotak Oleh-Oleh Isi 10', namaEn: 'Souvenir Box of 10', descId: 'Kotak rapi praktis dibawa keluar kota.', descEn: 'Neat travel box ideal for out-of-town trips.', biji: 10, harga: 25000 },
    { id: 'kotak20', namaId: 'Kotak Keluarga Isi 20', namaEn: 'Family Box of 20', descId: 'Teman teh sore dan suguhan tamu rumah.', descEn: 'Made for afternoon tea and welcoming guests.', biji: 20, harga: 50000 },
    { id: 'besek16', namaId: 'Besek Bambu Isi 16', namaEn: 'Bamboo Besek of 16', descId: 'Anyaman besek daun pisang untuk hantaran.', descEn: 'Woven bamboo basket with banana leaf lining.', biji: 16, harga: 45000 },
    { id: 'kenduri50', namaId: 'Paket Kenduri 50 Buah', namaEn: 'Gathering Pack of 50', descId: 'Arisan, syukuran, pengajian (pesan H-1).', descEn: 'Community feasts & gatherings (order D-1).', biji: 50, harga: 120000 },
    { id: 'hajatan100', namaId: 'Paket Hajatan 100 Buah', namaEn: 'Ceremony Pack of 100', descId: 'Pernikahan & acara adat besar (pesan H-2).', descEn: 'Weddings & cultural celebrations (order D-2).', biji: 100, harga: 235000 }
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

  /* ---------- 2. CHARCOAL EMBERS ---------- */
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

  const MANUAL_PAUSE_MS = 6500;
  let activePetal = 0;
  let cumulativeStep = 0;
  let isTouring = false;
  let resumeTimer = null;
  let swapTimer = null;
  let isPointerInside = false;
  let isWheelVisible = true;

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

  function syncTourPause() {
    if (filosofiProgress) filosofiProgress.classList.toggle('is-paused', isPointerInside || !isWheelVisible);
  }

  // The bar is the tour's clock: when it fills, the next petal comes, so pausing it pauses both
  function restartProgressBar() {
    if (!filosofiProgress) return;
    filosofiProgress.classList.remove('is-running');
    void filosofiProgress.offsetWidth;
    filosofiProgress.classList.add('is-running');
    syncTourPause();
  }

  if (filosofiProgress) {
    filosofiProgress.addEventListener('animationend', () => {
      if (isTouring) selectPetal(activePetal + 1, { forward: true });
    });
  }

  // Hold the tallest text's height so the page below never jumps when the text changes
  function reserveHeight(el, fills) {
    if (!el) return;
    const probe = el.cloneNode(true);
    probe.style.cssText = `position:absolute;visibility:hidden;min-height:0;width:${el.offsetWidth}px`;
    el.after(probe);
    const heights = fills.map((fill) => {
      fill(probe);
      return probe.offsetHeight;
    });
    probe.remove();
    el.style.minHeight = `${Math.max(...heights)}px`;
  }

  function reserveTextHeights() {
    reserveHeight(
      filosofiKonten,
      getPetalsList().map((data) => (probe) => {
        probe.querySelector('#filosofi-nama').textContent = data.nama;
        probe.querySelector('#filosofi-jawa').textContent = data.jawa;
        probe.querySelector('#filosofi-makna').textContent = data.makna;
      })
    );
    reserveHeight(
      document.getElementById('rute-teks'),
      Object.values(ROUTES_DATA[currentLang]).map((text) => (probe) => {
        probe.textContent = text;
      })
    );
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
    const prevStep = cumulativeStep;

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
    // shortcut: the centre loaf is held still for now; uncomment to let it turn with the wheel again
    // if (rotiOctofoilImg) rotiOctofoilImg.style.setProperty('--bread-rot', `${deg}deg`);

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
      filosofiKonten.style.setProperty('--dir', cumulativeStep < prevStep ? '-1' : '1');
      filosofiKonten.classList.remove('is-entering');
      filosofiKonten.classList.add('is-leaving');
      swapTimer = window.setTimeout(() => {
        applyFilosofiText(data);
        filosofiKonten.classList.remove('is-leaving');
        filosofiKonten.classList.add('is-entering');
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            filosofiKonten.classList.remove('is-entering');
          });
        });
      }, 180);
    } else {
      applyFilosofiText(data);
    }

    if (isTouring) restartProgressBar();
  }

  function clearAutoTimers() {
    isTouring = false;
    if (resumeTimer) {
      clearTimeout(resumeTimer);
      resumeTimer = null;
    }
  }

  // Runs under reduced motion too (owner's choice): phones with animations off would otherwise show a still wheel
  function startAutoTour() {
    clearAutoTimers();
    isTouring = true;
    restartProgressBar();
  }

  function handleManualPetal(targetIndex, opts = {}) {
    clearAutoTimers();
    if (filosofiProgress) filosofiProgress.classList.remove('is-running', 'is-paused');
    selectPetal(targetIndex, opts);
    resumeTimer = window.setTimeout(startAutoTour, MANUAL_PAUSE_MS);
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
      syncTourPause();
    };
    const resumeHover = () => {
      isPointerInside = false;
      syncTourPause();
    };
    const stageEl = filosofiSection.querySelector('.showcase__stage');
    const navEl = filosofiSection.querySelector('.petal-nav');
    if (stageEl && 'IntersectionObserver' in window) {
      new IntersectionObserver(
        ([entry]) => {
          isWheelVisible = entry.isIntersecting;
          syncTourPause();
        },
        { threshold: 0.2 }
      ).observe(stageEl);
    }
    [stageEl, navEl].forEach((el) => {
      if (!el) return;
      el.addEventListener('pointerenter', pauseHover);
      el.addEventListener('pointerleave', resumeHover);
    });
  }

  /* ---------- 3B. INTERACTIVE CHARCOAL OVEN STAGE TABS (DESKTOP & MOBILE) ---------- */
  const craftTabBtns = [...document.querySelectorAll('[data-craft-tab]')];
  const craftPanels = [...document.querySelectorAll('[data-craft-panel]')];

  function selectCraftStage(stageKey) {
    craftTabBtns.forEach((btn) => {
      const active = btn.dataset.craftTab === stageKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    craftPanels.forEach((panel) => {
      const active = panel.dataset.craftPanel === stageKey;
      panel.classList.toggle('is-active', active);
    });
  }

  craftTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectCraftStage(btn.dataset.craftTab || 'adon'));
  });

  document.querySelectorAll('[data-craft-goto]').forEach((btn) => {
    btn.addEventListener('click', () => selectCraftStage(btn.dataset.craftGoto || 'adon'));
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

  function markPreset(selected) {
    presetBtns.forEach((b) => {
      b.classList.toggle('is-selected', b === selected);
      b.setAttribute('aria-pressed', String(b === selected));
    });
  }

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

  // Local calendar date, `days` from today, in the format a date input uses
  function isoDate(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function setDefaultDate() {
    if (!inputTanggal) return;
    inputTanggal.min = isoDate(0);
    inputTanggal.value = isoDate(1);
  }

  // An empty date is allowed: the message then says the kitchen's schedule decides
  function blockedByDate(totalBiji) {
    const value = inputTanggal && inputTanggal.value;
    if (!value) return false;
    const lead = totalBiji > 60 ? 2 : totalBiji > 25 ? 1 : 0;
    const key = value < isoDate(0) ? 'errPast' : value < isoDate(lead) ? `errLead${lead}` : '';
    if (!key) return false;
    showFeedback(I18N[currentLang][key]);
    inputTanggal.focus();
    return true;
  }

  function renderOrderRows() {
    if (!orderRowsEl) return;
    orderRowsEl.innerHTML = '';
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
      sub.textContent = currentLang === 'en' ? pkg.descEn : pkg.descId;
      info.append(title, sub);

      const price = document.createElement('span');
      price.className = 'qty-row__price nums';
      price.textContent = formatRupiah(pkg.harga);

      const ctrl = document.createElement('div');
      ctrl.className = 'qty-row__ctrl';

      const minus = document.createElement('button');
      minus.type = 'button';
      minus.className = 'qty-btn';
      minus.setAttribute('aria-label', `${currentLang === 'en' ? 'Decrease' : 'Kurangi'} ${pkgName(pkg)}`);
      minus.textContent = '−';
      minus.addEventListener('click', () => {
        qtyState[pkg.id] = Math.max(0, (qtyState[pkg.id] || 0) - 1);
        markPreset(null);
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
        markPreset(null);
        updateOrderUI();
        flyBread(plus);
      });

      ctrl.append(minus, val, plus);
      row.append(info, price, ctrl);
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
      'Nuwun sewu Pak Bas & Admin Roti Kembang Waru,',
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
    // One sampled curve: rises off the button, then glides into the order button without a corner
    const frames = Array.from({ length: 25 }, (_, i) => {
      const t = i / 24;
      const bend = 2 * t * (1 - t);
      const x = bend * dx * 0.2 + t * t * dx;
      const y = bend * (dy * 0.5 - 90) + t * t * dy;
      const scale = 0.35 + 0.65 * Math.sin(Math.PI * t ** 0.6);
      return {
        transform: `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale}) rotate(${t * 300}deg)`,
        opacity: Math.min(1, t * 6, (1 - t) * 6)
      };
    });
    const flight = bread.animate(frames, { duration: 950, easing: 'cubic-bezier(0.45, 0, 0.4, 1)' });
    flight.onfinish = flight.oncancel = () => bread.remove();
  }

  let shownHarga = computeTotals().totalHarga; // matches the price already in the HTML
  let hargaFrame = 0;

  function rollHarga(target) {
    cancelAnimationFrame(hargaFrame);
    const from = shownHarga;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - start) / 600));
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
          shownHarga = totals.totalHarga;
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
          sumAwetEl.textContent = isEn ? '5–7 days after pickup' : '5–7 hari setelah diambil';
        }
      } else {
        sumAwetEl.textContent = isEn ? '5–7 days after pickup' : '5–7 hari setelah diambil';
      }
    }

    if (previewPesan) {
      previewPesan.value = buildOrderMessage(totals);
    }
  }

  function showFeedback(msg) {
    if (feedbackEl) feedbackEl.textContent = msg;
  }

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      Object.keys(qtyState).forEach((k) => {
        qtyState[k] = 0;
      });
      markPreset(btn);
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
      markPreset(null);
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
      if (blockedByDate(totals.totalBiji)) return;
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
      if (blockedByDate(totals.totalBiji)) return;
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
        label = isEn ? 'Closed · opens 08:00' : 'Tutup · buka 08.00';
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
      }, 160);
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

  /* ---------- 8. APPLY LANGUAGE (ID / EN) ---------- */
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

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => el.setAttribute('alt', dict[el.dataset.i18nAlt]));
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', dict[el.dataset.i18nAria]));

    const mapKitchenLbl = document.getElementById('map-kitchen-label');
    if (mapKitchenLbl) mapKitchenLbl.textContent = dict.mapKitchen;

    const creditsEl = document.getElementById('footer-credits');
    if (creditsEl) creditsEl.innerHTML = dict.creditsHtml;

    renderOctofoil();
    selectPetal(activePetal, { instant: true });
    renderOrderRows();
    updateOrderUI();
    updateKitchenStatus();
    renderRouteText(false);
    reserveTextHeights();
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
      if (next === currentLang) return;
      // Cross-fade the old text into the new; instant where unsupported or motion is reduced
      if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        applyLanguage(next);
        return;
      }
      document.startViewTransition(() => applyLanguage(next));
    });
  });

  /* ---------- INITIALIZE ---------- */
  setDefaultDate();
  applyLanguage(currentLang);
  startAutoTour();
  setInterval(updateKitchenStatus, 30000);
  fitFooterWordmark();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      fitFooterWordmark();
      reserveTextHeights();
    });
  }
  window.addEventListener('resize', () => {
    fitFooterWordmark();
    reserveTextHeights();
  });
})();
