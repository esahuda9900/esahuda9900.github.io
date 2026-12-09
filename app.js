// ==================== GROUNDED DATA ====================
const QUOTES = [
'"Di umur 20-an, naik level itu penting. Tapi percuma lari cepat kalau kepala lo sendiri udah keburu rusak di tengah jalan."',
'"Istirahat itu bukan hadiah setelah lo tumbang. Istirahat adalah bagian dari sistem biar lo tetap kuat besok."',
'"Self-reward yang dibeli pakai rasa stres jarang bikin lega. Biasanya cuma bikin dompet makin tipis di tanggal tua."',
'"Kerja keras tanpa sistem cuma bikin lo makin sibuk, bukan makin maju. Biarkan AI beresin tugas yang berulang."',
'"Nggak semua orang merhatiin kesalahan kecil lo. Sebagian besar orang terlalu sibuk mikirin masalah mereka sendiri."'
];
const HERO_TOPICS = ['Psikologi Harian', 'Realita Usia 20-an', 'Sistem & Otomasi AI', 'Finansial & FOMO'];
const VIDEOS = [
{
id: 'Q3LxuP4BfBw',
title: 'Tanda Kamu Mengalami Burnout | Jangan Abaikan Kelelahan Mental',
category: 'psikologi',
catLabel: 'Psikologi',
duration: '02:14',
desc: 'Kadang kita bukan malas, kita cuma terlalu lama memaksa diri sampai energi mental habis. Pelan-pelan, lo juga berhak pulih.'
},
{
id: 'XTJRjnaInc8',
title: 'Jangan Mimpi Tinggi-Tinggi, Nanti Jatuhnya Sakit! | Crab Mentality',
category: 'psikologi',
catLabel: 'Psikologi',
duration: '01:15',
desc: 'Episode 12 membahas crab mentality dan Social Comparison Theory. Cara bedain kritik membangun dari komentar yang cuma ngecilin mimpi lo.'
},
{
id: '3v1p4LCTfyY',
title: 'Uang Gak Dibawa Mati? | Money Avoidance',
category: 'uang',
catLabel: 'Uang & FOMO',
duration: '01:18',
desc: 'Episode 13 membahas Money Avoidance. Uang bukan tujuan hidup satu-satunya, tapi ngelolanya dengan sehat bikin hidup jauh lebih tenang.'
},
{
id: 'IRjcgYMOnxg',
title: 'Nikah Aja Dulu, Nanti Juga Ada Rezekinya? | Psikologi & Finansial',
category: 'uang',
catLabel: 'Uang & FOMO',
duration: '01:22',
desc: 'Episode 15 membedah optimism bias dan hubungan konflik keuangan dengan kualitas rumah tangga. Optimis boleh, siapin sistemnya juga wajib.'
},
{
id: 'VVYnb6aq3X8',
title: 'Spotlight Effect: Kenapa Kita Merasa Selalu Diperhatikan?',
category: 'psikologi',
catLabel: 'Psikologi',
duration: '02:22',
desc: 'Kenapa momen canggung terasa gede banget di kepala kita? Padahal setiap orang juga sibuk sama pikirannya sendiri.'
},
{
id: 'UbjZV_ZdvfQ',
title: 'Herd Mentality: Kenapa Kita Suka Ikut-ikutan Orang Lain?',
category: 'uang',
catLabel: 'Uang & FOMO',
duration: '02:35',
desc: 'Eksperimen psikologi Solomon Asch, FOMO tren media sosial, dan kenapa pilihan mayoritas belum tentu cocok buat hidup lo.'
},
{
id: 'FVVdg3Bw_uI',
title: 'The Paradox of Choice: Kenapa Kebanyakan Pilihan Bikin Tidak Puas?',
category: 'psikologi',
catLabel: 'Psikologi',
duration: '01:06',
desc: 'Terlalu banyak opsi malah bikin analisis lumpuh. Coba batasi jadi 3 kandidat, pilih, lalu berhenti bandingin.'
},
{
id: '7PgoY4W0gZE',
title: 'Mitos Curhat Biar Plong: Kenapa Amarah Malah Bisa Makin Panas?',
category: 'psikologi',
catLabel: 'Psikologi',
duration: '01:09',
desc: 'Berdasarkan riset 2024 terhadap 10.189 peserta, melampiaskan amarah justru bisa ningkatin emosi. Tenangin napas dulu baru cerita.'
},
{
id: 'RgUWiidgZ6o',
title: '3 Pelajaran Psikologi dari Itachi Uchiha',
category: 'psikologi',
catLabel: 'Psikologi',
duration: '02:52',
desc: 'Pengorbanan, moral disengagement, dan moral elevation. Gimana manusia membenarkan pilihan paling sulit dalam hidupnya.'
}
];
const ESSAYS = [
{
slug: 'burnout',
badge: 'ESSAY 01 // PSIKOLOGI',
category: 'psikologi',
readTime: '4 menit baca + Tes 30 Detik',
title: 'Tidur 8 Jam Tapi Tetap Capek? Ini Alasan Burnout Susah Hilang',
summary: 'Kenapa libur akhir pekan nggak pernah cukup buat nyembuhin lelah mental saat otak lo nggak pernah benar-benar pulang kerja.',
cover: 'assets/cover-burnout.svg',
relatedVideoId: 'Q3LxuP4BfBw',
toolLabel: 'Ada Tes Burnout Interaktif',
note: 'Tidur nyembuhin badan. Tapi kalau beban pikiran masih kebuka di latar belakang, bangun tidur pun rasanya kayak belum istirahat.',
sections: [
{
heading: 'Badan di Kasur, Kepala Masih di Kantor',
body: 'Pernah nggak lo tidur 8 jam penuh di hari Minggu, tapi pas Senin pagi bangun rasanya badan tetap berat dan nggak punya tenaga? Masalahnya bukan di kasur atau jam tidur lo. Banyak pekerja usia 20-an ngalamin kelelahan kognitif karena otak tetap muter mikirin deadline, chat grup kerja, dan target yang belum selesai.'
},
{
heading: 'Efek Tugas yang Belum Selesai (Zeigarnik Effect)',
body: 'Dalam psikologi, ada pola bernama Zeigarnik Effect: tugas yang menggantung bikin pikiran terus nyalain alarm kecil di belakang kepala. Selama lo cuma nyimpen semua kerjaan di memori otak tanpa ditulis rapi jadi daftar beres, otak lo bakal terus kerja lembur bahkan pas lo lagi rebahan.'
},
{
heading: '3 Langkah Simpel Biar Istirahat Lo Benar-Benar Pulih',
body: 'Pertama, tutup hari kerja dengan "Shutdown Ritual": tulis 3 hal yang bakal lo kerjain besok di catatan sebelum tutup laptop. Kedua, pisahin notifikasi kerja dari jam santai. Ketiga, kasih jeda tanpa layar minimal 20 menit sebelum tidur biar sistem saraf lo turun dari mode siaga.'
}
]
},
{
slug: 'fomo',
badge: 'ESSAY 02 // UANG & FOMO',
category: 'uang',
readTime: '4 menit baca + Kalkulator Bocor Halus',
title: 'Jebakan Self-Reward & FOMO: Kenapa Gaji 20-an Habis Tanpa Sadar',
summary: 'Cara kerja Licensing Effect dan kemudahan QRIS yang diam-diam bikin kita gampang checkout tiap kali stres kerja.',
cover: 'assets/cover-fomo.svg',
relatedVideoId: '3v1p4LCTfyY',
toolLabel: 'Ada Kalkulator Self-Reward',
note: 'Self-reward itu sehat kalau direncanain di awal bulan. Kalau munculnya tiap kali lo bete sama kerjaan, itu namanya pelarian emosi.',
sections: [
{
heading: 'Kenapa Gaji Serasa Cuma Lewat di Rekening?',
body: 'Baru tanggal 10, saldo udah kepotong setengah padahal perasaan nggak beli barang mahal. Coba cek mutasi rekening lo: kopi kekinian 35 ribu, jajan sore 25 ribu, checkout barang lucu pas lembur 85 ribu. Angkanya kelihatan receh, tapi frekuensinya bikin bocor halus tiap minggu.'
},
{
heading: 'Licensing Effect: "Gua Udah Capek, Jadi Boleh Dong"',
body: 'Saat lo ngerasa udah kerja keras seharian, otak otomatis ngasih izin buat nyari dopamin cepat. Ini disebut Licensing Effect. Ditambah lagi pembayaran pakai QRIS atau paylater nggak kerasa "sakit" seperti ngeluarin uang tunai dari dompet, jadi rem belanja lo makin longgar.'
},
{
heading: 'Pasang Rem Tanpa Bikin Hidup Lo Sengsara',
body: 'Gua nggak nyuruh lo stop jajan sama sekali. Cukup pisahin "Pos Senang-Senang" di rekening terpisah begitu gajian masuk, misalnya 10% dari gaji. Selama masih di dalam pos itu, nikmatin tanpa rasa bersalah. Kalau udah habis, tahan sampai bulan depan.'
}
]
},
{
slug: 'sistem-ai',
badge: 'ESSAY 03 // SISTEM & AI',
category: 'sistem',
readTime: '5 menit baca + Simulasi Hemat Waktu',
title: 'Kerja Keras Aja Nggak Cukup: Cara Bertahan Waras Pakai Sistem & AI',
summary: 'Gimana caranya kerjaan kantor beres tanpa lembur tiap hari, mulai dari otomasi tugas berulang sampai pakai workflow AI.',
cover: 'assets/cover-sistem-ai.svg',
relatedVideoId: 'FVVdg3Bw_uI',
toolLabel: 'Ada Simulasi Hemat Waktu',
note: 'AI nggak bakal langsung gantiin orang yang ngerti masalah di lapangan. Tapi orang yang bisa bangun sistem pakai AI bakal jauh lebih cepat dari yang masih manual.',
sections: [
{
heading: 'Sibuk Nggak Sama dengan Produktif',
body: 'Di dunia kerja nyata, banyak banget waktu kita habis buat kerjaan administratif yang berulang: rekap data Excel yang formatnya sama tiap minggu, bikin draft email laporan, atau ngecek kelengkapan dokumen satu per satu. Kalau semua dikerjain manual terus, energi lo habis sebelum sempat mikir strategis.'
},
{
heading: 'Ubah Kerjaan Berulang Jadi Template & Otomasi',
body: 'Aturan simpel yang gua pakai di kerjaan sehari-hari: kalau sebuah tugas harus lo lakuin lebih dari 3 kali dalam sebulan, bikin sistemnya. Mulai dari template rumus Excel/Sheets, checklist audit otomatis, sampai pakai AI buat merapikan draft laporan dan riset awal.'
},
{
heading: 'Waktu yang Balik = Ruang Buat Naik Level',
body: 'Saat kerjaan rutin yang biasanya makan 2 jam bisa beres dalam 25 menit, lo punya sisa energi buat belajar skill baru, bikin karya, atau sekadar pulang tepat waktu tanpa kepala pusing. Itu tujuan asli dari teknologi: bukan bikin lo makin sibuk, tapi bikin hidup lo makin waras.'
}
]
}
];
// ==================== STATE ====================
let currentQuoteIdx = 0;
let quoteElapsed = 0;
const QUOTE_DURATION_MS = 6000;
let currentTopicIdx = 0;
let currentVideoCat = 'all';
let currentEssayCat = 'all';
let currentMode = 'all';
// ==================== HELPERS ====================
function showToast(msg) {
const toast = document.getElementById('toast');
document.getElementById('toastText').textContent = msg;
toast.classList.remove('translate-y-20', 'opacity-0');
clearTimeout(window._toastTimer);
window._toastTimer = setTimeout(() => {
toast.classList.add('translate-y-20', 'opacity-0');
}, 2600);
}
function formatRupiah(num) {
return 'Rp ' + Math.round(num).toLocaleString('id-ID');
}
// ==================== LIVE CLOCK (EVERY SECOND) ====================
function updateClock() {
const now = new Date();
try {
const wib = new Intl.DateTimeFormat('id-ID', {
timeZone: 'Asia/Jakarta',
hour: '2-digit',
minute: '2-digit',
second: '2-digit',
hour12: false
}).format(now).replace(/\./g, ':');
document.getElementById('liveClock').textContent = `Jakarta ${wib} WIB`;
} catch (e) {
document.getElementById('liveClock').textContent = 'Jakarta WIB';
}
}
// ==================== ROTATING QUOTES & TOPICS ====================
function renderQuote() {
const el = document.getElementById('quoteText');
const counter = document.getElementById('quoteCounter');
el.classList.remove('animate-fade-up');
void el.offsetWidth;
el.textContent = QUOTES[currentQuoteIdx];
el.classList.add('animate-fade-up');
counter.textContent = `${String(currentQuoteIdx + 1).padStart(2, '0')} / ${String(QUOTES.length).padStart(2, '0')}`;
quoteElapsed = 0;
}
function nextQuote() {
currentQuoteIdx = (currentQuoteIdx + 1) % QUOTES.length;
renderQuote();
}
function prevQuote() {
currentQuoteIdx = (currentQuoteIdx - 1 + QUOTES.length) % QUOTES.length;
renderQuote();
}
function rotateHeroTopic() {
currentTopicIdx = (currentTopicIdx + 1) % HERO_TOPICS.length;
const badge = document.getElementById('heroTopicBadge');
badge.classList.remove('animate-fade-up');
void badge.offsetWidth;
badge.textContent = HERO_TOPICS[currentTopicIdx];
badge.classList.add('animate-fade-up');
}
// ==================== RENDER VIDEOS ====================
function renderVideos() {
const grid = document.getElementById('videoGrid');
const filtered = currentVideoCat === 'all' ? VIDEOS : VIDEOS.filter(v => v.category === currentVideoCat);
grid.innerHTML = filtered.map((v, i) => `
<article class="editorial-card rounded-3xl overflow-hidden flex flex-col group cursor-pointer" data-video-id="${v.id}">
<div class="relative aspect-video bg-slate-900 overflow-hidden">
<img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="${v.title}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95 group-hover:opacity-100" />
<div class="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/20"></div>
<div class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-slate-900 font-mono text-[10px] font-bold uppercase tracking-wider">
${v.catLabel}
</div>
<div class="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-slate-950/85 text-white font-mono text-[11px] font-semibold">
${v.duration}
</div>
<div class="absolute inset-0 flex items-center justify-center">
<span class="w-14 h-14 rounded-full bg-emerald-600/95 text-white flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-emerald-500 transition-all">
<i data-lucide="play" class="w-6 h-6 fill-current ml-0.5"></i>
</span>
</div>
</div>
<div class="p-5 flex-1 flex flex-col justify-between">
<div>
<h3 class="font-bold text-slate-900 text-base leading-snug mb-2 group-hover:text-emerald-700 transition-colors line-clamp-2">${v.title}</h3>
<p class="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">${v.desc}</p>
</div>
<div class="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-700">
<span class="flex items-center gap-1.5">
<i data-lucide="youtube" class="w-4 h-4 text-red-600"></i>
Putar di Studio
</span>
<button type="button" data-bookmark-id="vid:${v.id}" data-bookmark-title="${v.title}" class="bookmark-btn p-1.5 rounded-lg hover:bg-emerald-50 text-slate-400 hover:text-emerald-700 transition-colors" title="Simpan ke Arsip">
<i data-lucide="bookmark" class="w-4 h-4"></i>
</button>
</div>
</div>
</article>
`).join('');
grid.querySelectorAll('[data-video-id]').forEach(card => {
card.addEventListener('click', (e) => {
if (e.target.closest('.bookmark-btn')) return;
openVideoModal(card.dataset.videoId);
});
});
wireBookmarkButtons(grid);
if (window.lucide) lucide.createIcons();
}
// ==================== VIDEO MODAL ====================
function openVideoModal(videoId) {
const vid = VIDEOS.find(v => v.id === videoId);
if (!vid) return;
document.getElementById('modalVideoTitle').textContent = vid.title;
document.getElementById('modalVideoDesc').textContent = vid.desc;
document.getElementById('modalVideoExternal').href = `https://www.youtube.com/watch?v=${vid.id}`;
document.getElementById('modalVideoIframe').src = `https://www.youtube-nocookie.com/embed/${vid.id}?autoplay=1&rel=0&modestbranding=1`;
const modal = document.getElementById('videoModal');
modal.classList.remove('hidden');
modal.classList.add('flex');
document.body.style.overflow = 'hidden';
}
function closeVideoModal() {
const modal = document.getElementById('videoModal');
modal.classList.add('hidden');
modal.classList.remove('flex');
document.getElementById('modalVideoIframe').src = '';
document.body.style.overflow = '';
}
// ==================== RENDER ESSAY CARDS ====================
function renderEssays() {
const grid = document.getElementById('essayGrid');
const filtered = currentEssayCat === 'all' ? ESSAYS : ESSAYS.filter(e => e.category === currentEssayCat);
grid.innerHTML = filtered.map(e => `
<article class="editorial-card rounded-3xl overflow-hidden flex flex-col group cursor-pointer" data-essay-slug="${e.slug}">
<div class="relative aspect-[16/10] overflow-hidden bg-slate-100">
<img src="${e.cover}" alt="${e.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
<div class="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>
<span class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 text-emerald-800 font-mono text-[10px] font-bold tracking-wider shadow-sm">
${e.badge}
</span>
<span class="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100/95 text-amber-950 text-[11px] font-bold shadow-sm">
<i data-lucide="sparkles" class="w-3.5 h-3.5 text-amber-700"></i>
${e.toolLabel}
</span>
</div>
<div class="p-6 flex-1 flex flex-col justify-between">
<div>
<div class="font-mono text-[11px] text-slate-400 mb-2">${e.readTime}</div>
<h3 class="text-xl font-black text-slate-900 leading-snug mb-2.5 group-hover:text-emerald-700 transition-colors">${e.title}</h3>
<p class="text-sm text-slate-600 leading-relaxed">${e.summary}</p>
</div>
<div class="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between text-sm font-bold text-emerald-700">
<span>Baca & Coba Tool</span>
<span class="w-8 h-8 rounded-full bg-emerald-50 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-colors">
<i data-lucide="arrow-right" class="w-4 h-4"></i>
</span>
</div>
</div>
</article>
`).join('');
grid.querySelectorAll('[data-essay-slug]').forEach(card => {
card.addEventListener('click', (e) => {
if (e.target.closest('.bookmark-btn')) return;
openEssayReader(card.dataset.essaySlug);
});
});
wireBookmarkButtons(grid);
if (window.lucide) lucide.createIcons();
}
// ==================== INTERACTIVE ESSAY READER ====================
function buildInteractiveToolHTML(slug) {
if (slug === 'burnout') {
return `
<div class="my-10 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white border border-emerald-500/30">
<div class="flex items-center justify-between gap-3 mb-2">
<span class="font-mono text-xs text-emerald-400 font-bold uppercase tracking-widest">[ INTERACTIVE TOOL // 30 DETIK ]</span>
<span id="burnoutBadge" class="px-3 py-1 rounded-full text-xs font-bold bg-amber-400/20 text-amber-300">Waspada Kelelahan</span>
</div>
<h3 class="text-2xl font-black mb-1">Cek Level Burnout Lo Sekarang</h3>
<p class="text-sm text-slate-300 mb-6">Geser slider 1 (nggak pernah) sampai 5 (hampir tiap hari) buat lihat kondisi baterai mental lo.</p>
<div class="space-y-4">
<div>
<div class="flex justify-between text-sm mb-1"><span>1. Bangun tidur tetap merasa capek</span><span id="bVal1" class="font-mono text-emerald-400 font-bold">3</span></div>
<input id="bRange1" type="range" min="1" max="5" value="3" class="w-full" />
</div>
<div>
<div class="flex justify-between text-sm mb-1"><span>2. Masih kepikiran kerjaan pas lagi libur</span><span id="bVal2" class="font-mono text-emerald-400 font-bold">4</span></div>
<input id="bRange2" type="range" min="1" max="5" value="4" class="w-full" />
</div>
<div>
<div class="flex justify-between text-sm mb-1"><span>3. Susah fokus dan gampang kebawa emosi</span><span id="bVal3" class="font-mono text-emerald-400 font-bold">3</span></div>
<input id="bRange3" type="range" min="1" max="5" value="3" class="w-full" />
</div>
<div>
<div class="flex justify-between text-sm mb-1"><span>4. Ngerasa bersalah kalau lagi nggak produktif</span><span id="bVal4" class="font-mono text-emerald-400 font-bold">4</span></div>
<input id="bRange4" type="range" min="1" max="5" value="4" class="w-full" />
</div>
</div>
<div class="mt-6 p-4 rounded-2xl bg-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
<div>
<div class="text-xs font-mono text-slate-400">SKOR BEBAN MENTAL</div>
<div id="burnoutScore" class="text-3xl font-black text-emerald-400">70 / 100</div>
</div>
<p id="burnoutAdvice" class="text-sm text-slate-200 max-w-md">Baterai mental lo udah di zona kuning. Malam ini coba tulis daftar kerjaan besok di kertas lalu matiin notifikasi kerja jam 20.00.</p>
</div>
</div>
`;
}
if (slug === 'fomo') {
return `
<div class="my-10 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white border border-emerald-500/30">
<span class="font-mono text-xs text-emerald-400 font-bold uppercase tracking-widest">[ KALKULATOR BOCOR HALUS ]</span>
<h3 class="text-2xl font-black mt-1 mb-1">Hitung Total Self-Reward Lo Setahun</h3>
<p class="text-sm text-slate-300 mb-6">Coba geser pengeluaran kecil yang sering terasa receh tiap minggu.</p>
<div class="space-y-4">
<div>
<div class="flex justify-between text-sm mb-1"><span>Kopi / jajan manis per minggu</span><span id="fVal1" class="font-mono text-emerald-400 font-bold">Rp 120.000</span></div>
<input id="fRange1" type="range" min="0" max="500000" step="10000" value="120000" class="w-full" />
</div>
<div>
<div class="flex justify-between text-sm mb-1"><span>Checkout impulsif / ongkir per minggu</span><span id="fVal2" class="font-mono text-emerald-400 font-bold">Rp 150.000</span></div>
<input id="fRange2" type="range" min="0" max="750000" step="15000" value="150000" class="w-full" />
</div>
<div>
<div class="flex justify-between text-sm mb-1"><span>Nongkrong / FOMO tren per minggu</span><span id="fVal3" class="font-mono text-emerald-400 font-bold">Rp 100.000</span></div>
<input id="fRange3" type="range" min="0" max="600000" step="20000" value="100000" class="w-full" />
</div>
</div>
<div class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
<div class="p-4 rounded-2xl bg-white/10">
<div class="text-xs font-mono text-slate-400">TOTAL PER BULAN</div>
<div id="fomoMonthly" class="text-2xl font-black text-amber-300">Rp 1.480.000</div>
</div>
<div class="p-4 rounded-2xl bg-emerald-600/25 border border-emerald-500/40">
<div class="text-xs font-mono text-emerald-200">TOTAL PER TAHUN (52 MINGGU)</div>
<div id="fomoYearly" class="text-2xl font-black text-emerald-300">Rp 19.240.000</div>
</div>
</div>
</div>
`;
}
return `
<div class="my-10 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white border border-emerald-500/30">
<span class="font-mono text-xs text-emerald-400 font-bold uppercase tracking-widest">[ SIMULASI SISTEM & AI ]</span>
<h3 class="text-2xl font-black mt-1 mb-1">Berapa Jam yang Bisa Lo Balikin per Tahun?</h3>
<p class="text-sm text-slate-300 mb-6">Masukin berapa jam per minggu yang habis buat tugas berulang (rekap data, draft email, laporan rutin).</p>
<div class="space-y-4">
<div>
<div class="flex justify-between text-sm mb-1"><span>Jam kerja administratif berulang per minggu</span><span id="sVal1" class="font-mono text-emerald-400 font-bold">6 jam</span></div>
<input id="sRange1" type="range" min="1" max="20" value="6" class="w-full" />
</div>
<div>
<div class="flex justify-between text-sm mb-1"><span>Target efisiensi pakai template & AI</span><span id="sVal2" class="font-mono text-emerald-400 font-bold">60%</span></div>
<input id="sRange2" type="range" min="20" max="85" step="5" value="60" class="w-full" />
</div>
</div>
<div class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
<div class="p-4 rounded-2xl bg-white/10">
<div class="text-xs font-mono text-slate-400">WAKTU BALIK PER TAHUN</div>
<div id="sysHours" class="text-2xl font-black text-emerald-400">187 jam / tahun</div>
</div>
<div class="p-4 rounded-2xl bg-emerald-600/25 border border-emerald-500/40">
<div class="text-xs font-mono text-emerald-200">SETARA HARI KERJA PENUH (8 JAM)</div>
<div id="sysDays" class="text-2xl font-black text-amber-300">23 hari kerja</div>
</div>
</div>
</div>
`;
}
function wireInteractiveTool(slug) {
if (slug === 'burnout') {
const update = () => {
let sum = 0;
for (let i = 1; i <= 4; i++) {
const v = Number(document.getElementById('bRange' + i).value);
document.getElementById('bVal' + i).textContent = v;
sum += v;
}
const score = Math.round((sum / 20) * 100);
document.getElementById('burnoutScore').textContent = `${score} / 100`;
const badge = document.getElementById('burnoutBadge');
const advice = document.getElementById('burnoutAdvice');
if (score <= 45) {
badge.textContent = 'Zona Aman';
badge.className = 'px-3 py-1 rounded-full text-xs font-bold bg-emerald-400/20 text-emerald-300';
advice.textContent = 'Ritme lo masih terjaga dengan baik. Pertahanin batas antara jam kerja dan jam istirahat.';
} else if (score <= 75) {
badge.textContent = 'Waspada Kelelahan';
badge.className = 'px-3 py-1 rounded-full text-xs font-bold bg-amber-400/20 text-amber-300';
advice.textContent = 'Baterai mental lo udah di zona kuning. Malam ini coba tulis daftar kerjaan besok di kertas lalu matiin notifikasi kerja jam 20.00.';
} else {
badge.textContent = 'Sinyal Burnout Tinggi';
badge.className = 'px-3 py-1 rounded-full text-xs font-bold bg-red-500/25 text-red-300';
advice.textContent = 'Kepala lo butuh jeda beneran, bukan cuma scroll HP. Ambil minimal setengah hari tanpa layar dan delegasikan atau tunda tugas non-darurat.';
}
};
for (let i = 1; i <= 4; i++) document.getElementById('bRange' + i).addEventListener('input', update);
update();
} else if (slug === 'fomo') {
const update = () => {
const v1 = Number(document.getElementById('fRange1').value);
const v2 = Number(document.getElementById('fRange2').value);
const v3 = Number(document.getElementById('fRange3').value);
document.getElementById('fVal1').textContent = formatRupiah(v1);
document.getElementById('fVal2').textContent = formatRupiah(v2);
document.getElementById('fVal3').textContent = formatRupiah(v3);
const weekly = v1 + v2 + v3;
document.getElementById('fomoMonthly').textContent = formatRupiah(weekly * 4);
document.getElementById('fomoYearly').textContent = formatRupiah(weekly * 52);
};
for (let i = 1; i <= 3; i++) document.getElementById('fRange' + i).addEventListener('input', update);
update();
} else {
const update = () => {
const hrs = Number(document.getElementById('sRange1').value);
const eff = Number(document.getElementById('sRange2').value);
document.getElementById('sVal1').textContent = `${hrs} jam`;
document.getElementById('sVal2').textContent = `${eff}%`;
const savedYear = Math.round(hrs * (eff / 100) * 52);
const savedDays = Math.round(savedYear / 8);
document.getElementById('sysHours').textContent = `${savedYear} jam / tahun`;
document.getElementById('sysDays').textContent = `${savedDays} hari kerja`;
};
document.getElementById('sRange1').addEventListener('input', update);
document.getElementById('sRange2').addEventListener('input', update);
update();
}
}
function openEssayReader(slug) {
const essay = ESSAYS.find(e => e.slug === slug);
if (!essay) return;
const relatedVideo = VIDEOS.find(v => v.id === essay.relatedVideoId);
document.getElementById('readerBadge').textContent = essay.badge;
const container = document.getElementById('essayContentContainer');
container.innerHTML = `
<div class="relative h-64 sm:h-96 w-full overflow-hidden">
<img src="${essay.cover}" alt="${essay.title}" class="w-full h-full object-cover" />
<div class="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent flex flex-col justify-end p-6 sm:p-10">
<span class="font-mono text-xs text-emerald-300 font-semibold mb-2">${essay.readTime}</span>
<h1 class="text-2xl sm:text-4xl font-black text-white leading-tight max-w-3xl">${essay.title}</h1>
</div>
</div>
<div class="p-6 sm:p-10 lg:p-14 bg-white">
<!-- Vintage Sticky Note Summary -->
<div class="vintage-note rounded-2xl p-6 mb-9 max-w-2xl">
<div class="pushpin absolute -top-2 left-6"></div>
<div class="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-900/70 mb-1.5">[ INTI CEPAT BY ESAHUDA ]</div>
<p class="text-base font-bold text-slate-900 leading-relaxed">"${essay.note}"</p>
</div>
<div class="space-y-8 text-slate-700 text-base sm:text-lg leading-relaxed max-w-3xl">
${essay.sections.map(s => `
<div>
<h2 class="text-xl sm:text-2xl font-black text-slate-900 mb-3">${s.heading}</h2>
<p>${s.body}</p>
</div>
`).join('')}
</div>
<!-- Embedded Interactive Tool -->
${buildInteractiveToolHTML(essay.slug)}
<!-- Related Video Quick Play -->
${relatedVideo ? `
<div class="mt-8 p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
<div class="flex items-center gap-4">
<img src="https://i.ytimg.com/vi/${relatedVideo.id}/hqdefault.jpg" alt="${relatedVideo.title}" class="w-24 h-16 rounded-xl object-cover shrink-0 shadow-sm" />
<div>
<div class="font-mono text-[10px] font-bold uppercase text-emerald-700">TONTON VERSI VIDEO</div>
<div class="font-bold text-slate-900 text-sm sm:text-base">${relatedVideo.title}</div>
</div>
</div>
<button type="button" id="readerPlayRelatedBtn" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shrink-0 transition-colors">
<i data-lucide="play" class="w-4 h-4 fill-current"></i>
<span>Putar Video</span>
</button>
</div>
` : ''}
<div class="mt-10 pt-6 border-t border-slate-100 flex items-center justify-between">
<span class="font-mono text-sm font-bold text-slate-800">Gua Esahuda, thanks.</span>
<button type="button" id="readerBottomBackBtn" class="text-sm font-bold text-emerald-700 hover:underline">Lihat Essay Lainnya</button>
</div>
</div>
`;
document.getElementById('homeView').classList.add('hidden');
document.getElementById('essayReaderView').classList.remove('hidden');
document.getElementById('readingProgressWrap').classList.remove('hidden');
window.scrollTo({ top: 0, behavior: 'smooth' });
wireInteractiveTool(essay.slug);
const playBtn = document.getElementById('readerPlayRelatedBtn');
if (playBtn && relatedVideo) {
playBtn.addEventListener('click', () => openVideoModal(relatedVideo.id));
}
document.getElementById('readerBottomBackBtn').addEventListener('click', () => {
closeEssayReader();
setTimeout(() => document.getElementById('essays').scrollIntoView({ behavior: 'smooth' }), 60);
});
if (window.lucide) lucide.createIcons();
}
function closeEssayReader() {
document.getElementById('essayReaderView').classList.add('hidden');
document.getElementById('readingProgressWrap').classList.add('hidden');
document.getElementById('homeView').classList.remove('hidden');
window.scrollTo({ top: 0, behavior: 'smooth' });
}
// ==================== MODE SWITCHER ====================
function setMode(mode) {
currentMode = mode;
document.querySelectorAll('.mode-btn').forEach(btn => {
const active = btn.dataset.mode === mode;
btn.className = active
? 'mode-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-900 text-white transition-all shadow-sm'
: 'mode-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 transition-all';
});
const hl = document.getElementById('modeHighlight');
const proCard = document.querySelector('[data-section-role="pro"]');
const creatorCard = document.querySelector('[data-section-role="creator"]');
if (mode === 'creator') {
hl.innerHTML = '<span class="font-mono text-xs text-emerald-700 font-bold uppercase">[ MODE KREATOR ]</span> Fokus konten psikologi harian, video essay @esahudarn, dan arsip tulisan 20-an.';
proCard.classList.add('opacity-55');
creatorCard.classList.remove('opacity-55');
} else if (mode === 'pro') {
hl.innerHTML = '<span class="font-mono text-xs text-blue-700 font-bold uppercase">[ MODE PROFESIONAL ]</span> Fokus karier Technical Warranty Admin, background Teknik Mesin PNJ, dan otomasi kerja.';
proCard.classList.remove('opacity-55');
creatorCard.classList.add('opacity-55');
} else {
hl.innerHTML = '<span class="font-mono text-xs text-emerald-700 font-bold uppercase">[ 60 / 40 SPLIT ]</span> 60% psikologi & keuangan 20-an, 40% sistem kerja & AI.';
proCard.classList.remove('opacity-55');
creatorCard.classList.remove('opacity-55');
}
}
// ==================== INIT & EVENT LISTENERS ====================
document.addEventListener('DOMContentLoaded', () => {
updateClock();
setInterval(updateClock, 1000);
setInterval(rotateHeroTopic, 3200);
// Smooth 100ms progress bar ticker for auto-rotating quote card
setInterval(() => {
quoteElapsed += 100;
const pct = Math.min(100, (quoteElapsed / QUOTE_DURATION_MS) * 100);
const bar = document.getElementById('quoteProgress');
if (bar) bar.style.width = pct + '%';
if (quoteElapsed >= QUOTE_DURATION_MS) {
nextQuote();
}
}, 100);
document.getElementById('nextQuoteBtn').addEventListener('click', nextQuote);
document.getElementById('prevQuoteBtn').addEventListener('click', prevQuote);
document.getElementById('brandHomeBtn').addEventListener('click', closeEssayReader);
document.getElementById('backToHomeBtn').addEventListener('click', closeEssayReader);
document.querySelectorAll('[data-nav="home"]').forEach(link => {
link.addEventListener('click', () => {
if (!document.getElementById('essayReaderView').classList.contains('hidden')) {
closeEssayReader();
}
});
});
document.querySelectorAll('.mode-btn').forEach(btn => {
btn.addEventListener('click', () => setMode(btn.dataset.mode));
});
document.querySelectorAll('.vcat-btn').forEach(btn => {
btn.addEventListener('click', () => {
currentVideoCat = btn.dataset.vcat;
document.querySelectorAll('.vcat-btn').forEach(b => {
b.className = b.dataset.vcat === currentVideoCat
? 'vcat-btn px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-emerald-600 text-white shadow-sm transition-all'
: 'vcat-btn px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-white border border-slate-200 text-slate-700 hover:border-emerald-400 transition-all';
});
renderVideos();
});
});
document.querySelectorAll('.ecat-btn').forEach(btn => {
btn.addEventListener('click', () => {
currentEssayCat = btn.dataset.ecat;
document.querySelectorAll('.ecat-btn').forEach(b => {
b.className = b.dataset.ecat === currentEssayCat
? 'ecat-btn px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-slate-900 text-white transition-all'
: 'ecat-btn px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-white border border-slate-200 text-slate-700 hover:border-emerald-400 transition-all';
});
renderEssays();
});
});
document.getElementById('closeVideoModal').addEventListener('click', closeVideoModal);
document.getElementById('videoModal').addEventListener('click', (e) => {
if (e.target.id === 'videoModal') closeVideoModal();
});
document.addEventListener('keydown', (e) => {
if (e.key === 'Escape') closeVideoModal();
});
document.getElementById('copyBioBtn').addEventListener('click', () => {
const text = 'Esahuda Rizqi Nugraha (@esahudarn) | Psikologi Harian, Realita 20-an & Sistem AI | Hub: https://esahuda9900.github.io/ | Email: esahuda1122@gmail.com';
if (navigator.clipboard && navigator.clipboard.writeText) {
navigator.clipboard.writeText(text).then(() => showToast('Info profil & link Esahuda berhasil disalin!')).catch(() => fallbackCopy(text));
} else {
fallbackCopy(text);
}
});
function fallbackCopy(val) {
const ta = document.createElement('textarea');
ta.value = val;
document.body.appendChild(ta);
ta.select();
try { document.execCommand('copy'); showToast('Info profil & link Esahuda berhasil disalin!'); } catch (e) {}
document.body.removeChild(ta);
}
// Scroll reveal observer
const observer = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if (entry.isIntersecting) entry.target.classList.add('visible');
});
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
// Reading progress bar on scroll
window.addEventListener('scroll', () => {
if (document.getElementById('essayReaderView').classList.contains('hidden')) return;
const scrollTop = window.scrollY;
const docHeight = document.documentElement.scrollHeight - window.innerHeight;
const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
document.getElementById('readingProgressBar').style.width = pct + '%';
});
// ==================== STUDIO CITY-POP LO-FI AUDIO + SMART AUTOPLAY ====================
const TRACKS = [
  { name: 'Golden Hour City-Pop', rate: 1.0 },
  { name: 'Slowed & Cozy (0.88x)', rate: 0.88 },
  { name: 'Upbeat Focus (1.06x)', rate: 1.06 }
];
const bgmAudio = document.getElementById('bgmAudio');
let isPlayingMusic = false;
let userPausedManually = false;
let trackIdx = 0;
let fadeInterval = null;
let unlockBound = false;

