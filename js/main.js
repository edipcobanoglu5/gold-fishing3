/**
 * Gold Fishing - Main JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initScrollEffects();
  initCounterAnimation();
  initContactForm();
  initFadeInAnimations();
});

/**
 * Mobile navigation toggle
 */
function initNavigation() {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav__link');
  const header = document.getElementById('header');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isActive = navMenu.classList.toggle('active');
      navToggle.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', isActive);
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Header scroll effect
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  });
}

/**
 * Smooth scroll for anchor links
 */
function initScrollEffects() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerHeight = document.getElementById('header')?.offsetHeight || 0;
        const top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/**
 * Animated counter for hero stats
 */
function initCounterAnimation() {
  const counters = document.querySelectorAll('.hero__stat-number[data-count]');
  let animated = false;

  const animateCounters = () => {
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-count'), 10);
      const duration = 2000;
      const start = performance.now();

      const updateCounter = (currentTime) => {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(easeOut * target);

        counter.textContent = formatNumber(current, target);

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      };

      requestAnimationFrame(updateCounter);
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        animateCounters();
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero__stats');
  if (heroStats) {
    observer.observe(heroStats);
  }
}

/**
 * Format numbers with K suffix for large values
 */
function formatNumber(current, target) {
  if (target >= 1000) {
    if (current >= 1000) {
      return Math.floor(current / 1000) + 'K';
    }
    return current.toLocaleString('tr-TR');
  }
  return current.toString();
}

/**
 * Contact form - redirect to WhatsApp
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const subject = document.getElementById('subject');
    const subjectText = subject.options[subject.selectedIndex].text;
    const message = document.getElementById('message').value.trim();

    const whatsappMessage = encodeURIComponent(
      `Merhaba Gold Fishing,\n\n` +
      `Ad Soyad: ${name}\n` +
      `Telefon: ${phone}\n` +
      `Konu: ${subjectText}\n\n` +
      `Mesaj:\n${message}`
    );

    const whatsappUrl = `https://wa.me/905303091907?text=${whatsappMessage}`;
    window.open(whatsappUrl, '_blank');

    form.reset();
    showNotification('Mesajınız WhatsApp\'a yönlendirildi!');
  });
}

/**
 * Simple notification toast
 */
function showNotification(message) {
  const existing = document.querySelector('.notification');
  if (existing) existing.remove();

  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%) translateY(100px);
    background: #0c4a6e;
    color: white;
    padding: 1rem 2rem;
    border-radius: 0.75rem;
    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
    z-index: 9999;
    font-weight: 500;
    transition: transform 0.3s ease;
  `;

  document.body.appendChild(notification);

  requestAnimationFrame(() => {
    notification.style.transform = 'translateX(-50%) translateY(0)';
  });

  setTimeout(() => {
    notification.style.transform = 'translateX(-50%) translateY(100px)';
    setTimeout(() => notification.remove(), 300);
  }, 4000);
}

/**
 * Fade-in animations on scroll
 */
function initFadeInAnimations() {
  const elements = document.querySelectorAll(
    '.about__grid, .product-card, .facility__grid, .news-card, .contact__grid, .instagram__content'
  );

  elements.forEach(el => el.classList.add('fade-in'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  elements.forEach(el => observer.observe(el));

  // Stagger product cards
  document.querySelectorAll('.product-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.1}s`;
  });

  document.querySelectorAll('.news-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.1}s`;
  });
}

