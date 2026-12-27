// ===== Albums & project screenshots =====
// Order matters: the first two albums are shown large.
const ALBUMS = {
    'socare': {
        titleEn: 'SoCare Community Service',
        titleId: 'Bakti Sosial SoCare',
        descEn: 'I was Project Officer for SOCARE 2025, BEM ITS’s campus-wide social project.',
        descId: 'Saya menjadi Project Officer SOCARE 2025, proyek sosial tingkat kampus dari BEM ITS.',
        cover: 'assets/gallery/SOCARE/DSCF9640.JPG',
        images: [
            'assets/gallery/SOCARE/SOCARE 1.jpg',
            'assets/gallery/SOCARE/SOCARE 2.jpg',
            'assets/gallery/SOCARE/SOCARE 4.jpg',
            'assets/gallery/SOCARE/SOCARE 53.jpg',
            'assets/gallery/SOCARE/20250627_153141.jpg',
            'assets/gallery/SOCARE/DSC00020.JPG',
            'assets/gallery/SOCARE/DSC09439.JPG',
            'assets/gallery/SOCARE/DSCF5035.JPG',
            'assets/gallery/SOCARE/DSCF5074.JPG',
            'assets/gallery/SOCARE/DSCF5078.JPG',
            'assets/gallery/SOCARE/DSCF5086.JPG',
            'assets/gallery/SOCARE/DSCF8139.JPG',
            'assets/gallery/SOCARE/DSCF8175.JPG',
            'assets/gallery/SOCARE/DSCF8176.JPG',
            'assets/gallery/SOCARE/DSCF8406.JPG',
            'assets/gallery/SOCARE/DSCF8523.JPG',
            'assets/gallery/SOCARE/DSCF8536.JPG',
            'assets/gallery/SOCARE/DSCF8640.JPG',
            'assets/gallery/SOCARE/DSCF8746.JPG',
            'assets/gallery/SOCARE/DSCF8895.JPG',
            'assets/gallery/SOCARE/DSCF8970.JPG',
            'assets/gallery/SOCARE/DSCF9121.JPG',
            'assets/gallery/SOCARE/DSCF9138.JPG',
            'assets/gallery/SOCARE/DSCF9163.JPG',
            'assets/gallery/SOCARE/DSCF9214.JPG',
            'assets/gallery/SOCARE/DSCF9328.JPG',
            'assets/gallery/SOCARE/DSCF9359.JPG',
            'assets/gallery/SOCARE/DSCF9361.JPG',
            'assets/gallery/SOCARE/DSCF9640.JPG'
        ]
    },
    'its-mengajar': {
        titleEn: 'ITS Mengajar Volunteer',
        titleId: 'Relawan ITS Mengajar',
        descEn: 'I ran the food division for volunteers teaching in a fishpond village reached only by boat.',
        descId: 'Saya memimpin divisi konsumsi untuk relawan pengajar di desa tambak yang hanya bisa dicapai dengan perahu.',
        cover: 'assets/gallery/ITS MENGAJAR/DSC00940.JPG',
        images: [
            'assets/gallery/ITS MENGAJAR/DSC00940.JPG',
            'assets/gallery/ITS MENGAJAR/day 14 kamera devina (588).JPG',
            'assets/gallery/ITS MENGAJAR/day 14 kamera devina (628).JPG',
            'assets/gallery/ITS MENGAJAR/DSC00215.JPG',
            'assets/gallery/ITS MENGAJAR/DSC00541.JPG',
            'assets/gallery/ITS MENGAJAR/DSC00544.JPG',
            'assets/gallery/ITS MENGAJAR/DSC01182.JPG',
            'assets/gallery/ITS MENGAJAR/DSC01641.JPG',
            'assets/gallery/ITS MENGAJAR/DSC04942.JPG',
            'assets/gallery/ITS MENGAJAR/DSC08225.JPG',
            'assets/gallery/ITS MENGAJAR/DSC08227.JPG',
            'assets/gallery/ITS MENGAJAR/DSC08249.JPG',
            'assets/gallery/ITS MENGAJAR/DSC08790.JPG',
            'assets/gallery/ITS MENGAJAR/DSC09290.JPG',
            'assets/gallery/ITS MENGAJAR/DSC09462.JPG',
            'assets/gallery/ITS MENGAJAR/DSC09487(1).jpg',
            'assets/gallery/ITS MENGAJAR/DSC09519.JPG',
            'assets/gallery/ITS MENGAJAR/DSC09638.JPG',
            'assets/gallery/ITS MENGAJAR/DSC09642.JPG',
            'assets/gallery/ITS MENGAJAR/DSC09679 (1).JPG'
        ]
    },
    'hmtc': {
        titleEn: 'HMTC Informatics Association',
        titleId: 'Himpunan Mahasiswa HMTC',
        descEn: 'I was on the Student Social Development staff from February 2025 to February 2026.',
        descId: 'Saya menjadi staf Pengembangan Sosial Mahasiswa dari Februari 2025 hingga Februari 2026.',
        cover: 'assets/gallery/HMTC/IMG_4915.JPG',
        images: [
            'assets/gallery/HMTC/IMG_4915.JPG',
            'assets/gallery/HMTC/L1007672.JPG',
            'assets/gallery/HMTC/L1007678.JPG',
            'assets/gallery/HMTC/L1007679.JPG',
            'assets/gallery/HMTC/L1007760.JPG',
            'assets/gallery/HMTC/Salinan IMG_4758.JPG',
            'assets/gallery/HMTC/Salinan IMG_4791.JPG',
            'assets/gallery/HMTC/Salinan IMG_4871.JPG',
            'assets/gallery/HMTC/Salinan IMG_4873.JPG',
            'assets/gallery/HMTC/Salinan IMG_4914.JPG'
        ]
    },
    'bem-its': {
        titleEn: 'BEM ITS',
        titleId: 'BEM ITS',
        descEn: 'I was on the Social and Community Affairs Ministry staff from March 2025 to April 2026.',
        descId: 'Saya menjadi staf Kementerian Sosial Masyarakat dari Maret 2025 hingga April 2026.',
        cover: 'assets/gallery/BEM ITS/IMG_0945.JPG',
        images: [
            'assets/gallery/BEM ITS/IMG_0945.JPG',
            'assets/gallery/BEM ITS/IMG_0969.JPG',
            'assets/gallery/BEM ITS/IMG_0973.JPG',
            'assets/gallery/BEM ITS/MMJ06585.JPG',
            'assets/gallery/BEM ITS/MMJ06730 (2).JPG',
            'assets/gallery/BEM ITS/MMJ06734 (1)(1).jpg'
        ]
    },
    'mahasiswa-berdampak': {
        titleEn: 'Mahasiswa Berdampak',
        titleId: 'Mahasiswa Berdampak',
        descEn: 'I was event staff for PM-BEM Berdampak 2025, run by BEM ITS with the Ministry of Higher Education, Science and Technology.',
        descId: 'Saya menjadi staf acara PM-BEM Berdampak 2025, program BEM ITS bersama Kemdiktisaintek.',
        cover: 'assets/gallery/Mahasiswa Berdampak/IMG_9810.JPG',
        images: [
            'assets/gallery/Mahasiswa Berdampak/IMG_9810.JPG',
            'assets/gallery/Mahasiswa Berdampak/IMG_9730.JPG',
            'assets/gallery/Mahasiswa Berdampak/IMG_9858.JPG',
            'assets/gallery/Mahasiswa Berdampak/IMG_9907.JPG',
            'assets/gallery/Mahasiswa Berdampak/IMG_9912.JPG'
        ]
    },
    'hmtc-berbakti': {
        titleEn: 'HMTC Berbakti',
        titleId: 'HMTC Berbakti',
        descEn: '',
        descId: '',
        cover: 'assets/gallery/HMTC Berbakti/DSCF9264.JPG',
        images: [
            'assets/gallery/HMTC Berbakti/DSCF9264.JPG',
            'assets/gallery/HMTC Berbakti/DSCF3128.jpg',
            'assets/gallery/HMTC Berbakti/DSCF3131.jpg'
        ]
    },
    'rumah-pengabdian': {
        titleEn: 'Rumah Pengabdian 2 (FTEIC × HMTC)',
        titleId: 'Rumah Pengabdian 2 (FTEIC × HMTC)',
        descEn: 'Community service collaboration between BEM FTEIC and HMTC, developing local village facilities.',
        descId: 'Kolaborasi pengabdian masyarakat antara BEM FTEIC dan HMTC, membangun fasilitas desa setempat.',
        cover: 'assets/gallery/Rumah Pengabdian 2 BEM FTEIC X HMTC/IMG_3062.JPG',
        images: [
            'assets/gallery/Rumah Pengabdian 2 BEM FTEIC X HMTC/IMG_3062.JPG',
            'assets/gallery/Rumah Pengabdian 2 BEM FTEIC X HMTC/IMG_3063.JPG'
        ]
    },
    'dot': {
        titleEn: 'Business Analyst Internship, DOT',
        titleId: 'Magang Business Analyst, DOT',
        descEn: 'I wrote the business requirements and functional specification for a web design editor.',
        descId: 'Saya menyusun kebutuhan bisnis dan spesifikasi fungsional untuk web editor desain.',
        cover: 'assets/gallery/BUSINESS ANALYST DOT/Business Analyst Intern DOT.jpg',
        images: [
            'assets/gallery/BUSINESS ANALYST DOT/Business Analyst Intern DOT.jpg'
        ]
    }
};