function initAudioSource() {
  if (!bgmAudio || bgmAudio.dataset.ready === '1') return;
  const b64 = (window.BGM_P1 || '') + (window.BGM_P2 || '');
  if (!b64) return;
  try {
    const binStr = atob(b64);
    const bytes = new Uint8Array(binStr.length);
    for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
    const blob = new Blob([bytes], { type: 'audio/mp4' });
    bgmAudio.src = URL.createObjectURL(blob);
  } catch (e) {
    bgmAudio.src = 'data:audio/mp4;base64,' + b64;
  }
  bgmAudio.load();
  bgmAudio.dataset.ready = '1';
}

function getTargetVol() {
  const el = document.getElementById('dockVolume');
  return el ? Math.max(0.05, (Number(el.value) / 100) * 0.65) : 0.35;
}

function fadeAudioIn() {
  if (!bgmAudio) return;
  clearInterval(fadeInterval);
  const target = getTargetVol();
  bgmAudio.volume = 0.04;
  fadeInterval = setInterval(() => {
    if (!isPlayingMusic) { clearInterval(fadeInterval); return; }
    if (bgmAudio.volume + 0.05 >= target) {
      bgmAudio.volume = target;
      clearInterval(fadeInterval);
    } else {
      bgmAudio.volume = Math.min(1, bgmAudio.volume + 0.05);
    }
  }, 45);
}