// Lightweight client-side localization for Turkish, English, and Arabic.
const translations = {
  en: {
    'Hakkımızda':'About us','Ürünler':'Products','Tesis':'Facility','Basın':'News','İletişim':'Contact','Galeri':'Gallery','Doğadan Sofranıza':'From Nature to Your Table','Taze Balık':'Fresh Fish','TKDK destekli modern balık üretim tesisimizde sazan ve organik Afrika yavrusu balığı yetiştiriyoruz. %100 doğal, antibiyotiksiz üretim.':'We raise carp and African catfish in our modern, IPARD-supported fish farm. 100% natural, antibiotic-free production.','Bizimle İletişime Geçin':'Contact Us','Yıllık Kapasite':'Annual Capacity','Fiber Havuz':'Fiberglass Tanks','Dönüm Arazi':'Acres of Land','Hakkımızda':'About us','Memleketine Yatırım,':'Investing in Our Hometown,','Geleceğe Üretim':'Producing for the Future','Ürünlerimiz':'Our Products','Kaliteli Balık,':'Quality Fish,','Güvenilir Üretim':'Reliable Production','Kapalı ve açık alan havuzlarımızda yetiştirdiğimiz balıklarımız, en yüksek hijyen ve kalite standartlarında üretilmektedir.':'Our fish are raised in indoor and outdoor ponds to the highest hygiene and quality standards.','Taze Yavru':'Fresh Fingerlings','Büyütme Balığı':'Grow-out Fish','Toptan Satış':'Wholesale','Organik Karabalık':'Organic African Catfish','Organik':'Organic','İhracat Kalitesi':'Export Quality','Antibiyotiksiz':'Antibiotic-free','Balık Yavrusu (Fry)':'Fish Fry','Yüksek Canlılık':'High Survival Rate','Çiftlik Tedarik':'Farm Supply','Sezonluk Üretim':'Seasonal Production','Tesisimiz':'Our Facility','500 Bin Kapasiteli':'500,000-Capacity','Modern Üretim Tesisi':'Modern Fish Farm','Basında Biz':'In the News','Haberler & Medya':'News & Media','Video Galerisi':'Video Gallery','Üretimden Görüntüler':'From Our Farm','Videolarımız yakında burada yer alacak.':'Videos will be available here soon.','Yeni videolar eklendikçe bu galeri güncellenecektir.':'This gallery will be updated as new videos are added.','Mesaj Gönderin':'Send a Message','Ad Soyad':'Full Name','Telefon':'Phone','Konu':'Subject','Mesajınız':'Your Message','Mesaj Gönder':'Send Message','Hızlı Linkler':'Quick Links','Tüm hakları saklıdır.':'All rights reserved.','TKDK Destekli Su Ürünleri Yetiştiriciliği Tesisi':'IPARD-supported aquaculture facility','Altınözü / Hatay':'Altınözü / Hatay'
  },
  ar: {
    'Hakkımızda':'من نحن','Ürünler':'المنتجات','Tesis':'المنشأة','Basın':'الأخبار','İletişim':'اتصل بنا','Galeri':'المعرض','Doğadan Sofranıza':'من الطبيعة إلى مائدتكم','Taze Balık':'أسماك طازجة','TKDK destekli modern balık üretim tesisimizde sazan ve organik Afrika yavrusu balığı yetiştiriyoruz. %100 doğal, antibiyotiksiz üretim.':'نربي أسماك الكارب والقرموط الأفريقي في مزرعتنا الحديثة المدعومة من IPARD. إنتاج طبيعي ١٠٠٪ وخالٍ من المضادات الحيوية.','Bizimle İletişime Geçin':'تواصلوا معنا','Yıllık Kapasite':'الطاقة السنوية','Fiber Havuz':'أحواض فيبر','Dönüm Arazi':'دونم أرض','Memleketine Yatırım,':'استثمار في الوطن،','Geleceğe Üretim':'إنتاج للمستقبل','Ürünlerimiz':'منتجاتنا','Kaliteli Balık,':'أسماك عالية الجودة،','Güvenilir Üretim':'إنتاج موثوق','Kapalı ve açık alan havuzlarımızda yetiştirdiğimiz balıklarımız, en yüksek hijyen ve kalite standartlarında üretilmektedir.':'تُربّى أسماكنا في أحواض داخلية وخارجية وفق أعلى معايير النظافة والجودة.','Taze Yavru':'زريعة طازجة','Büyütme Balığı':'أسماك للتربية','Toptan Satış':'بيع بالجملة','Organik Karabalık':'القرموط الأفريقي العضوي','Organik':'عضوي','İhracat Kalitesi':'جودة التصدير','Antibiyotiksiz':'خالٍ من المضادات الحيوية','Balık Yavrusu (Fry)':'زريعة الأسماك','Yüksek Canlılık':'نسبة بقاء عالية','Çiftlik Tedarik':'توريد للمزارع','Sezonluk Üretim':'إنتاج موسمي','Tesisimiz':'منشأتنا','500 Bin Kapasiteli':'بسعة ٥٠٠ ألف','Modern Üretim Tesisi':'منشأة إنتاج حديثة','Basında Biz':'في الأخبار','Haberler & Medya':'الأخبار والإعلام','Video Galerisi':'معرض الفيديو','Üretimden Görüntüler':'مشاهد من الإنتاج','Videolarımız yakında burada yer alacak.':'ستتوفر مقاطع الفيديو هنا قريبًا.','Yeni videolar eklendikçe bu galeri güncellenecektir.':'سيتم تحديث المعرض عند إضافة مقاطع جديدة.','Mesaj Gönderin':'أرسل رسالة','Ad Soyad':'الاسم الكامل','Telefon':'الهاتف','Konu':'الموضوع','Mesajınız':'رسالتك','Mesaj Gönder':'إرسال الرسالة','Hızlı Linkler':'روابط سريعة','Tüm hakları saklıdır.':'جميع الحقوق محفوظة.','TKDK Destekli Su Ürünleri Yetiştiriciliği Tesisi':'منشأة استزراع مائي مدعومة من IPARD','Altınözü / Hatay':'ألتين أوزو / هاتاي'
  }
};
function setLanguage(language) {
  const html = document.documentElement;
  html.lang = language === 'ar' ? 'ar' : language;
  html.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-language]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
  const dict = translations[language] || {};

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => {
    if (node._goldFishingOriginal === undefined) node._goldFishingOriginal = node.nodeValue;
    const source = node._goldFishingOriginal;
    const original = source.trim();
    if (language === 'tr') node.nodeValue = source;
    else if (dict[original]) node.nodeValue = source.replace(original, dict[original]);
  });
  applyLocalizedAttributes(language);
  try {
    if (language === 'tr') localStorage.removeItem('gold-fishing-language');
    else localStorage.setItem('gold-fishing-language', language);
  } catch (_) { /* Language switching works without persistent storage. */ }
}
document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language)));