// Screenshot sets open in the same lightbox but aren't listed as albums.
const SCREENSHOTS = {
    'project-mona': {
        titleEn: 'MONA, Money Assistant',
        titleId: 'MONA, Money Assistant',
        descEn: '', descId: '',
        images: ['assets/Project/Mona/image.png', 'assets/Project/Mona/image (1).png']
    },
    'project-pelita': {
        titleEn: 'Pelita, Accessibility superapp',
        titleId: 'Pelita, Superapp aksesibilitas',
        descEn: '', descId: '',
        images: [
            'assets/Project/Pelita/d7e94b10-2734-49cf-8708-bcc07bcc9039.jpg',
            'assets/Project/Pelita/b0dc643f-a807-4aff-bc85-608408d337e7.jpg',
            'assets/Project/Pelita/8415ea43-351f-4734-b07c-0012fa416c3e.jpg'
        ]
    },
    'research': {
        titleEn: 'Thesis, preliminary results',
        titleId: 'Tugas Akhir, hasil awal',
        descEn: 'Figures from the thesis proposal (Oct 2026). Labels are in Indonesian.',
        descId: 'Gambar dari proposal Tugas Akhir (Okt 2026).',
        images: [
            'assets/research/style-clusters.jpg',
            'assets/research/cluster-trends.jpg',
            'assets/research/color-palettes.jpg',
            'assets/research/attribute-trends.jpg'
        ]
    },
    'project-manasik': {
        titleEn: 'Paham Manasik, Tawaf and sa’i simulation',
        titleId: 'Paham Manasik, Simulasi tawaf dan sa’i',
        descEn: 'Screenshots from development build 0.1.0 (in Indonesian).',
        descId: 'Tangkapan layar dari build pengembangan 0.1.0.',
        images: [
            'assets/Project/Paham Manasik/tawaf.jpg',
            'assets/Project/Paham Manasik/sai.jpg',
            'assets/Project/Paham Manasik/menu.jpg',
            'assets/Project/Paham Manasik/skenario.jpg'
        ]
    },
    'project-rbsm': {
        titleEn: 'Chain Transfer RBSM',
        titleId: 'Chain Transfer RBSM',
        descEn: 'Slides from our Operations Research presentation (in Indonesian).',
        descId: 'Slide dari presentasi Riset Operasi kami.',
        images: [
            'assets/Project/RBSM/slide-20.jpg',
            'assets/Project/RBSM/slide-13.jpg',
            'assets/Project/RBSM/slide-17.jpg',
            'assets/Project/RBSM/slide-18.jpg'
        ]
    },
    'project-rec': {
        titleEn: 'Product Recommendation System',
        titleId: 'Sistem Rekomendasi Produk',
        descEn: '', descId: '',
        images: [
            'assets/Project/Product Recommendation System/0.png',
            'assets/Project/Product Recommendation System/0 (1).png'
        ]
    }
};

function storageGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
}

function storageSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* private mode */ }
}

function currentLang() {
    return document.documentElement.lang === 'id' ? 'id' : 'en';
}

function pick(obj, field) {
    return currentLang() === 'id' ? obj[field + 'Id'] : obj[field + 'En'];
}

document.addEventListener('DOMContentLoaded', () => {
    renderAlbums();
    buildCertSet();
    buildDatasetSet();
    initLanguage();
    initMenu();
    initHeader();
    initSectionSpy();
    initLightbox();
    initCertPeek();
    initShare();
    initCopyEmail();
    initResumeLinks();
    initReveal();

    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
});

// ===== Reveal on scroll =====
function initReveal() {
    if (!('IntersectionObserver' in window)) return;
    // Only headings and project images move: they mark a new section or a new piece of work.
    // Records, tables and links stay still so they can be read straight away.
    const targets = document.querySelectorAll('.section-head, .project-shots');
    targets.forEach(el => el.classList.add('rv'));

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
        });
    }, { rootMargin: '0px 0px -8% 0px' });

    targets.forEach(el => observer.observe(el));
}

// ===== Section menu on narrow screens =====
function initMenu() {
    const btn = document.getElementById('menuBtn');
    const nav = document.getElementById('siteNav');
    if (!btn || !nav) return;

    const setOpen = open => {
        nav.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', String(open));
    };

    btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('click', e => {
        if (!e.target.closest('#siteNav, #menuBtn')) setOpen(false);
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && nav.classList.contains('is-open')) {
            setOpen(false);
            btn.focus();
        }
    });
}