function removeUnlockListeners() {
  if (!unlockBound) return;
  unlockBound = false;
  ['pointerdown', 'keydown', 'touchstart'].forEach(ev =>
    window.removeEventListener(ev, unlockAudio)
  );
}

function updateMusicUI() {
  const playSvg = document.getElementById('dockIconPlay');
  const pauseSvg = document.getElementById('dockIconPause');
  const navLabel = document.getElementById('navMusicLabel');
  const dockEq = document.getElementById('dockEq');
  const autoHint = document.getElementById('dockAutoHint');
  const trackNameEl = document.getElementById('dockTrackName');
  if (trackNameEl) trackNameEl.textContent = TRACKS[trackIdx].name;
  if (isPlayingMusic) {
    if (playSvg) playSvg.classList.add('hidden');
    if (pauseSvg) pauseSvg.classList.remove('hidden');
    if (navLabel) navLabel.textContent = 'Musik On';
    if (dockEq) { dockEq.classList.remove('opacity-35'); dockEq.classList.add('opacity-100'); }
    if (autoHint) autoHint.classList.add('hidden');
  } else {
    if (playSvg) playSvg.classList.remove('hidden');
    if (pauseSvg) pauseSvg.classList.add('hidden');
    if (navLabel) navLabel.textContent = 'Musik Off';
    if (dockEq) { dockEq.classList.add('opacity-35'); dockEq.classList.remove('opacity-100'); }
    if (autoHint) {
      if (userPausedManually) autoHint.classList.add('hidden');
      else autoHint.classList.remove('hidden');
    }
  }
}

