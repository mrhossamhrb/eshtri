/* =========================================================
   1) أيقونات SVG احترافية بدل الإيموجي
   كل أيقونة لها اسم، ونستخدمها هكذا:
   <svg class="i"><use href="#i-home"></use></svg>
   ========================================================= */
var ICONS = {
  gavel:  '<path d="m14.5 12.5-8 8a2.1 2.1 0 1 1-3-3l8-8"/><path d="m16 16 6-6"/><path d="m8 8 6-6"/><path d="m9 7 8 8"/><path d="m21 11-8-8"/>',
  home:   '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  building:'<path d="M4 21V3h16v18"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1"/><path d="M2 21h20"/>',
  gem:    '<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20"/><path d="M12 21 8 9l4-6 4 6z"/>',
  land:   '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
  bank:   '<path d="M3 10 12 4l9 6"/><path d="M4 10h16"/><path d="M6 10v8M10 10v8M14 10v8M18 10v8"/><path d="M3 21h18M4 18h16"/>',
  scale:  '<path d="M12 3v18M7 21h10M5 7h14"/><path d="M5 7l-3 7a3 3 0 0 0 6 0z"/><path d="M19 7l-3 7a3 3 0 0 0 6 0z"/>',
  grid:   '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  pin:    '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  area:   '<path d="M3 9V3h6M21 15v6h-6M3 3l7 7M21 21l-7-7"/>',
  bed:    '<path d="M3 19V6M3 13h18v6M21 13v-1a3 3 0 0 0-3-3h-7v4"/><circle cx="7" cy="10.5" r="1.5"/>',
  bath:   '<path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M6 12V5a2 2 0 0 1 4 0"/>',
  clock:  '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  phone:  '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  calc:   '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
  chevron:'<path d="m6 9 6 6 6-6"/>',
  users:  '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M22 20a7 7 0 0 0-4-6.3"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  globe:  '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  star:   '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  card:   '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  trend:  '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  heart:  '<path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/>',
  filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
  mail:   '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'
};
(function buildSprite() {
  var s = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none">';
  for (var k in ICONS) {
    s += '<symbol id="i-' + k + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
         'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICONS[k] + '</symbol>';
  }
  document.body.insertAdjacentHTML('afterbegin', s + '</svg>');
})();

/* دالة صغيرة ترجع كود الأيقونة */
function icon(name, cls) {
  return '<svg class="i ' + (cls || '') + '"><use href="#i-' + name + '"></use></svg>';
}

/* =========================================================
   2) قائمة المزادات: فتح وغلق
   ========================================================= */
function toggleMenu(e) {
  e.stopPropagation();
  document.getElementById('auctionDropdown').classList.toggle('open');
}
document.addEventListener('click', function (e) {
  var d = document.getElementById('auctionDropdown');
  if (d && !d.contains(e.target)) d.classList.remove('open');
});

/* =========================================================
   3) قائمة الموبايل (زر ☰)
   ========================================================= */
function toggleNav(e) {
  e.stopPropagation();
  document.getElementById('mainNav').classList.toggle('open');
  document.querySelector('.menu-btn').classList.toggle('active');
}
