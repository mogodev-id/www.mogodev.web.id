// Mogodev - site configuration & logic (vanilla JS)
const SITE_CONFIG = {
    waNumber: '6281261089777',
    contactEmail: 'info@mogodev.web.id',
    blogUrl: 'https://blog.mogodev.web.id',
    // Isi dengan URL kalender booking (mis. Cal.com) untuk menampilkan tombol jadwal
    bookingUrl: '',
    // Blogger JSONP feed - berfungsi lintas domain tanpa proxy
    blogFeed: 'https://blog.mogodev.web.id/feeds/posts/default?alt=json-in-script&callback=mogodevRenderFeed&max-results=3',
    // Isi dengan Measurement ID GA4 Anda untuk mengaktifkan analytics
    gaMeasurementId: ''
};

document.addEventListener('DOMContentLoaded', () => {
    setCurrentYear();
    initMobileMenu();
    initNavbarShadow();
    initTheme();
    initLatestArticles();
    initBooking();
    initAnalytics();
});

/* ---------- Booking konsultasi (opsional) ---------- */
function initBooking() {
    const btn = document.getElementById('booking-button');
    if (!btn || !SITE_CONFIG.bookingUrl) return;
    btn.href = SITE_CONFIG.bookingUrl;
    btn.classList.remove('hidden');
}

/* ---------- Utilitas ---------- */
function setCurrentYear() {
    const el = document.getElementById('current-year');
    if (el) el.textContent = new Date().getFullYear();
}

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (c) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
}

function safeUrl(url) {
    try {
        const parsed = new URL(url, SITE_CONFIG.blogUrl);
        return ['http:', 'https:'].includes(parsed.protocol) ? parsed.href : SITE_CONFIG.blogUrl;
    } catch (e) {
        return SITE_CONFIG.blogUrl;
    }
}

function setFormStatus(message, type) {
    const el = document.getElementById('form-status');
    if (!el) return;
    el.textContent = message;
    el.className = message
        ? `mt-3 text-sm ${type === 'error' ? 'text-red-300' : 'text-emerald-300'}`
        : 'hidden';
}

/* ---------- Navigasi ---------- */
function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    if (!btn || !menu) return;

    btn.addEventListener('click', () => menu.classList.toggle('hidden'));
    menu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => menu.classList.add('hidden'));
    });
}

function initNavbarShadow() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    const update = () => navbar.classList.toggle('shadow-md', window.scrollY > 20);
    window.addEventListener('scroll', update, { passive: true });
    update();
}

/* ---------- Tema terang/gelap ---------- */
function initTheme() {
    const saved = localStorage.getItem('mogodev-theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
        document.documentElement.classList.add('dark');
    }
    updateThemeIcon();

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
        btn.addEventListener('click', toggleTheme);
    });
}

function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('mogodev-theme', isDark ? 'dark' : 'light');
    updateThemeIcon();
}

function updateThemeIcon() {
    const isDark = document.documentElement.classList.contains('dark');
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
        const use = btn.querySelector('use');
        if (use) use.setAttribute('href', `/icons/sprite.svg#${isDark ? 'sun' : 'moon'}`);
        btn.setAttribute('aria-label', isDark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap');
        btn.setAttribute('title', isDark ? 'Tema terang' : 'Tema gelap');
    });
}

/* ---------- Artikel terbaru dari Blogger (JSONP) ---------- */
function initLatestArticles() {
    const grid = document.getElementById('riset-grid');
    if (!grid) return;

    // Fallback: artikel nyata dari blog Mogodev bila feed gagal dimuat
    const fallbackArticles = [
        {
            title: 'Memanfaatkan Influencer dalam Strategi Pemasaran Afiliasi',
            url: SITE_CONFIG.blogUrl + '/2023/03/memanfaatkan-influencer-dalam-strategi-pemasaran-afiliasi.html',
            date: '24 Mar 2023',
            excerpt: 'Strategi memilih dan bekerja sama dengan influencer untuk kampanye afiliasi yang efektif.'
        },
        {
            title: 'Mudah Membuat Logo dengan DesignEvo',
            url: SITE_CONFIG.blogUrl + '/2022/01/designevo.html',
            date: '1 Jan 2022',
            excerpt: 'Panduan praktis membuat identitas visual brand menggunakan tools desain online.'
        },
        {
            title: 'Mudah Membuat Desain Grafis dengan DesignCap',
            url: SITE_CONFIG.blogUrl + '/2021/12/designcap.html',
            date: '31 Des 2021',
            excerpt: 'Pernahkah Anda membuat desain untuk poster, infografis, logo dan sebagainya? Simak panduan cepatnya.'
        }
    ];

    const renderCards = (articles) => {
        grid.innerHTML = articles.map((article) => `
            <article class="article-card group flex flex-col bg-white dark:bg-slate-800/70 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div class="flex items-center gap-2 text-xs text-brand-600 dark:text-brand-400 font-medium mb-3">
                    <svg class="w-4 h-4" aria-hidden="true"><use href="/icons/sprite.svg#clock"></use></svg>
                    <span>${escapeHtml(article.date)}</span>
                </div>
                <h4 class="text-lg font-semibold text-slate-900 dark:text-white mb-2 leading-snug">
                    ${escapeHtml(article.title)}
                </h4>
                <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5 flex-grow">
                    ${escapeHtml(article.excerpt)}
                </p>
                <a href="${safeUrl(article.url)}" target="_blank" rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors">
                    Baca artikel
                    <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true"><use href="/icons/sprite.svg#arrow-right"></use></svg>
                </a>
            </article>
        `).join('');
    };

    // Callback global dipanggil oleh script JSONP dari Blogger
    window.mogodevRenderFeed = (data) => {
        try {
            const entries = (data && data.feed && data.feed.entry) || [];
            if (!entries.length) throw new Error('Feed kosong');

            const total = data.feed['openSearch$totalResults'] && data.feed['openSearch$totalResults']['$t'];
            const countEl = document.getElementById('artikel-count');
            if (countEl && total) countEl.textContent = total;

            const articles = entries.slice(0, 3).map((entry) => {
                const links = entry.link || [];
                const alternate = links.find((link) => link.rel === 'alternate');
                const title = (entry.title && entry.title['$t']) || 'Artikel Mogodev';
                const rawSummary = (entry.summary && entry.summary['$t'])
                    || (entry.content && entry.content['$t'])
                    || '';
                let excerpt = rawSummary
                    .replace(/<[^>]*>/g, ' ')
                    .replace(/&nbsp;/g, ' ')
                    .replace(/\s+/g, ' ')
                    .trim();
                if (excerpt.startsWith(title)) excerpt = excerpt.slice(title.length).trim();
                return {
                    title: title,
                    url: alternate ? alternate.href : SITE_CONFIG.blogUrl,
                    date: entry.published && entry.published['$t']
                        ? new Date(entry.published['$t']).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
                        : 'Artikel',
                    excerpt: excerpt.slice(0, 140) || 'Baca publikasi riset terbaru dari Mogodev.'
                };
            });
            renderCards(articles);
        } catch (error) {
            renderCards(fallbackArticles);
        } finally {
            delete window.mogodevRenderFeed;
        }
    };

    const script = document.createElement('script');
    script.src = SITE_CONFIG.blogFeed;
    script.async = true;
    script.onerror = () => renderCards(fallbackArticles);
    document.head.appendChild(script);
}

