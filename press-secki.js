/* Basin verisi ve kartlari: press.html (Selected Press + All Press) ve index.html (Press)
   buradan beslenir. Seckiyi degistirmek icin yalniz "selected" dizisini duzenle; kapagi
   olan haber "covers"tan gorselini alir (dizi verilirse sirayla doner), olmayanin kutusu
   bos kalir. "published" yalniz siralama icindir, ekranda gorunmez.
   Degistirince iki html'deki ?v= sayisini artir ki tarayicilar yenisini alsin. */
(function(){
  const veri = {
    "selected": [
      {"id": "S01", "coverSubject": "Vizör"},
      {"id": "S04", "coverSubject": "Gözetimin Gölgesinde — Vizör"},
      {"id": "S03", "coverSubject": "Vizör — sergi detayı"},
      {"id": "S02", "coverSubject": "BASE 2023 — İnteraktif-Akıllı Yazı Karakteri Tasarımı"},
      {"id": "S06", "coverSubject": "Eşik — İstanbul"},
      {"id": "P02", "coverSubject": "Niyetler 2 — katalog kapağı"}
    ],
    "covers": {
      "S01": {"src": "images/press-vizor-vogue.jpg", "w": 1420, "h": 986},
      "S04": {"src": "images/press-vizor-artful.jpg", "w": 1800, "h": 1200},
      "S02": {"src": "images/press-base-2023.jpg", "w": 1800, "h": 1200},
      "S06": {"src": "images/press-esik.jpg", "w": 1104, "h": 1104},
      "P02": {"src": "images/press-niyetler-2.jpg", "w": 1125, "h": 1125},
      "S03": {"src": "images/press-vizor-piksel.jpg", "w": 1500, "h": 841}
    },
    "articles": [
      {"id": "A01", "publisher": "Artful Living", "title": "Geçmiş ile Gelecek Arasında: Eşik Sergisi", "year": 2026, "url": "https://www.artfulliving.com.tr/sanat/gecmis-ile-gelecek-arasinda-esik-sergisi-i-35096", "published": "2026-07-28"},
      {"id": "A07", "publisher": "Kültür İstanbul", "title": "Ne Var Ne Yok?", "year": 2026, "url": "https://kultur.istanbul/ne-var-ne-yok-81/", "published": "2026-07-08"},
      {"id": "A02", "publisher": "Artful Living", "title": "Eşik Sergisi Mardin’den Sonra İstanbul’da", "year": 2026, "url": "https://www.artfulliving.com.tr/gundem/esik-sergisi-mardinden-sonra-istanbulda-i-35004", "published": "2026-07-03"},
      {"id": "A06", "publisher": "Alem", "title": "Temmuz 2026’da Kaçırılmaması Gereken Sergiler", "year": 2026, "url": "https://www.alem.com.tr/sergiler/temmuz-2026da-kacirilmamasi-gereken-sergiler-1087820", "published": "2026-06-30"},
      {"id": "A08", "publisher": "Sanat Tasarım Gazetesi", "title": "Mekânsal Akıl Yürütmeler: Yaratıcı Eğitimde Disiplinlerarası Yaklaşımlar", "year": 2025, "url": "https://sanattasarimgazetesi.com/?p=88027", "published": "2025-12-11"},
      {"id": "A05", "publisher": "ArtTV", "title": "Eşik — Galeri/Miz", "year": 2026, "url": "https://www.arttv.com.tr/amp/sergiler/diger/esik-galeri-miz", "published": "2026-06-22"},
      {"id": "A03", "publisher": "Artful Living", "title": "Galeri/Miz, Eşik Sergisiyle Mardin Meyman Sanatevi’nde", "year": 2026, "url": "https://www.artfulliving.com.tr/gundem/galeri-miz-esik-sergisiyle-mardin-meyman-sanatevinde-i-34818", "published": "2026-05-22"},
      {"id": "A10", "publisher": "ArtTV", "title": "Kaan Tanhan — Vizör — Galeri/Miz", "year": 2026, "url": "https://www.arttv.com.tr/sergiler/diger/kaan-tanhan-vizor-galerimiz", "published": "2026-02-25"},
      {"id": "S06", "publisher": "T24", "title": "Eşik Sergisi İstanbul’da Sanatseverlerle Buluşuyor", "year": 2026, "url": "https://t24.com.tr/kultur-sanat/esik-sergisi-istanbulda-sanatseverlerle-bulusuyor%2C1332503", "published": null},
      {"id": "A04", "publisher": "Sanat Okur", "title": "Eşik Mardin’deki İlk Gösteriminin Ardından İstanbul’da", "year": 2026, "url": "https://sanatokur.com/esik-mardindeki-ilk-gosteriminin-ardindan-istanbulda/", "published": null},
      {"id": "P02", "publisher": "Akbank Sanat", "title": "Niyetler II — Sergi Kataloğu", "year": 2024, "url": "https://www.akbanksanat.com/content/file/aksanat.2024.0037niyetler2sergisikatalogv4_web.pdf#page=6", "published": null},
      {"id": "N1", "publisher": "BASE İstanbul", "title": "Inline — Baselected 2024", "year": 2024, "url": "https://www.base.ist/eser/inline/", "published": null, "order": "2024-11-28"},
      {"id": "N3", "publisher": "Galeri/Miz", "title": "Artweeks Istanbul 2024", "year": 2024, "url": "https://galerimiz.com/fuarlar/", "published": null, "order": "2024-10-01"},
      {"id": "N2", "publisher": "Unlimited", "title": "Artweeks Istanbul X — Sanatçı Listesi", "year": 2024, "url": "https://www.unlimitedrag.com/_files/ugd/9c95f9_bce2265273b543afb332e116a5345ded.pdf#page=14", "published": null, "order": "2024-09-26"},
      {"id": "A12", "publisher": "Milliyet Sanat", "title": "Canlandıranlar Festivali İstanbul’u Büyülemeye Geliyor", "year": 2024, "url": "https://www.milliyetsanat.com/haberler/diger/canlandiranlar-festivali-istanbul-u-buyulemeye-geliyor/17367", "published": "2024-10-07"},
      {"id": "S05", "publisher": "Time Out", "title": "Vizör", "year": 2024, "url": "https://www.timeout.com/istanbul/tr/sanat/vizor", "published": "2024-06-10"},
      {"id": "S04", "publisher": "Artful Living", "title": "Gözetimin Gölgesinde: Gözetim, Sanat ve Alternatif Gelecek", "year": 2024, "url": "https://artfulliving.com.tr/tr/sanat/gozetimin-golgesinde-gozetim-sanat-ve-alternatif-gelecek/30382", "published": "2024-06-04"},
      {"id": "S01", "publisher": "Vogue Türkiye", "title": "Sanatçı Kaan Tanhan’ın İlk Kişisel Sergisi “Vizör”", "year": 2024, "url": "https://vogue.com.tr/sanat/sanatci-kaan-tanhanin-ilk-kisisel-sergisi-vizor-sanatseverlerle-bulusuyor", "published": "2024-06-03"},
      {"id": "A11", "publisher": "Artful Living", "title": "Kaan Tanhan’ın İlk Sergisi “Vizör” Galeri/Miz’de", "year": 2024, "url": "https://www.artfulliving.com.tr/gundem/kaan-tanhanin-ilk-sergisi-vizor-galeri-mizde-i-30208", "published": "2024-05-08"},
      {"id": "S03", "publisher": "Piksel.Bülten", "title": "Okudum, Anladım, Kabul Ediyorum: Vizör", "year": 2024, "url": "https://www.pikselbulten.com/posts/okudum-anladim-kabul-ediyorum", "published": null},
      {"id": "A09", "publisher": "Sanat Okur", "title": "Kaan Tanhan’ın İlk Kişisel Sergisi “Vizör” Galeri/Miz’de", "year": 2024, "url": "https://sanatokur.com/kaan-tanhanin-ilk-kisisel-sergisi-vizor-galeri-mizde/", "published": null},
      {"id": "S02", "publisher": "Argonotlar", "title": "BASE 2023’ün Öne Çıkan 10 Sanatçısı", "year": 2023, "url": "https://argonotlar.com/base-2023un-one-cikan-10-sanatcisi/#:~:text=%C3%A7a%C4%9Fda%C5%9F%20sanat%20platformunda", "urlDar": "https://argonotlar.com/base-2023un-one-cikan-10-sanatcisi/#:~:text=bulundum.%20Ortaya%20%C3%A7%C4%B1kan", "published": "2023-12-15"},
      {"id": "A14", "publisher": "Mimarizm", "title": "42. Grafik Tasarım Sergisi Açıldı", "year": 2023, "url": "https://www.mimarizm.com/etkinlikler/sergiler/42-grafik-tasarim-sergisi-acildi_136408", "published": "2023-12-13"},
      {"id": "A13", "publisher": "Gazete Kadıköy", "title": "Yaşasın Animasyon", "year": 2023, "url": "https://www.gazetekadikoy.com.tr/kultur-sanat/yasasin-animasyon", "published": "2023-02-07"},
      {"id": "A16", "publisher": "Independent Türkçe", "title": "Sinema ve Festival Gündemi", "year": 2022, "url": "https://www.indyturk.com/node/564321/k%C3%BClt%C3%BCr/ev-sinemas%C4%B1ndan-vizyona-bu-hafta-alt%C4%B1n-portakala-damgas%C4%B1n%C4%B1-vuran-bir-film-fareli", "published": "2022-10-15"}
    ]
  };
  const bul = new Map(veri.articles.map(a=>[a.id, a]));
  const HTTPS = /^https:\/\//;
  function el(ad, sinif, metin){
    const n = document.createElement(ad);
    if(sinif) n.className = sinif;
    if(metin != null) n.textContent = metin;
    return n;
  }
  // "#:~:text=..." tarayiciyi o metne kaydirir ve metni ekranin ORTASINA getirir; bu
  // yuzden hedef, gorulmesi istenen basligin biraz altindaki bir ifadedir. Metin dar
  // ekranda daha uzun surdugu icin telefona ayri hedef verilebilir ("urlDar").
  const dar = matchMedia('(max-width:560px)').matches;
  // Adresi olan kayit baglanti, olmayan duz metin
  function kap(a, sinif){
    const n = el(a.url && HTTPS.test(a.url) ? 'a' : 'div', sinif);
    if(n.tagName === 'A'){ n.href = (a.urlDar && dar) ? a.urlDar : a.url; n.target = '_blank'; n.rel = 'noopener noreferrer'; }
    return n;
  }
  function baslik(a, sinif){ const b = el('span', sinif, a.title); b.lang = 'tr'; return b; }
  function bitir(n){ if(n.tagName === 'A') n.append(el('span', 'pk-gizli', ' (opens in a new tab)')); return n; }

  // Birden cok kapagi olan haber: gorseller 3,5 sn'de bir yumusak gecisle degisir,
  // fare/klavye odagi gelince hemen sonrakine gecer. Ekranda degilken durur;
  // hareket azaltma aciksa kendiliginden donmez.
  function dondur(kart, kutu){
    kutu.classList.add('pk-donen');
    const gorseller = kutu.children;
    let i = 0, sayac = null, gorunur = false, son = -1e4;
    const azalt = matchMedia('(prefers-reduced-motion: reduce)');
    function sonraki(){
      gorseller[i].classList.remove('etkin');
      i = (i + 1) % gorseller.length;
      gorseller[i].classList.add('etkin');
      son = performance.now();
    }
    // gecis bitmeden ikinci kez degistirme (fare kenardan girip cikinca titremesin)
    function simdi(){ if(performance.now() - son > 900){ sonraki(); kur(); } }
    function kur(){
      clearInterval(sayac);
      if(gorunur && !azalt.matches) sayac = setInterval(sonraki, 3500);
    }
    kart.addEventListener('pointerenter', e=>{ if(e.pointerType === 'mouse') simdi(); });
    kart.addEventListener('focus', ()=>{ if(kart.matches(':focus-visible')) simdi(); });
    new IntersectionObserver(g=>{ gorunur = g[0].isIntersecting; kur(); }, {threshold:.2}).observe(kutu);
  }

  // Ana sayfada kartlar asagida kaldigi icin gorseller yaklasinca yuklenir (data-tembel)
  const secili = document.getElementById('pressSecili');
  if(secili) veri.selected.forEach(s=>{
    const a = bul.get(s.id);
    if(!a) return;
    const k = veri.covers[a.id];
    const kart = kap(a, 'pk');
    const kutu = el('span', 'pk-kutu');       // kapak yoksa kutu bos kalir
    if(k){
      const kapaklar = [].concat(k);         // tek gorsel ya da sirayla donen dizi
      kapaklar.forEach((g, i)=>{
        const im = el('img', i ? '' : 'etkin');
        if('tembel' in secili.dataset) im.loading = 'lazy';
        im.alt = ''; im.width = g.w; im.height = g.h; im.src = g.src;
        kutu.append(im);
      });
      if(kapaklar.length > 1) dondur(kart, kutu);
    }
    kart.append(kutu);
    const ust = el('span', 'pk-kunye');
    ust.append(el('span', 'pk-yayin', a.publisher), el('span', 'pk-yil', a.year));
    kart.append(ust, baslik(a, 'pk-baslik'));
    secili.append(bitir(kart));
  });

  // ---------- Serit (ana sayfa) ----------
  // Trackpad/dokunmatik dogal kayar; fareyle surukleyerek ya da oklarla ilerler.
  const serit = secili && secili.closest('.pk-serit');
  if(serit){
    const oklar = document.querySelectorAll('.pk-oklar button');
    const uclar = ()=>{
      const son = serit.scrollWidth - serit.clientWidth;
      oklar.forEach(o=>{ o.disabled = o.dataset.yon < 0 ? serit.scrollLeft < 4 : serit.scrollLeft > son - 4; });
    };
    const azalt = matchMedia('(prefers-reduced-motion: reduce)');
    oklar.forEach(o=> o.addEventListener('click', ()=>{
      serit.scrollBy({left: o.dataset.yon * serit.clientWidth * .6, behavior: azalt.matches ? 'auto' : 'smooth'});
    }));
    serit.addEventListener('scroll', uclar, {passive:true});
    addEventListener('resize', uclar);
    uclar();

    let bas = null, tasindi = false;
    serit.addEventListener('dragstart', e=> e.preventDefault());   // baglanti/gorsel hayaleti cikmasin
    serit.addEventListener('pointerdown', e=>{
      if(e.pointerType !== 'mouse' || e.button !== 0) return;
      bas = {x: e.clientX, sol: serit.scrollLeft}; tasindi = false;
    });
    addEventListener('pointermove', e=>{
      if(!bas) return;
      const f = e.clientX - bas.x;
      if(!tasindi && Math.abs(f) > 6){ tasindi = true; serit.classList.add('surukleniyor'); }
      if(tasindi) serit.scrollLeft = bas.sol - f;
    });
    const birak = ()=>{ bas = null; serit.classList.remove('surukleniyor'); };
    addEventListener('pointerup', birak);
    addEventListener('pointercancel', birak);
    // surukleme bir karta tiklama sayilmasin
    serit.addEventListener('click', e=>{ if(tasindi){ e.preventDefault(); e.stopPropagation(); tasindi = false; } }, true);
  }

  // All Press: once secilenler (selected sirasiyla), sonra kalanlar yeniden eskiye.
  // Yil azalan, yil icinde published azalan; tarihsiz kayit yilinin sonunda
  // "order": yayin gunu yazmayan sayfada yaklasik siralama tarihi (etkinlik / dosya tarihi)
  // (sort kararlidir: tarihsizlerin kendi arasindaki sirasi korunur)
  const tum = document.getElementById('tum');
  if(!tum) return;
  const secim = veri.selected.map(s=>bul.get(s.id)).filter(Boolean);
  const kalan = veri.articles.filter(a=>!secim.includes(a)).sort((x, y)=>
    y.year - x.year || (y.published || y.order || '').localeCompare(x.published || x.order || '')
  );
  secim.concat(kalan).forEach(a=>{
    const satir = kap(a, 'kayit');
    satir.append(el('span', 'yayin', a.publisher), baslik(a, 'baslik'), el('span', 'yil', a.year));
    const li = el('li'); li.append(bitir(satir)); tum.append(li);
  });
})();