async function playBGM(silentToast) {
  initAudioSource();
  if (!bgmAudio || !bgmAudio.src) {
    if (!silentToast) showToast('Audio sedang dimuat, coba klik sekali lagi.');
    return false;
  }
  try {
    bgmAudio.playbackRate = TRACKS[trackIdx].rate;
    bgmAudio.preservesPitch = true;
    await bgmAudio.play();
    isPlayingMusic = true;
    userPausedManually = false;
    removeUnlockListeners();
    fadeAudioIn();
    updateMusicUI();
    if (!silentToast) showToast('Memutar ' + TRACKS[trackIdx].name);
    return true;
  } catch (err) {
    isPlayingMusic = false;
    updateMusicUI();
    return false;
  }
}

function pauseBGM(silentToast) {
  if (!bgmAudio) return;
  clearInterval(fadeInterval);
  bgmAudio.pause();
  isPlayingMusic = false;
  userPausedManually = true;
  removeUnlockListeners();
  updateMusicUI();
  if (!silentToast) showToast('Musik dijeda');
}

function toggleMusic() {
  if (isPlayingMusic) {
    pauseBGM(false);
  } else {
    playBGM(false);
  }
}

async function unlockAudio(e) {
  if (e && e.target && e.target.closest && e.target.closest('#musicDock, #navMusicBtn')) {
    removeUnlockListeners();
    return;
  }
  if (userPausedManually || isPlayingMusic) {
    removeUnlockListeners();
    return;
  }
  const ok = await playBGM(true);
  if (ok) removeUnlockListeners();
}