// ===== Language =====
function initLanguage() {
    const buttons = document.querySelectorAll('[data-set-lang]');

    function apply(lang) {
        document.documentElement.lang = lang;
        document.querySelectorAll('[data-lang-en]').forEach(el => {
            el.innerHTML = el.getAttribute(lang === 'id' ? 'data-lang-id' : 'data-lang-en');
        });
        // Labels and image descriptions: English sits in the attribute itself, Indonesian in data-*-id
        [['aria-label', 'data-aria-id', 'data-aria-en'], ['alt', 'data-alt-id', 'data-alt-en']].forEach(([attr, idAttr, enAttr]) => {
            document.querySelectorAll(`[${idAttr}]`).forEach(el => {
                if (!el.hasAttribute(enAttr)) el.setAttribute(enAttr, el.getAttribute(attr));
                el.setAttribute(attr, el.getAttribute(lang === 'id' ? idAttr : enAttr));
            });
        });
        buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
        document.dispatchEvent(new CustomEvent('langchange'));
    }

    apply(storageGet('lang') === 'id' ? 'id' : 'en');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.setLang;
            if (lang === currentLang()) return;
            storageSet('lang', lang);
            document.body.classList.add('is-swapping');
            setTimeout(() => {
                apply(lang);
                document.body.classList.remove('is-swapping');
            }, 150);
        });
    });
}

// ===== Header border once the page moves =====
function initHeader() {
    const header = document.getElementById('siteHeader');
    if (!header) return;
    const update = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
}

