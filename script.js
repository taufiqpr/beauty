// Multi-Stage Annoyance Logic
let dodgeCount = 0;
const maxDodge = 5;
const startBtn = document.getElementById('dodge-start-btn');

if (startBtn) {
    startBtn.onmouseover = function () {
        if (dodgeCount < maxDodge) {
            const x = Math.random() * (window.innerWidth - 150);
            const y = Math.random() * (window.innerHeight - 100);
            this.style.position = 'fixed';
            this.style.left = x + 'px';
            this.style.top = y + 'px';
            dodgeCount++;

            if (dodgeCount === 3) this.innerHTML = "Dikit lagi kena...";
            if (dodgeCount === maxDodge) this.innerHTML = "Ok, kena deh. Klik!";
        }
    };

    startBtn.onclick = function () {
        if (dodgeCount >= maxDodge) {
            nextStage(1, 2);
            runFakeLoader();
        } else {
            alert("Ayo dong, tangkap aku dulu! 😜");
        }
    };
}

function nextStage(current, next) {
    document.getElementById(`stage-${current}`).style.display = 'none';
    const nextEl = document.getElementById(`stage-${next}`);
    if (nextEl) nextEl.style.display = 'block';
}

// Fake Loader
function runFakeLoader() {
    const bar = document.getElementById('fake-loader');
    const status = document.getElementById('loader-status');
    let width = 0;
    const interval = setInterval(() => {
        if (width >= 99) {
            clearInterval(interval);
            setTimeout(() => {
                status.innerHTML = "Gagal. User TERLALU CANTIK. Meledak sistemnya! 🔥";
                status.style.color = "red";
                setTimeout(() => {
                    nextStage(2, 3);
                }, 1500);
            }, 1000);
        } else {
            width += Math.random() * 5;
            if (width > 99) width = 99;
            bar.style.width = width + '%';
            status.innerHTML = `Menganalisis kadar keimutan... (${Math.floor(width)}%)`;
        }
    }, 150);
}

// Captcha Logic
let selectedCaptcha = 0;
function toggleCaptcha(el) {
    el.classList.toggle('selected');
    selectedCaptcha = document.querySelectorAll('.captcha-item.selected').length;
}

function verifyCaptcha() {
    if (selectedCaptcha >= 1) {
        alert("Validasi Berhasil: Kamu resmi jadi Orang Paling Manis! ✨");
        nextStage(3, 4);
    } else {
        alert("Pilih salah satu dulu dong sayang... 🥺");
    }
}

function openFinal() {
    nextStage(5, 6); // Note: 6 doesn't exist but nextStage handles it safely if we hide container
    document.getElementById('annoying-stage').style.display = 'none';
    document.getElementById('actual-envelope-wrapper').style.display = 'flex';
}

// Envelope logic updated to handle new ID
const openEnvelopeBtn = document.getElementById('open-envelope-btn');
if (openEnvelopeBtn) {
    openEnvelopeBtn.onclick = () => {
        const envelope = document.getElementById('envelope');
        envelope.classList.add('open');
        envelope.classList.remove('close');
        openEnvelopeBtn.style.display = 'none';

        // After transition, ensure letter is perfectly clear
        setTimeout(() => {
            const letter = document.getElementById('letter');
            letter.style.zIndex = "100";
        }, 1000);
    };
}

let currentPage = 1;
const totalPages = 5;

// Envelope Opening
const envelope = document.getElementById('envelope');
const openBtn = document.getElementById('open');
const mainLetter = document.getElementById('letter');

// The original openBtn logic is now superseded by openEnvelopeBtn, but keeping it for context if needed elsewhere.
// openBtn.addEventListener('click', () => {
//     envelope.classList.add('open');
//     envelope.classList.remove('close');
//     openBtn.style.display = 'none';
// });

// Pagination Logic
function updatePages() {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(`page-${currentPage}`).classList.add('active');
}

function nextPage() {
    if (currentPage < totalPages) {
        currentPage++;
        updatePages();
    }
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        updatePages();
    }
}

// Background decorations
const stickersList = ['🐱', '✨', '💖', '🦖', '🍭', '🍓', '🧁', '🌸', '💌'];
function createSticker() {
    const container = document.querySelector('.floating-stickers');
    if (!container) return;
    const sticker = document.createElement('div');
    sticker.innerHTML = stickersList[Math.floor(Math.random() * stickersList.length)];
    sticker.style.position = 'absolute';
    sticker.style.left = Math.random() * 100 + 'vw';
    sticker.style.top = '100vh';
    sticker.style.fontSize = (Math.random() * 20 + 20) + 'px';
    sticker.style.opacity = '0.3';
    sticker.style.zIndex = '-1';
    container.appendChild(sticker);
    const duration = 5000 + Math.random() * 5000;
    sticker.animate([{ top: '100vh', transform: 'rotate(0deg)' }, { top: '-10vh', transform: `rotate(${Math.random() * 720}deg)` }], { duration: duration, easing: 'linear' });
    setTimeout(() => sticker.remove(), duration);
}
setInterval(createSticker, 800);