/* ---------- Kontak: WhatsApp + fallback email ---------- */
function getFormValues() {
    return {
        nama: (document.getElementById('wa-nama') || {}).value || '',
        email: (document.getElementById('wa-email') || {}).value || '',
        pesan: (document.getElementById('wa-pesan') || {}).value || ''
    };
}

function validateForm(data) {
    if (!data.nama.trim()) {
        setFormStatus('Mohon isi Nama Anda terlebih dahulu.', 'error');
        document.getElementById('wa-nama').focus();
        return false;
    }
    if (!data.pesan.trim()) {
        setFormStatus('Mohon isi Pesan Anda terlebih dahulu.', 'error');
        document.getElementById('wa-pesan').focus();
        return false;
    }
    return true;
}

function kirimWhatsApp() {
    const data = getFormValues();
    setFormStatus('', '');
    if (!validateForm(data)) return;

    const text = 'Halo tim Mogodev, saya ingin berkonsultasi.%0A%0A'
        + '*Nama:* ' + encodeURIComponent(data.nama.trim()) + '%0A'
        + '*Email:* ' + encodeURIComponent(data.email.trim() || '-') + '%0A'
        + '*Pesan:* ' + encodeURIComponent(data.pesan.trim());

    const waUrl = 'https://wa.me/' + SITE_CONFIG.waNumber + '?text=' + text;
    const opened = window.open(waUrl, '_blank', 'noopener,noreferrer');

    const fallback = document.getElementById('wa-fallback');
    if (fallback) fallback.classList.remove('hidden');
    if (opened) {
        setFormStatus('Pesan siap dikirim di WhatsApp. Jika jendela tidak terbuka, gunakan tautan fallback di bawah.', 'success');
    } else {
        setFormStatus('Popup WhatsApp diblokir browser. Silakan gunakan tautan fallback di bawah.', 'error');
    }
}

function kirimEmail() {
    const data = getFormValues();
    setFormStatus('', '');
    if (!validateForm(data)) return;

    const subject = encodeURIComponent('Konsultasi Mogodev - ' + data.nama.trim());
    const body = encodeURIComponent(
        'Nama: ' + data.nama.trim() + '\n'
        + 'Email: ' + (data.email.trim() || '-') + '\n\n'
        + 'Pesan:\n' + data.pesan.trim()
    );
    window.location.href = 'mailto:' + SITE_CONFIG.contactEmail + '?subject=' + subject + '&body=' + body;
    setFormStatus('Membuka aplikasi email Anda...', 'success');
}

/* ---------- Langganan riset (via email, tanpa backend) ---------- */
function langgananRiset() {
    const input = document.getElementById('newsletter-email');
    const status = document.getElementById('newsletter-status');
    if (!input || !status) return;

    const email = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.textContent = 'Mohon masukkan alamat email yang valid.';
        status.className = 'mt-2 text-xs text-red-300';
        return;
    }

    const subject = encodeURIComponent('Langganan riset Mogodev');
    const body = encodeURIComponent('Email: ' + email + '\n\nMohon daftarkan saya ke daftar distribusi riset Mogodev.');
    window.location.href = 'mailto:' + SITE_CONFIG.contactEmail + '?subject=' + subject + '&body=' + body;
    status.textContent = 'Membuka aplikasi email untuk mengirim permintaan langganan.';
    status.className = 'mt-2 text-xs text-emerald-300';
    input.value = '';
}

/* ---------- Analytics (opsional) ---------- */
function initAnalytics() {
    const id = SITE_CONFIG.gaMeasurementId;
    if (!id || !/^G-[A-Z0-9]+$/.test(id)) return; // belum dikonfigurasi

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id);

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(script);
}