// ===== Highlight the nav link for the section in view =====
function initSectionSpy() {
    const links = document.querySelectorAll('.site-nav a');
    const byId = {};
    links.forEach(a => { byId[a.getAttribute('href').slice(1)] = a; });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            links.forEach(a => a.classList.remove('is-current'));
            const link = byId[entry.target.id];
            if (link) link.classList.add('is-current');
        });
    }, { rootMargin: '-45% 0px -50% 0px' });

    // The hero has no link of its own; seeing it clears the highlight
    const hero = document.getElementById('top');
    if (hero) observer.observe(hero);

    Object.keys(byId).forEach(id => {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
    });
}

// ===== Albums =====
function renderAlbums() {
    const container = document.getElementById('albums');
    if (!container) return;

    Object.entries(ALBUMS).forEach(([key, album]) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'album';
        btn.dataset.album = key;
        btn.dataset.index = '0';

        const cover = document.createElement('span');
        cover.className = 'album-cover';
        const img = document.createElement('img');
        img.src = album.cover;
        img.alt = '';
        img.loading = 'lazy';
        cover.appendChild(img);

        const caption = document.createElement('span');
        caption.className = 'album-caption';
        const title = document.createElement('span');
        title.className = 'album-title';
        title.setAttribute('data-lang-en', album.titleEn);
        title.setAttribute('data-lang-id', album.titleId);
        title.textContent = album.titleEn;
        const count = document.createElement('span');
        count.className = 'album-count num';
        const n = album.images.length;
        count.setAttribute('data-lang-en', n + (n === 1 ? ' photo' : ' photos'));
        count.setAttribute('data-lang-id', n + ' foto');
        count.textContent = count.getAttribute('data-lang-en');
        caption.append(title, count);

        btn.append(cover, caption);
        container.appendChild(btn);
    });
}

// ===== Lightbox (albums + project screenshots) =====
function initLightbox() {
    const box = document.getElementById('lightbox');
    const img = document.getElementById('lightboxImg');
    const title = document.getElementById('lightboxTitle');
    const desc = document.getElementById('lightboxDesc');
    const count = document.getElementById('lightboxCount');
    const prev = document.getElementById('lightboxPrev');
    const next = document.getElementById('lightboxNext');
    const close = document.getElementById('lightboxClose');
    const error = document.getElementById('lightboxError');
    if (!box || !img) return;

    // Everything behind the open lightbox goes inert, so Tab and screen readers stay inside it
    const behind = document.querySelectorAll('.skip-link, #siteHeader, #main, .site-footer');

    let set = null;
    let index = 0;
    let opener = null;

    function render() {
        const src = set.images[index];
        // Sets may carry a caption per image (certificates); albums share one
        const item = set.items ? set.items[index] : null;
        const heading = item ? item.title : pick(set, 'title');
        img.classList.add('is-loading');
        img.hidden = false;
        error.hidden = true;
        img.onload = () => img.classList.remove('is-loading');
        img.onerror = () => {
            img.classList.remove('is-loading');
            img.hidden = true;
            error.hidden = false;
        };
        img.src = src;
        img.alt = heading + ', ' + (index + 1);
        title.textContent = heading;
        desc.textContent = item ? item.desc : (pick(set, 'desc') || '');
        if (item && item.url) {
            const link = document.createElement('a');
            link.href = item.url;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.textContent = currentLang() === 'id' ? 'Verifikasi' : 'Verify';
            desc.append(' · ', link);
        }
        count.textContent = (index + 1) + ' / ' + set.images.length;
        const multi = set.images.length > 1;
        prev.hidden = !multi;
        next.hidden = !multi;

        // Warm the next image so stepping through feels instant
        if (multi) new Image().src = set.images[(index + 1) % set.images.length];
    }

    function open(key, start, trigger) {
        set = ALBUMS[key] || SCREENSHOTS[key];
        if (!set) return;
        index = start || 0;
        opener = trigger;
        render();
        box.hidden = false;
        behind.forEach(el => { el.inert = true; });
        document.body.style.overflow = 'hidden';
        close.focus();
    }

    function shut() {
        box.hidden = true;
        behind.forEach(el => { el.inert = false; });
        img.removeAttribute('src');
        document.body.style.overflow = '';
        if (opener) opener.focus();
    }

    function step(dir) {
        index = (index + dir + set.images.length) % set.images.length;
        render();
    }

    document.addEventListener('click', e => {
        const trigger = e.target.closest('[data-album]');
        if (!trigger) return;
        open(trigger.dataset.album, parseInt(trigger.dataset.index || '0', 10), trigger);
    });

    prev.addEventListener('click', () => step(-1));
    next.addEventListener('click', () => step(1));
    close.addEventListener('click', shut);

    // Clicking the dark area around the photo closes it
    box.querySelector('.lightbox-stage').addEventListener('click', e => {
        if (e.target.classList.contains('lightbox-stage')) shut();
    });

    document.addEventListener('keydown', e => {
        if (box.hidden) return;
        if (e.key === 'Escape') shut();
        else if (e.key === 'ArrowRight' && set.images.length > 1) step(1);
        else if (e.key === 'ArrowLeft' && set.images.length > 1) step(-1);
    });

    // Basic swipe on touch screens
    let touchX = null;
    box.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', e => {
        if (touchX === null || set.images.length < 2) return;
        const dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
        touchX = null;
    });

    document.addEventListener('langchange', () => {
        if (!box.hidden && set) render();
    });
}