// Love Meter
const slider = document.getElementById('love-slider');
const feedback = document.getElementById('meter-feedback');
// The patterns array is now defined inside the oninput function as per the instruction.
// const patterns = [
//     { threshold: 0, text: "Yakin? Tega banget... 😭" },
//     { threshold: 20, text: "Segitu doang? Kasian dehh 🤡" },
//     { threshold: 50, text: "Lumayan lah buat jajan seblak 🙄" },
//     { threshold: 80, text: "Uhuyy, mulai bucin nihh! 🥰" },
//     { threshold: 95, text: "WADUH! Meledakkk! 💥💖" }
// ];

if (slider) {
    slider.oninput = function () {
        const val = parseInt(this.value);
        const patterns = [{ threshold: 0, text: "Yakin? Tega banget... 😭" }, { threshold: 20, text: "Segitu doang? Kasian dehh 🤡" }, { threshold: 50, text: "Lumayan lah buat jajan seblak 🙄" }, { threshold: 80, text: "Uhuyy, mulai bucin nihh! 🥰" }, { threshold: 95, text: "WADUH! Meledakkk! 💥💖" }];
        let currentText = patterns[0].text;
        patterns.forEach(p => { if (val >= p.threshold) currentText = p.text; });
        feedback.innerHTML = currentText;
        // The color change logic is removed as per the instruction.
        // if (val > 95) {
        //     feedback.style.color = '#ff0000';
        //     startConfetti();
        // } else {
        //     feedback.style.color = 'var(--primary)';
        // }
        if (val > 95) { startConfetti(); }
    };
}

// Rayuan Maut (This section is not modified by the instruction, keeping it as is)
const rayuans = [
    "Kamu tuh kayak matematika, susah dimengerti tapi menantang buat diperjuangkan. 😂",
    "Tau ngga bedanya kamu sama modem? Kalau modem nyambung ke internet, kalau kamu nyambung ke hatiku.",
    "Jangan sering-sering liat hp, mending liat aku aja, masa depanmu lebih cerah di sini. 😎",
    "Cintaku ke kamu tuh kayak lingkaran, ngga ada ujungnya (dan ngga ada otaknya juga sih kadang).",
    "Kamu kalau lagi marah kelihatannya kayak cabe rawit, kecil-kecil tapi pedesnya bikin nagih!"
];

const genBtn = document.getElementById('generate-letter');
if (genBtn) {
    genBtn.onclick = () => {
        const dynamicLetter = document.getElementById('dynamic-letter');
        const randomIdx = Math.floor(Math.random() * rayuans.length);
        dynamicLetter.innerHTML = rayuans[randomIdx];
    };
}

// Dodge again for final page
function dodge() {
    const noBtn = document.getElementById('no-btn');
    const bubble = document.getElementById('chatty-bubble');
    // The messages array is removed and replaced with a single message as per the instruction.
    // const messages = ["Dih!", "Gak bisa!", "Eits!", "Mau ke mana?", "Nope!"];

    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    noBtn.style.position = 'fixed';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
    bubble.style.display = 'block';
    bubble.style.left = (x + 20) + 'px';
    bubble.style.top = (y - 40) + 'px';
    bubble.innerHTML = "Ngga bisa! 😜";
    // bubble.innerHTML = messages[Math.floor(Math.random() * messages.length)];
}

function sayYes() {
    const modal = document.getElementById('modal');
    modal.style.display = 'block';
    // The modal title and text setting is removed as per the instruction.
    // document.getElementById('modal-title').innerHTML = 'AKHIRNYA! 🥳';
    // document.getElementById('modal-text').innerHTML = 'Seneng banget! Love you pulll! 💖✨';
    startConfetti();
}

// Close Modal
// document.querySelector('.close-btn').onclick = () => {
//     document.getElementById('modal').style.display = 'none';
// };
if (document.querySelector('.close-btn')) {
    document.querySelector('.close-btn').onclick = () => {
        document.getElementById('modal').style.display = 'none';
    };
}

function startConfetti() {
    for (let i = 0; i < 20; i++) {
        const confetti = document.createElement('div');
        confetti.innerHTML = '💖';
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        // The font size setting is removed as per the instruction.
        // confetti.style.fontSize = (Math.random() * 20 + 20) + 'px';
        confetti.style.zIndex = '2000';
        document.body.appendChild(confetti);
        const duration = Math.random() * 3 + 2;
        confetti.animate([{ transform: 'translateY(0) rotate(0deg)', opacity: 1 }, { transform: `translateY(100vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }], { duration: duration * 1000, easing: 'ease-out' });
        setTimeout(() => confetti.remove(), duration * 1000);
    }
}
