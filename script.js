// Inisialisasi elemen DOM
const envelope = document.querySelector('.envelope');
const openBtn = document.getElementById('openBtn');
const closeBtn = document.getElementById('closeBtn');
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');
const confettiContainer = document.querySelector('.confetti-container');

// Variabel status
let isEnvelopeOpen = false;
let isMusicPlaying = false;

// Fungsi untuk membuka amplop
function openEnvelope() {
    if (!isEnvelopeOpen) {
        envelope.classList.add('open');
        openBtn.classList.add('hidden');
        closeBtn.classList.remove('hidden');
        isEnvelopeOpen = true;
        
        // Buat efek konfeti saat amplop dibuka
        createConfetti();
        
        // Putar musik secara otomatis (opsional)
        if (!isMusicPlaying) {
            playMusic();
        }
    }
}

// Fungsi untuk menutup amplop
function closeEnvelope() {
    if (isEnvelopeOpen) {
        envelope.classList.remove('open');
        openBtn.classList.remove('hidden');
        closeBtn.classList.add('hidden');
        isEnvelopeOpen = false;
    }
}

// Fungsi untuk mengontrol musik
function toggleMusic() {
    if (isMusicPlaying) {
        pauseMusic();
    } else {
        playMusic();
    }
}

function playMusic() {
    bgMusic.play().then(() => {
        isMusicPlaying = true;
        musicBtn.innerHTML = '<i class="fas fa-pause"></i> Jeda Musik';
        musicBtn.classList.add('playing');
    }).catch(error => {
        console.log("Autoplay diblokir, pengguna harus mengklik tombol terlebih dahulu");
        // Jika autoplay diblokir, ubah teks tombol
        musicBtn.innerHTML = '<i class="fas fa-play"></i> Putar Musik';
    });
}

function pauseMusic() {
    bgMusic.pause();
    isMusicPlaying = false;
    musicBtn.innerHTML = '<i class="fas fa-play"></i> Putar Musik';
    musicBtn.classList.remove('playing');
}

// Fungsi untuk membuat efek konfeti
function createConfetti() {
    // Hapus konfeti sebelumnya jika ada
    confettiContainer.innerHTML = '';
    
    // Buat elemen konfeti
    const colors = ['#ff6b8b', '#ff8e53', '#6a11cb', '#2575fc', '#3a7bd5', '#00d2ff'];
    const confettiCount = 150;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        // Properti konfeti acak
        const size = Math.random() * 10 + 5;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const posX = Math.random() * 100;
        const delay = Math.random() * 5;
        const duration = Math.random() * 3 + 2;
        
        // Atur style konfeti
        confetti.style.width = `${size}px`;
        confetti.style.height = `${size}px`;
        confetti.style.backgroundColor = color;
        confetti.style.position = 'absolute';
        confetti.style.top = '-10px';
        confetti.style.left = `${posX}%`;
        confetti.style.borderRadius = size < 10 ? '50%' : '2px';
        confetti.style.opacity = '0.9';
        
        // Animasi konfeti
        confetti.style.animation = `fall ${duration}s ease-in ${delay}s forwards`;
        
        // Tambahkan ke container
        confettiContainer.appendChild(confetti);
        
        // Hapus konfeti setelah animasi selesai
        setTimeout(() => {
            confetti.remove();
        }, (duration + delay) * 1000);
    }
    
    // Tambahkan CSS untuk animasi jatuh
    if (!document.getElementById('confetti-animation')) {
        const style = document.createElement('style');
        style.id = 'confetti-animation';
        style.textContent = `
            @keyframes fall {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 0.9;
                }
                100% {
                    transform: translateY(100vh) rotate(720deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Fungsi untuk membuat hati berjatuhan di background
function createFloatingHearts() {
    const heartsContainer = document.querySelector('.hearts-background');
    
    // Hapus semua hati yang ada
    heartsContainer.innerHTML = '';
    
    // Buat hati dalam jumlah banyak
    const heartCount = 20;
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤';
        
        // Properti hati acak
        const size = Math.random() * 25 + 15;
        const left = Math.random() * 100;
        const delay = Math.random() * 15;
        const duration = Math.random() * 20 + 10;
        const opacity = Math.random() * 0.3 + 0.1;
        
        // Atur style hati
        heart.style.position = 'absolute';
        heart.style.fontSize = `${size}px`;
        heart.style.color = `rgba(255, 255, 255, ${opacity})`;
        heart.style.left = `${left}%`;
        heart.style.top = '100vh';
        heart.style.zIndex = '0';
        heart.style.animation = `floatHearts ${duration}s linear ${delay}s infinite`;
        
        // Tambahkan ke container
        heartsContainer.appendChild(heart);
    }
}

// Event Listeners
openBtn.addEventListener('click', openEnvelope);
closeBtn.addEventListener('click', closeEnvelope);
musicBtn.addEventListener('click', toggleMusic);

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    // Buat efek hati berjatuhan
    createFloatingHearts();
    
    // Tambahkan efek hover pada tombol navigasi
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Tambahkan efek ketikan pada surat (jika ada)
    const letterText = document.querySelector('.letter-text');
    if (letterText) {
        const originalText = letterText.innerHTML;
        letterText.innerHTML = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < originalText.length) {
                letterText.innerHTML += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 10);
            }
        };
        
        // Mulai efek ketikan saat amplop dibuka
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.attributeName === 'class') {
                    if (envelope.classList.contains('open')) {
                        // Tunggu sedikit sebelum mulai mengetik
                        setTimeout(typeWriter, 500);
                        observer.disconnect();
                    }
                }
            });
        });
        
        observer.observe(envelope, { attributes: true });
    }
});

// Handle perubahan visibilitas halaman
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Jeda musik saat tab tidak aktif
        if (isMusicPlaying) {
            bgMusic.pause();
        }
    } else {
        // Lanjutkan musik saat tab aktif kembali
        if (isMusicPlaying) {
            bgMusic.play().catch(e => console.log("Tidak dapat memutar musik:", e));
        }
    }
});