initAudioSource();

const dockPlayBtnEl = document.getElementById('dockPlayBtn');
if (dockPlayBtnEl) {
  dockPlayBtnEl.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMusic();
  });
}
const navMusicBtnEl = document.getElementById('navMusicBtn');
if (navMusicBtnEl) {
  navMusicBtnEl.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMusic();
  });
}
const dockNextBtnEl = document.getElementById('dockNextTrackBtn');
if (dockNextBtnEl) {
  dockNextBtnEl.addEventListener('click', (e) => {
    e.stopPropagation();
    trackIdx = (trackIdx + 1) % TRACKS.length;
    if (bgmAudio) {
      bgmAudio.playbackRate = TRACKS[trackIdx].rate;
      bgmAudio.preservesPitch = true;
    }
    if (!isPlayingMusic) {
      playBGM(true);
    }
    updateMusicUI();
    showToast('Vibe diganti ke ' + TRACKS[trackIdx].name);
  });
}
const dockVolEl = document.getElementById('dockVolume');
if (dockVolEl) {
  dockVolEl.addEventListener('input', () => {
    if (bgmAudio && isPlayingMusic) {
      clearInterval(fadeInterval);
      bgmAudio.volume = getTargetVol();
    }
  });
}

// Smart Autoplay: coba langsung nyala saat load; kalau diblokir browser,
// otomatis nyala di sentuhan/klik pertama di luar tombol dock (biar nggak bentrok sama tombol play).
window.addEventListener('load', async () => {
  initAudioSource();
  const started = await playBGM(true);
  if (!started && !userPausedManually) {
    unlockBound = true;
    ['pointerdown', 'keydown', 'touchstart'].forEach(ev =>
      window.addEventListener(ev, unlockAudio, { passive: true })
    );
  }
});
// ==================== DATABASE GOOGLE DRIVE (GOOGLE SHEETS WEB APP) ====================
// Tempel Web App URL dari Google Apps Script di sini biar semua pesan & email langsung masuk ke Google Sheet lo!
const GOOGLE_SHEETS_WEBAPP_URL = '';
const DEFAULT_MESSAGES = [
{ id: 'm1', name: 'Esahuda', tag: 'Sapaan', msg: 'Selamat datang di Ruang 20-an! Tulis request topik psikologi atau sistem AI yang pengen gua bedah di video berikutnya.', likes: 12, liked: false, time: 'Pinned' },
{ id: 'm2', name: 'Dimas (Jakarta)', tag: 'Burnout', msg: 'Baru sadar ternyata yang bikin capek bukan kerjanya, tapi grup kantor yang bunyi terus jam 9 malam.', likes: 14, liked: false, time: 'Hari ini' },
{ id: 'm3', name: 'Nadia (Bekasi)', tag: 'Uang & FOMO', msg: 'Abis hitung kopi sama jajan QRIS pakai kalkulator di atas, kaget banget ternyata tembus 1,6 juta sebulan.', likes: 19, liked: false, time: 'Hari ini' }
];
function loadLS(key, fallback) {
try {
const raw = localStorage.getItem(key);
return raw ? JSON.parse(raw) : fallback;
} catch (e) { return fallback; }
}
function saveLS(key, val) {
try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
}
let messages = loadLS('esahuda_guestbook_v2', DEFAULT_MESSAGES);
let subscribers = loadLS('esahuda_subscribers_v2', []);
let bookmarks = loadLS('esahuda_bookmarks_v2', []);
async function sendToGoogleSheets(payload) {
if (!GOOGLE_SHEETS_WEBAPP_URL) return false;
try {
await fetch(GOOGLE_SHEETS_WEBAPP_URL, {
method: 'POST',
mode: 'no-cors',
headers: { 'Content-Type': 'text/plain;charset=utf-8' },
body: JSON.stringify(payload)
});
return true;
} catch (e) { return false; }
}
async function loadFromGoogleSheets() {
if (!GOOGLE_SHEETS_WEBAPP_URL) return;
try {
const res = await fetch(GOOGLE_SHEETS_WEBAPP_URL);
const data = await res.json();
if (data && data.ok && Array.isArray(data.messages) && data.messages.length > 0) {
messages = data.messages;
saveLS('esahuda_guestbook_v2', messages);
renderGuestbook();
}
} catch (e) {}
}
function renderGuestbook() {
const list = document.getElementById('guestbookList');
list.innerHTML = messages.map(m => `
<div class="p-4 rounded-2xl bg-white border border-slate-200/80 flex items-start justify-between gap-3">
<div class="min-w-0">
<div class="flex flex-wrap items-center gap-2 mb-1">
<span class="font-bold text-slate-900 text-sm">${m.name}</span>
<span class="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 font-mono text-[10px] font-semibold">${m.tag}</span>
<span class="font-mono text-[10px] text-slate-400">${m.time}</span>
</div>
<p class="text-sm text-slate-600 leading-relaxed break-words">${m.msg}</p>
</div>
<button type="button" data-like-id="${m.id}" class="like-msg-btn shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border ${m.liked ? 'bg-red-50 border-red-200 text-red-600' : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-red-200'} text-xs font-semibold transition-colors">
<i data-lucide="heart" class="w-3.5 h-3.5 ${m.liked ? 'fill-current' : ''}"></i>
<span>${m.likes}</span>
</button>
</div>
`).join('');
list.querySelectorAll('.like-msg-btn').forEach(btn => {
btn.addEventListener('click', () => {
const target = messages.find(x => x.id === btn.dataset.likeId);
if (!target) return;
target.liked = !target.liked;
target.likes += target.liked ? 1 : -1;
saveLS('esahuda_guestbook_v2', messages);
renderGuestbook();
});
});
if (window.lucide) lucide.createIcons();
}
document.getElementById('guestbookForm').addEventListener('submit', async (e) => {
e.preventDefault();
const name = document.getElementById('gbName').value.trim();
const tag = document.getElementById('gbTag').value;
const msg = document.getElementById('gbMessage').value.trim();
if (!name || !msg) return;
const entry = { id: 'm_' + Date.now(), name, tag, msg, likes: 1, liked: true, time: 'Baru saja' };
messages.unshift(entry);
saveLS('esahuda_guestbook_v2', messages);
renderGuestbook();
document.getElementById('gbMessage').value = '';
const synced = await sendToGoogleSheets({ type: 'guestbook', name, tag, msg });
showToast(synced ? 'Pesan masuk ke Google Sheets Esahuda!' : 'Pesan lo berhasil masuk Ruang 20-an!');
});
function renderNewsletterStatus() {
const el = document.getElementById('nlCountText');
el.textContent = subscribers.length > 0
? (GOOGLE_SHEETS_WEBAPP_URL ? `Tersimpan ${subscribers.length} email (tersinkron ke Google Sheets).` : `Tersimpan ${subscribers.length} email di browser (pasang URL Apps Script untuk sinkron ke Google Sheets).`)
: 'Status: Siap menerima subscriber baru';
}
document.getElementById('newsletterForm').addEventListener('submit', async (e) => {
e.preventDefault();
const email = document.getElementById('nlEmail').value.trim();
if (!email) return;
if (!subscribers.includes(email)) {
subscribers.push(email);
saveLS('esahuda_subscribers_v2', subscribers);
}
document.getElementById('nlEmail').value = '';
renderNewsletterStatus();
const synced = await sendToGoogleSheets({ type: 'subscriber', email });
showToast(synced ? 'Email lo langsung tercatat di Google Sheets Esahuda!' : 'Mantap! Email lo udah terdaftar di Newsletter Esahuda.');
});
loadFromGoogleSheets();
function renderBookmarks() {
const badge = document.getElementById('savedCountBadge');
const list = document.getElementById('savedList');
badge.textContent = `${bookmarks.length} item`;
if (bookmarks.length === 0) {
list.innerHTML = '<p class="text-xs text-amber-950/75">Belum ada video atau essay yang lo simpan. Klik ikon bookmark di kartu video biar masuk daftar tonton nanti.</p>';
return;
}
list.innerHTML = bookmarks.map(b => `
<div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/75 text-xs">
<span class="font-semibold text-slate-900 truncate">${b.title}</span>
<button type="button" data-rm-bm="${b.id}" class="rm-bm-btn text-red-600 hover:underline font-mono shrink-0">Hapus</button>
</div>
`).join('');
list.querySelectorAll('.rm-bm-btn').forEach(btn => {
btn.addEventListener('click', () => {
bookmarks = bookmarks.filter(x => x.id !== btn.dataset.rmBm);
saveLS('esahuda_bookmarks_v2', bookmarks);
renderBookmarks();
renderVideos();
});
});
}
window.wireBookmarkButtons = function(root) {
root.querySelectorAll('.bookmark-btn').forEach(btn => {
const id = btn.dataset.bookmarkId;
const isSaved = bookmarks.some(b => b.id === id);
if (isSaved) btn.classList.add('text-emerald-700', 'bg-emerald-50');
btn.addEventListener('click', (e) => {
e.stopPropagation();
const title = btn.dataset.bookmarkTitle;
if (bookmarks.some(b => b.id === id)) {
bookmarks = bookmarks.filter(b => b.id !== id);
showToast('Dihapus dari Arsip Tersimpan');
} else {
bookmarks.unshift({ id, title });
showToast('Disimpan ke Arsip Lo!');
}
saveLS('esahuda_bookmarks_v2', bookmarks);
renderBookmarks();
renderVideos();
});
});
};
renderVideos();
renderEssays();
renderGuestbook();
renderNewsletterStatus();
renderBookmarks();
updateMusicUI();
if (window.lucide) lucide.createIcons();
});