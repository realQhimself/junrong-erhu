// === Nav scroll effect ===
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

// === Mobile menu ===
const hamburger = document.querySelector('.nav-hamburger');
const mobileMenu = document.querySelector('.nav-mobile');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
    });
  });
}

// === Language toggle ===
const langBtns = document.querySelectorAll('.lang-toggle');
if (langBtns.length) {
  const saved = localStorage.getItem('lang');
  if (saved === 'zh') {
    document.body.classList.add('zh');
    langBtns.forEach(btn => btn.textContent = 'EN');
  }

  langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const isZh = document.body.classList.toggle('zh');
      langBtns.forEach(b => b.textContent = isZh ? 'EN' : '中文');
      localStorage.setItem('lang', isZh ? 'zh' : 'en');
    });
  });
}

// === Contact form placeholder ===
const submitBtns = document.querySelectorAll('.btn-submit');
submitBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    let msg = btn.parentElement.querySelector('.form-message');
    if (!msg) {
      msg = document.createElement('p');
      msg.className = 'form-message';
      msg.style.cssText = 'margin-top:16px;font-size:0.85rem;color:#555;line-height:1.6;';
      const isZh = document.body.classList.contains('zh');
      msg.textContent = isZh
        ? '感谢您的留言。此表单尚未连接，请直接发送电子邮件联系。'
        : 'Thank you for your message. This form is not yet connected — please reach out by email directly.';
      btn.insertAdjacentElement('afterend', msg);
    }
  });
});

// === Gallery lightbox ===
const lightbox = document.querySelector('.lightbox');
if (lightbox) {
  const lightboxImg = lightbox.querySelector('img');
  const galleryItems = document.querySelectorAll('.gallery-item img');
  let currentIndex = 0;

  galleryItems.forEach((img, i) => {
    img.addEventListener('click', () => {
      currentIndex = i;
      lightboxImg.src = img.src;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
      lightboxImg.src = galleryItems[currentIndex].src;
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currentIndex = (currentIndex + 1) % galleryItems.length;
      lightboxImg.src = galleryItems[currentIndex].src;
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft' && prevBtn) prevBtn.click();
    if (e.key === 'ArrowRight' && nextBtn) nextBtn.click();
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
}
