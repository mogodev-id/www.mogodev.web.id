// Tailwind Configuration
tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                ubuntu: ['Ubuntu', 'sans-serif'],
            },
            colors: {
                brand: {
                    50: '#eff6ff',
                    100: '#dbeafe',
                    500: '#3b82f6',
                    600: '#2563eb',
                    700: '#1d4ed8',
                    900: '#0f172a',
                    950: '#020617',
                }
            }
        }
    }
}

// Application Logic
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Mobile Menu Toggle
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');

    if (btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });

        // Close mobile menu when a link is clicked
        const mobileLinks = menu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.add('hidden');
            });
        });
    }

    // Set Current Year in Footer
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                navbar.classList.add('shadow-md');
            } else {
                navbar.classList.remove('shadow-md');
            }
        });
    }
});

// WhatsApp Integration (must be in global scope to be called by onclick)
function kirimWhatsApp() {
    const nama = document.getElementById('wa-nama').value;
    const email = document.getElementById('wa-email').value;
    const pesan = document.getElementById('wa-pesan').value;

    if (!nama || !pesan) {
        alert('Mohon isi Nama dan Pesan Anda terlebih dahulu.');
        return;
    }

    const waNumber = "6281261089777";
    const text = `Halo tim Mogodev, saya ingin berkonsultasi.%0A%0A*Nama:* ${nama}%0A*Email:* ${email ? email : '-'}%0A*Pesan:* ${pesan}`;
    
    const waUrl = `https://wa.me/${waNumber}?text=${text}`;
    window.open(waUrl, '_blank');
}
