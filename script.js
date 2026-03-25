/**
 * STEP 17: THE JAVASCRIPT LOGIC
 * This script handles the interaction when the theme button is clicked.
 */

// 1. Pilih button dari HTML menggunakan ID-nya
const themeBtn = document.getElementById('theme-toggle');

// 2. Tambahkan event listener 'click' pada button
themeBtn.addEventListener('click', () => {

    // 3. Toggle class 'dark-mode' pada tag <body>
    document.body.classList.toggle('dark-mode');

    // 4. Update teks button sesuai mode aktif
    if (document.body.classList.contains('dark-mode')) {
        themeBtn.textContent = 'Light Mode';
    } else {
        themeBtn.textContent = 'Dark Mode';
    }

    // 5. Simpan preferensi user ke localStorage agar tidak reset saat refresh
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// 6. Saat halaman dimuat, cek preferensi yang tersimpan
window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeBtn.textContent = 'Light Mode';
    } else {
        themeBtn.textContent = 'Dark Mode';
    }
});