// ===== Thesis dataset samples =====
function buildDatasetSet() {
    const buttons = document.querySelectorAll('.thesis-sample');
    if (!buttons.length) return;
    SCREENSHOTS.dataset = { images: [], items: [] };
    buttons.forEach(btn => {
        SCREENSHOTS.dataset.images.push(btn.dataset.sampleImg);
        SCREENSHOTS.dataset.items.push({
            title: btn.dataset.sampleBrand + ', ' + btn.dataset.sampleSeason,
            desc: 'Vogue Runway',
            url: ''
        });
    });
}

// ===== Certificates =====
// One lightbox set built from the table rows, so prev/next steps through every certificate.
function buildCertSet() {
    const buttons = document.querySelectorAll('.cert-name');
    if (!buttons.length) return;
    SCREENSHOTS.certs = {
        titleEn: 'Certifications',
        titleId: 'Sertifikasi',
        images: [],
        items: []
    };
    buttons.forEach(btn => {
        SCREENSHOTS.certs.images.push(btn.dataset.certImg);
        SCREENSHOTS.certs.items.push({
            title: btn.textContent.trim(),
            desc: btn.dataset.certIssuer + ' · ' + btn.dataset.certDate,
            url: btn.dataset.certUrl || ''
        });
    });
}

// Hovering a certificate name with a mouse or pen shows a small preview next to the pointer.
// Decided per event rather than per device: touch-screen laptops report themselves as
// touch devices, yet their users still hover with a trackpad. A tap opens the lightbox instead.
function initCertPeek() {
    const buttons = document.querySelectorAll('.cert-name');
    if (!buttons.length) return;

    const peek = document.createElement('div');
    peek.className = 'cert-peek';
    peek.setAttribute('aria-hidden', 'true');
    const peekImg = document.createElement('img');
    peekImg.alt = '';
    peek.appendChild(peekImg);
    document.body.appendChild(peek);

    const isHover = e => e.pointerType === 'mouse' || e.pointerType === 'pen';
    let lastX = 0;
    let lastY = 0;

    // Warm the cache once a pointer reaches the table, so previews appear instantly
    const table = document.querySelector('.cert-table');
    if (table) {
        table.addEventListener('pointerenter', e => {
            if (!isHover(e)) return;
            buttons.forEach(btn => { new Image().src = btn.dataset.certImg; });
        }, { once: true });
    }

    function place(x, y) {
        lastX = x;
        lastY = y;
        const w = peek.offsetWidth;
        const h = peek.offsetHeight;
        // Sit just left of the table, in the empty column, so no certificate names are covered.
        // On narrow layouts with no room there, fall back to beside the pointer.
        const tableLeft = table ? table.getBoundingClientRect().left : x;
        let left = tableLeft - w - 24;
        if (left < 12) left = Math.min(x + 24, window.innerWidth - w - 12);
        const top = Math.min(Math.max(12, y - h / 2), window.innerHeight - h - 12);
        peek.style.transform = `translate(${left}px, ${top}px)`;
    }

    // Height is only known once the image has loaded
    peekImg.addEventListener('load', () => place(lastX, lastY));

    const hide = () => peek.classList.remove('is-visible');
    let shownAtY = 0;

    buttons.forEach(btn => {
        btn.addEventListener('pointerenter', e => {
            if (!isHover(e)) return;
            peekImg.src = btn.dataset.certImg;
            peek.classList.add('is-visible');
            shownAtY = window.scrollY;
            place(e.clientX, e.clientY);
        });
        btn.addEventListener('pointermove', e => {
            if (isHover(e)) place(e.clientX, e.clientY);
        });
        btn.addEventListener('pointerleave', hide);
        btn.addEventListener('click', hide);
    });

    // Close once the page has really moved; trackpads emit tiny scrolls while hovering
    window.addEventListener('scroll', () => {
        if (Math.abs(window.scrollY - shownAtY) > 40) hide();
    }, { passive: true });
}