Object.assign(translations.en, {
  'Yatırım,':'Investment,','Yatırım':'Investment','500.000 kapasiteli modern balık üretim tesisi. %100 doğal, antibiyotiksiz balık yetiştiriciliği.':'A modern fish farm with an annual capacity of 500,000. 100% natural, antibiotic-free aquaculture.','Almanya\'da çalışan ':'Based in Germany, ',' ,':',','memleketine yatırım yapmak amacıyla 2022\'de TKDK\'nin "Su Ürünleri Yetiştiriciliği" programına başvurdu. Akamber Mahallesi\'ndeki 23 dönümlük arazisinde modern bir balık üretim tesisi kuruldu.': 'he applied to the IPARD Aquaculture programme in 2022 to invest in his hometown. A modern fish farm was established on a 23-decare site in Akamber.','500 bin avroluk yatırıma %65 hibe desteği alınarak 11 dönümlük kapalı ve açık alanlara sahip tesis inşa edildi. 6 Şubat depremi nedeniyle gecikse de tesis faaliyete geçti ve bölge ekonomisine katkı sağlamaya devam ediyor.':'With a 65% grant for an investment of €500,000, the facility was built across 11 decares of indoor and outdoor areas. Despite delays caused by the 6 February earthquake, it is now operating and contributing to the regional economy.','Tesisin günlük yönetimi ':'Daily operations are managed by ',' tarafından yürütülmektedir. Amacımız; tesisimizi büyütüp entegre hale getirerek hem Türkiye\'de hem dünyada ses getiren bir marka olmaktır.':' . Our aim is to expand and integrate the facility and build a recognised brand in Türkiye and worldwide.','%100 Doğal Üretim':'100% Natural Production','Antibiyotiksiz Balık':'Antibiotic-Free Fish','Sürdürülebilir Aquaculture':'Sustainable Aquaculture','TKDK Destekli Tesis':'IPARD-Supported Facility','Modern Üretim':'Modern Production','14 fiber havuzda sağım yöntemiyle profesyonel balık yetiştiriciliği':'Professional fish farming using the spawning method in 14 fiberglass tanks','Organik & Sürdürülebilir':'Organic & Sustainable','Çevre dostu üretim anlayışıyla gelecek nesillere temiz su':'Clean water for future generations through environmentally responsible production','Sazan (Carp)':'Carp','Sağım yöntemiyle üretilen sazan yavruları, toprak havuzlarda büyütülerek pazara sunulmaktadır. Yıllık 500 bin balık üretim kapasitesi.':'Carp fry produced through controlled spawning are raised in earthen ponds and supplied to market. Annual capacity: 500,000 fish.','Clarias Gariepinus yani bir diğer adıyla Karabalık türünde premium kalitede organik Afrika yavrusu balığı. Global pazarlara ihracata uygun, sürdürülebilir üretim.':'Premium organic African catfish (Clarias gariepinus), raised through sustainable methods and suitable for export to global markets.','Kuluçka ve büyütme havuzlarımızda yetiştirilen yüksek canlılık oranına sahip balık yavruları. Balık çiftlikleri ve yetiştiriciler için ideal.':'Healthy, high-survival fry raised in our hatchery and nursery ponds, ideal for fish farms and aquaculture producers.','Hatay\'ın Altınözü ilçesi Akamber Mahallesi\'nde, su kuyusuna sahip 23 dönümlük arazimizde faaliyet gösteriyoruz. 14 fiber havuzlu kapalı alan ve geniş açık toprak havuzlarımızla yıl boyunca kesintisiz üretim yapıyoruz.':'Our farm is in Akamber, Altınözü, Hatay, on a 23-decare site with its own well. Fourteen indoor fiberglass tanks and extensive outdoor earthen ponds support year-round production.','TKDK projesi onaylandı, tesis inşaatına başlandı':'IPARD project approved; construction began','Deprem sonrası yeniden yapılanma ve hazırlıklar':'Rebuilding and preparations after the earthquake','Tesis faaliyete geçti, ilk üretim sezonu başladı':'Facility opened; first production season began','İlk hasat tamamlandı, 30.000+ sazan yavrusu üretildi':'First harvest completed; over 30,000 carp fry produced','Yıllık Üretim Kapasitesi':'Annual Production Capacity','Fiber Havuz (Kapalı Alan)':'Fiberglass Tanks (Indoor)','Dönüm Tesis Alanı':'Decares of Facility Area','Aktif Sazan Yavrusu':'Carp Fry in Production','TKDK Hibe Desteği':'IPARD Grant Support','Mayıs 2025':'May 2025','Balık çiftliğinin ilk yavruları havuzu doldurdu':'Fish Farm’s First Fry Fill the Ponds','Kapalı alandaki 14 fiber havuzda sağım yöntemiyle üretilen sazan yavruları yumurtadan çıkarak havuzları doldurdu. Abdullah Papazoğlu: "Şu an 30 bine yakın sazan yavrumuz var."':'Carp fry bred in 14 indoor fiberglass tanks hatched and filled the ponds. Abdullah Papazoğlu said: “We now have nearly 30,000 carp fry.”','500 bin kapasiteli sazan üretim tesisi yavrularla doldu':'500,000-Capacity Carp Farm Fills with Fry','Hatay\'ın Altınözü ilçesinde TKDK desteğiyle kurulan sazan üretim tesisinin havuzları, yumurtadan çıkan yavrularla doldu. Tesis yıllık 500 bin balık üretim kapasitesine sahip.':'Ponds at an IPARD-supported carp farm in Altınözü, Hatay, are filled with newly hatched fry. The facility has an annual capacity of 500,000 fish.','Sürdürülebilir organik Afrika yavrusu ihracatı':'Sustainable Organic African Catfish for Export','Gold Fishing, premium kalitede organik Afrika yavrusu balığını (Clarias gariepinus) global pazarlara sunmaya başladı. %100 doğal ve antibiyotiksiz üretim garantisi.':'Gold Fishing offers premium organic African catfish (Clarias gariepinus) to global markets, raised naturally without antibiotics.','Söz Gazetesi':'Soz Newspaper','Anadolu Ajansı / Medya Hatay':'Anadolu Agency / Medya Hatay','LinkedIn / Gold Fishing':'LinkedIn / Gold Fishing','Sipariş, toptan satış ve iş birliği talepleriniz için bize ulaşın.':'Contact us for orders, wholesale enquiries and partnership opportunities.','Adres':'Address','Yenişehir Mah. Pazar Cad. No:55':'Yenişehir Quarter, Pazar Street No. 55','Üretim Tesisi':'Production Facility','Akamber Mahallesi':'Akamber Quarter','Konu seçin':'Select a subject','Balık Yavrusu':'Fish Fry','İş Birliği':'Partnership','Diğer':'Other','Adınız Soyadınız':'Your full name','Mesajınızı yazın...':'Write your message...','* Form gönderimi WhatsApp üzerinden yönlendirilir.':'* Form submissions are sent via WhatsApp.','Hatay Altınözü\'nde sürdürülebilir balık üretimi. Doğal, taze ve güvenilir.':'Sustainable fish farming in Altınözü, Hatay. Natural, fresh and reliable.','TKDK Destekli Su Ürünleri Yetiştiriciliği Tesisi':'IPARD-Supported Aquaculture Facility'
});
Object.assign(translations.ar, {
  '500.000 kapasiteli modern balık üretim tesisi. %100 doğal, antibiyotiksiz balık yetiştiriciliği.':'منشأة حديثة لإنتاج الأسماك بطاقة سنوية تبلغ ٥٠٠٬٠٠٠ سمكة. استزراع طبيعي ١٠٠٪ وخالٍ من المضادات الحيوية.','Almanya\'da çalışan ':'المقيم في ألمانيا، ','memleketine yatırım yapmak amacıyla 2022\'de TKDK\'nin "Su Ürünleri Yetiştiriciliği" programına başvurdu. Akamber Mahallesi\'ndeki 23 dönümlük arazisinde modern bir balık üretim tesisi kuruldu.':'تقدّم عام ٢٠٢٢ إلى برنامج IPARD للاستزراع المائي بهدف الاستثمار في مسقط رأسه. وأُنشئت مزرعة حديثة للأسماك على أرض مساحتها ٢٣ دونمًا في أكامبر.','500 bin avroluk yatırıma %65 hibe desteği alınarak 11 dönümlük kapalı ve açık alanlara sahip tesis inşa edildi. 6 Şubat depremi nedeniyle gecikse de tesis faaliyete geçti ve bölge ekonomisine katkı sağlamaya devam ediyor.':'أُنشئت المنشأة على مساحة ١١ دونمًا من المناطق المغلقة والمفتوحة باستثمار قدره ٥٠٠ ألف يورو، مع منحة دعم بنسبة ٦٥٪. ورغم تأخرها بسبب زلزال ٦ فبراير، بدأت المنشأة العمل وتواصل دعم اقتصاد المنطقة.','Tesisin günlük yönetimi ':'يتولى الإدارة اليومية للمنشأة ',' tarafından yürütülmektedir. Amacımız; tesisimizi büyütüp entegre hale getirerek hem Türkiye\'de hem dünyada ses getiren bir marka olmaktır.':'. وهدفنا توسيع المنشأة ودمج عملياتها لبناء علامة تجارية معروفة في تركيا والعالم.','%100 Doğal Üretim':'إنتاج طبيعي ١٠٠٪','Antibiyotiksiz Balık':'أسماك خالية من المضادات الحيوية','Sürdürülebilir Aquaculture':'استزراع مائي مستدام','TKDK Destekli Tesis':'منشأة مدعومة من IPARD','Modern Üretim':'إنتاج حديث','14 fiber havuzda sağım yöntemiyle profesyonel balık yetiştiriciliği':'استزراع احترافي للأسماك بطريقة التفريخ في ١٤ حوضًا من الفيبر','Organik & Sürdürülebilir':'عضوي ومستدام','Çevre dostu üretim anlayışıyla gelecek nesillere temiz su':'مياه نظيفة للأجيال القادمة عبر إنتاج يراعي البيئة','Sazan (Carp)':'سمك الشبوط','Sağım yöntemiyle üretilen sazan yavruları, toprak havuzlarda büyütülerek pazara sunulmaktadır. Yıllık 500 bin balık üretim kapasitesi.':'تُنتج صغار الشبوط بالتفريخ، ثم تُربّى في أحواض ترابية وتُطرح في الأسواق. الطاقة السنوية ٥٠٠ ألف سمكة.','Clarias Gariepinus yani bir diğer adıyla Karabalık türünde premium kalitede organik Afrika yavrusu balığı. Global pazarlara ihracata uygun, sürdürülebilir üretim.':'قرموط أفريقي عضوي عالي الجودة (Clarias gariepinus)، يُنتج بأساليب مستدامة ومناسب للتصدير إلى الأسواق العالمية.','Kuluçka ve büyütme havuzlarımızda yetiştirilen yüksek canlılık oranına sahip balık yavruları. Balık çiftlikleri ve yetiştiriciler için ideal.':'زريعة أسماك ذات معدلات بقاء مرتفعة، تُربّى في أحواض التفريخ والنمو لدينا، ومناسبة للمزارع ومنتجي الأحياء المائية.','Hatay\'ın Altınözü ilçesi Akamber Mahallesi\'nde, su kuyusuna sahip 23 dönümlük arazimizde faaliyet gösteriyoruz. 14 fiber havuzlu kapalı alan ve geniş açık toprak havuzlarımızla yıl boyunca kesintisiz üretim yapıyoruz.':'تقع مزرعتنا في أكامبر، ألتين أوزو، هاتاي، على أرض مساحتها ٢٣ دونمًا وبها بئر خاص. وتتيح لنا ١٤ حوضًا داخليًا من الفيبر وأحواض ترابية خارجية واسعة الإنتاج طوال العام.','TKDK projesi onaylandı, tesis inşaatına başlandı':'اعتماد مشروع IPARD وبدء الإنشاء','Deprem sonrası yeniden yapılanma ve hazırlıklar':'إعادة البناء والاستعداد بعد الزلزال','Tesis faaliyete geçti, ilk üretim sezonu başladı':'بدء تشغيل المنشأة وموسم الإنتاج الأول','İlk hasat tamamlandı, 30.000+ sazan yavrusu üretildi':'اكتمال أول حصاد وإنتاج أكثر من ٣٠٬٠٠٠ من صغار الشبوط','Yıllık Üretim Kapasitesi':'الطاقة الإنتاجية السنوية','Fiber Havuz (Kapalı Alan)':'أحواض فيبر (داخلية)','Dönüm Tesis Alanı':'دونم من مساحة المنشأة','Aktif Sazan Yavrusu':'صغار الشبوط في الإنتاج','TKDK Hibe Desteği':'منحة دعم IPARD','Mayıs 2025':'مايو ٢٠٢٥','Balık çiftliğinin ilk yavruları havuzu doldurdu':'صغار الأسماك الأولى تملأ أحواض المزرعة','Kapalı alandaki 14 fiber havuzda sağım yöntemiyle üretilen sazan yavruları yumurtadan çıkarak havuzları doldurdu. Abdullah Papazoğlu: "Şu an 30 bine yakın sazan yavrumuz var."':'فقست صغار الشبوط الناتجة بالتفريخ في ١٤ حوضًا داخليًا من الفيبر وملأت الأحواض. وقال عبد الله باباز أوغلو: «لدينا الآن ما يقارب ٣٠ ألفًا من صغار الشبوط».','500 bin kapasiteli sazan üretim tesisi yavrularla doldu':'منشأة شبوط بطاقة ٥٠٠ ألف تمتلئ بالصغار','Hatay\'ın Altınözü ilçesinde TKDK desteğiyle kurulan sazan üretim tesisinin havuzları, yumurtadan çıkan yavrularla doldu. Tesis yıllık 500 bin balık üretim kapasitesine sahip.':'امتلأت أحواض منشأة الشبوط المدعومة من IPARD في ألتين أوزو، هاتاي، بالصغار حديثة الفقس. وتبلغ طاقتها السنوية ٥٠٠ ألف سمكة.','Sürdürülebilir organik Afrika yavrusu ihracatı':'تصدير مستدام للقرموط الأفريقي العضوي','Gold Fishing, premium kalitede organik Afrika yavrusu balığını (Clarias gariepinus) global pazarlara sunmaya başladı. %100 doğal ve antibiyotiksiz üretim garantisi.':'تقدم Gold Fishing القرموط الأفريقي العضوي عالي الجودة (Clarias gariepinus) للأسواق العالمية، بإنتاج طبيعي خالٍ من المضادات الحيوية.','Söz Gazetesi':'صحيفة سوز','Anadolu Ajansı / Medya Hatay':'وكالة الأناضول / ميديا هاتاي','LinkedIn / Gold Fishing':'لينكدإن / Gold Fishing','Sipariş, toptan satış ve iş birliği talepleriniz için bize ulaşın.':'تواصلوا معنا للطلبات واستفسارات البيع بالجملة وفرص التعاون.','Adres':'العنوان','Yenişehir Mah. Pazar Cad. No:55':'حي يني شهير، شارع بازار رقم ٥٥','Üretim Tesisi':'مزرعة الإنتاج','Akamber Mahallesi':'حي أكامبر','Konu seçin':'اختر الموضوع','Balık Yavrusu':'زريعة الأسماك','İş Birliği':'تعاون','Diğer':'أخرى','Adınız Soyadınız':'الاسم الكامل','Mesajınızı yazın...':'اكتب رسالتك...','* Form gönderimi WhatsApp üzerinden yönlendirilir.':'* تُرسل الرسائل عبر واتساب.','Hatay Altınözü\'nde sürdürülebilir balık üretimi. Doğal, taze ve güvenilir.':'استزراع مستدام للأسماك في ألتين أوزو، هاتاي. طبيعي وطازج وموثوق.','TKDK Destekli Su Ürünleri Yetiştiriciliği Tesisi':'منشأة استزراع مائي مدعومة من IPARD'
});Object.assign(translations.en, {
  'Altınözü / Hatay':'Altınözü / Hatay','Memleketine Yatırım,':'Investing in His Hometown,','Geleceğe Üretim':'Producing for the Future','500 Bin Kapasiteli':'500,000-Capacity','Modern Üretim Tesisi':'Modern Fish Farm','Akamber Mahallesi':'Akamber Quarter','Altınözü / Hatay':'Altınözü / Hatay','Aşağı kaydır':'Scroll down','Menüyü aç/kapat':'Open/close menu','Hakkımızda':'About us','İletişim':'Contact','Yenişehir Mah. Pazar Cad. No:55':'Yenişehir Quarter, Pazar Street No. 55','Sazan':'Carp','Sürdürülebilir Aquaculture':'Sustainable Aquaculture'
});
Object.assign(translations.ar, {
  'Memleketine Yatırım,':'استثمار في مسقط رأسه،','Geleceğe Üretim':'إنتاج للمستقبل','500 Bin Kapasiteli':'بسعة ٥٠٠ ألف','Modern Üretim Tesisi':'منشأة إنتاج حديثة','Akamber Mahallesi':'حي أكامبر','Aşağı kaydır':'انتقل إلى الأسفل','Menüyü aç/kapat':'فتح/إغلاق القائمة','Yenişehir Mah. Pazar Cad. No:55':'حي يني شهير، شارع بازار رقم ٥٥','Sazan':'الشبوط'
});
function applyLocalizedAttributes(language) {
  const dictionary = translations[language] || {};
  document.querySelectorAll('[placeholder], [aria-label], title').forEach(element => {
    ['placeholder', 'aria-label', 'title'].forEach(attribute => {
      if (!element.hasAttribute(attribute)) return;
      const savedKey = `data-original-${attribute}`;
      if (!element.hasAttribute(savedKey)) element.setAttribute(savedKey, element.getAttribute(attribute));
      const original = element.getAttribute(savedKey);
      element.setAttribute(attribute, language === 'tr' ? original : (dictionary[original] || original));
    });
  });
  const pageTitle = document.querySelector('head title');
  if (pageTitle) pageTitle.textContent = language === 'en' ? 'Gold Fishing | Hatay Fish Farm' : language === 'ar' ? 'Gold Fishing | مزرعة أسماك هاتاي' : 'Gold Fishing | Hatay Balık Üretim Çiftliği';
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = language === 'en' ? 'Gold Fishing is a sustainable fish farm in Altınözü, Hatay, producing carp and African catfish.' : language === 'ar' ? 'Gold Fishing مزرعة أسماك مستدامة في ألتين أوزو، هاتاي، لإنتاج الشبوط والقرموط الأفريقي.' : 'Gold Fishing - Hatay Altınözü’nde sürdürülebilir sazan ve organik Afrika yavrusu balığı üretimi. @goldfishinghatay';
}
Object.assign(translations.en, {
  'Almanya\'da çalışan':'Based in Germany,','Tesisin günlük yönetimi':'Daily operations are managed by','tarafından yürütülmektedir. Amacımız; tesisimizi büyütüp entegre hale getirerek hem Türkiye\'de hem dünyada ses getiren bir marka olmaktır.':'. Our aim is to expand and integrate the facility and build a recognised brand in Türkiye and worldwide.','Bizimle':'Get in Touch','İletişime Geçin':'','Dönüm Arazi':'Decares of Land','Yıllık Kapasite':'Annual Capacity','Aşağı kaydır':'Scroll down','Menüyü aç/kapat':'Open/close menu','© 2025 Gold Fishing. Tüm hakları saklıdır.':'© 2025 Gold Fishing. All rights reserved.'
});
Object.assign(translations.ar, {
  'Almanya\'da çalışan':'المقيم في ألمانيا،','Tesisin günlük yönetimi':'يتولى الإدارة اليومية للمنشأة','tarafından yürütülmektedir. Amacımız; tesisimizi büyütüp entegre hale getirerek hem Türkiye\'de hem dünyada ses getiren bir marka olmaktır.':'. وهدفنا توسيع المنشأة ودمج عملياتها لبناء علامة تجارية معروفة في تركيا والعالم.','Bizimle':'تواصلوا','İletişime Geçin':'معنا','Dönüm Arazi':'دونم أرض','Aşağı kaydır':'انتقل إلى الأسفل','Menüyü aç/kapat':'فتح/إغلاق القائمة','© 2025 Gold Fishing. Tüm hakları saklıdır.':'© 2025 Gold Fishing. جميع الحقوق محفوظة.'
});
Object.assign(translations.en, {
  'Bizimle':'Get in','İletişime Geçin':'touch with us','tarafından yürütülmektedir. Amacımız; tesisimizi büyütüp entegre hale getirerek hem Türkiye\'de hem dünyada ses getiren bir marka olmaktır.':'leads daily operations. Our aim is to grow and integrate the facility to build a recognised brand in Türkiye and worldwide.','Dönüm Arazi':'Decares of Land'
});
Object.assign(translations.ar, {
  'Bizimle':'تواصلوا','İletişime Geçin':'معنا','tarafından yürütülmektedir. Amacımız; tesisimizi büyütüp entegre hale getirerek hem Türkiye\'de hem dünyada ses getiren bir marka olmaktır.':'ويتولى الإدارة اليومية. وهدفنا توسيع المنشأة ودمج عملياتها لبناء علامة تجارية معروفة في تركيا والعالم.','Dönüm Arazi':'دونم أرض'
});
try {
  const savedLanguage = localStorage.getItem('gold-fishing-language');
  if (savedLanguage && savedLanguage !== 'tr') setLanguage(savedLanguage);
} catch (_) { /* Storage can be unavailable for local files. */ }