// ===== Share =====
// The system share sheet sends the QR card and the contact text together to whichever app is picked.
// Browsers that cannot share files get a small menu instead.
const SITE_URL = 'https://adityahandrian.github.io/';

// Short addresses without labels, so each one fits on a single line in a chat bubble
function shareText() {
    const isId = currentLang() === 'id';
    return [
        'Muhammad Aditya Handrian',
        isId ? 'Mahasiswa Informatika ITS' : 'Informatics student at ITS',
        '',
        isId ? 'Portofolio:' : 'Portfolio:',
        'https://adityahandrian.github.io',
        '',
        isId ? 'Kontak:' : 'Contact:',
        'adityahandriann@gmail.com',
        'linkedin.com/in/adityahandrian',
        'github.com/AdityaHandrian',
        'instagram.com/adityahandrian',
        'x.com/adtyhn'
    ].join('\n');
}

const shareCardPath = () => currentLang() === 'id' ? 'assets/share-card-id.jpg' : 'assets/share-card-en.jpg';

function initShare() {
    const btn = document.getElementById('shareBtn');
    const menu = document.getElementById('shareMenu');

    // Text and card follow the page language
    const updateLinks = () => {
        const text = encodeURIComponent(shareText());
        document.querySelectorAll('.js-share-wa').forEach(a => { a.href = 'https://wa.me/?text=' + text; });
        document.querySelectorAll('.js-share-mail').forEach(a => {
            a.href = 'mailto:?subject=' + encodeURIComponent('Muhammad Aditya Handrian') + '&body=' + encodeURIComponent(shareText().replace(/\n/g, '\r\n'));
        });
    };
    updateLinks();
    document.addEventListener('langchange', updateLinks);

    // One click saves the QR card and copies the text, which already holds the link and every contact
    document.querySelectorAll('.js-share-all').forEach(all => {
        all.addEventListener('click', async () => {
            const copied = navigator.clipboard
                ? await navigator.clipboard.writeText(shareText()).then(() => true, () => false)
                : false;
            const link = document.createElement('a');
            link.href = shareCardPath();
            link.download = 'Muhammad_Aditya_Handrian.jpg';
            link.click();
            const isId = currentLang() === 'id';
            all.textContent = copied
                ? (isId ? 'Tersimpan & tersalin' : 'Saved and copied')
                : (isId ? 'Kartu diunduh' : 'Card downloading');
            setTimeout(() => {
                all.textContent = all.getAttribute(currentLang() === 'id' ? 'data-lang-id' : 'data-lang-en');
            }, 2400);
        });
    });

    document.querySelectorAll('.js-copy-link').forEach(copy => {
        if (!navigator.clipboard) {
            copy.hidden = true;
            return;
        }
        copy.addEventListener('click', () => {
            navigator.clipboard.writeText(SITE_URL).then(() => {
                copy.textContent = currentLang() === 'id' ? 'Tautan disalin' : 'Link copied';
                setTimeout(() => {
                    copy.textContent = copy.getAttribute(currentLang() === 'id' ? 'data-lang-id' : 'data-lang-en');
                }, 1800);
            });
        });
    });

    if (!btn || !menu) return;

    const setOpen = open => {
        menu.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
    };

    const canShareFiles = () => {
        try {
            return navigator.canShare({ files: [new File([''], 'card.jpg', { type: 'image/jpeg' })] });
        } catch {
            return false;
        }
    };
    const useNative = navigator.share && (canShareFiles() || window.matchMedia('(pointer: coarse)').matches);

    // The share sheet only opens straight from a tap, so the card has to be loaded beforehand
    let card = null;
    const loadCard = () => {
        const path = shareCardPath();
        card = null;
        fetch(path)
            .then(res => res.ok ? res.blob() : Promise.reject(new Error(String(res.status))))
            .then(blob => {
                if (path === shareCardPath()) card = new File([blob], 'Muhammad_Aditya_Handrian.jpg', { type: 'image/jpeg' });
            })
            .catch(() => { /* the text is still shared without the card */ });
    };
    if (useNative) {
        if (document.readyState === 'complete') loadCard();
        else window.addEventListener('load', loadCard);
        document.addEventListener('langchange', loadCard);
    }

    btn.addEventListener('click', e => {
        e.stopPropagation();
        if (useNative) {
            const data = { title: 'Muhammad Aditya Handrian', text: shareText() };
            const withCard = card && { ...data, files: [card] };
            navigator.share(withCard && navigator.canShare && navigator.canShare(withCard) ? withCard : data)
                .catch(err => { if (err.name !== 'AbortError') setOpen(true); });
            return;
        }
        setOpen(menu.hidden);
    });

    menu.addEventListener('click', e => {
        // Let the copy confirmation show before closing; links close right away
        if (e.target.closest('a')) setOpen(false);
        e.stopPropagation();
    });
    document.addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !menu.hidden) {
            setOpen(false);
            btn.focus();
        }
    });
}

// ===== Copy email =====
function initCopyEmail() {
    const btn = document.getElementById('copyEmail');
    if (!btn || !navigator.clipboard) {
        if (btn) btn.hidden = true;
        return;
    }

    btn.addEventListener('click', () => {
        navigator.clipboard.writeText(btn.dataset.copy).then(() => {
            btn.classList.add('is-done');
            btn.textContent = currentLang() === 'id' ? 'Disalin' : 'Copied';
            setTimeout(() => {
                btn.classList.remove('is-done');
                btn.textContent = btn.getAttribute(currentLang() === 'id' ? 'data-lang-id' : 'data-lang-en');
            }, 1800);
        });
    });
}

// ===== Resume links =====
// The CV follows the page language: resume.pdf is English, resume-id.pdf Indonesian.
// Mobile browsers often download PDFs instead of showing them; "view" links go through Google's viewer there.
function initResumeLinks() {
    const isLocal = ['localhost', '127.0.0.1', ''].includes(window.location.hostname);
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    function update() {
        const file = currentLang() === 'id' ? 'assets/resume-id.pdf' : 'assets/resume.pdf';
        const view = isMobile && !isLocal
            ? 'https://docs.google.com/viewer?url=' + encodeURIComponent(SITE_URL + file) + '&embedded=true'
            : file;
        document.querySelectorAll('.js-resume-view').forEach(a => { a.href = view; });
        document.querySelectorAll('.js-resume-download').forEach(a => { a.href = file; });
    }

    update();
    document.addEventListener('langchange', update);
}
