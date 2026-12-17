/* =========================================================
   صفحة المزادات
   ========================================================= */

// 1) فئات المزادات: الاسم + الأيقونة + لون خلفية الكارت + وصف
var TYPES = {
  residential: { name: 'سكني',         icon: 'home',     bg: 'linear-gradient(135deg,#1B2A55,#2E4A8A)', sub: 'شقق ووحدات سكنية في أفضل المواقع' },
  commercial:  { name: 'تجاري',        icon: 'building', bg: 'linear-gradient(135deg,#243447,#3C5A73)', sub: 'محلات ومكاتب إدارية ومخازن' },
  luxury:      { name: 'فاخر',         icon: 'gem',      bg: 'linear-gradient(135deg,#2B2140,#5A4675)', sub: 'فيلات وبنتهاوس ووحدات مميزة' },
  land:        { name: 'أرض',          icon: 'land',     bg: 'linear-gradient(135deg,#1F3A33,#3E6B5C)', sub: 'أراضٍ سكنية وزراعية واستثمارية' },
  bank:        { name: 'مملوكة للبنك', icon: 'bank',     bg: 'linear-gradient(135deg,#0F1B3D,#1F3F6E)', sub: 'أصول مستردة بإجراءات قانونية موثقة' },
  foreclosed:  { name: 'مصادرة',       icon: 'scale',    bg: 'linear-gradient(135deg,#3A2424,#6B3B3B)', sub: 'عقارات مطروحة بموجب أحكام قضائية' },
  other:       { name: 'أخرى',         icon: 'grid',     bg: 'linear-gradient(135deg,#2D3139,#525866)', sub: 'شاليهات ومصانع ووحدات متنوعة' }
};

// 2) بيانات تجريبية للعرض
//    hours = عدد الساعات المتبقية على انتهاء المزاد ، fin = تمويل بنكي متاح
var DATA = [
  { t:'residential', title:'شقة 3 غرف - كمبوند ميفيدا',   city:'القاهرة الجديدة', area:165, rooms:3, baths:2, price:4200000,  bid:4650000,  bids:18, hours:70,  fin:true  },
  { t:'residential', title:'دوبلكس بحديقة خاصة',         city:'الشيخ زايد',      area:240, rooms:4, baths:3, price:6800000,  bid:7100000,  bids:11, hours:140, fin:true  },
  { t:'residential', title:'شقة بإطلالة على الكورنيش',    city:'المعادي',          area:130, rooms:2, baths:2, price:2900000,  bid:3250000,  bids:24, hours:9,   fin:false },
  { t:'commercial',  title:'محل تجاري على محور رئيسي',   city:'القاهرة الجديدة', area:85,  rooms:0, baths:1, price:5100000,  bid:5400000,  bids:7,  hours:95,  fin:true  },
  { t:'commercial',  title:'مقر إداري - الحي المالي',     city:'العاصمة الإدارية', area:120, rooms:0, baths:2, price:3700000,  bid:3700000,  bids:0,  hours:210, fin:true  },
  { t:'commercial',  title:'مخزن لوجستي',                city:'الإسكندرية',       area:600, rooms:0, baths:1, price:8200000,  bid:8550000,  bids:5,  hours:290, fin:false },
  { t:'luxury',      title:'فيلا مستقلة بحمام سباحة',    city:'الساحل الشمالي',   area:420, rooms:5, baths:5, price:24000000, bid:26300000, bids:31, hours:118, fin:true  },
  { t:'luxury',      title:'بنتهاوس بإطلالة على النيل',  city:'المعادي',          area:310, rooms:4, baths:4, price:18500000, bid:19750000, bids:22, hours:44,  fin:true  },
  { t:'land',        title:'قطعة أرض سكنية',              city:'الشيخ زايد',      area:500, rooms:0, baths:0, price:9500000,  bid:9900000,  bids:9,  hours:165, fin:false },
  { t:'land',        title:'أرض زراعية مستصلحة',          city:'الإسكندرية',       area:4200,rooms:0, baths:0, price:3100000,  bid:3100000,  bids:0,  hours:360, fin:false },
  { t:'bank',        title:'شقة مستردة - التجمع الخامس', city:'القاهرة الجديدة', area:150, rooms:3, baths:2, price:2400000,  bid:2780000,  bids:15, hours:66,  fin:true  },
  { t:'bank',        title:'وحدة إدارية مستردة',          city:'العاصمة الإدارية', area:95,  rooms:0, baths:1, price:2100000,  bid:2250000,  bids:6,  hours:190, fin:true  },
  { t:'bank',        title:'فيلا توين هاوس مستردة',       city:'الشيخ زايد',      area:280, rooms:4, baths:3, price:9800000,  bid:10400000, bids:13, hours:20,  fin:true  },
  { t:'foreclosed',  title:'فيلا مطروحة بحكم قضائي',      city:'الشيخ زايد',      area:350, rooms:5, baths:4, price:11000000, bid:11600000, bids:8,  hours:90,  fin:false },
  { t:'foreclosed',  title:'شقة مطروحة بحكم قضائي',       city:'الغردقة',          area:110, rooms:2, baths:1, price:1500000,  bid:1620000,  bids:4,  hours:235, fin:false },
  { t:'other',       title:'شاليه بقرية سياحية',          city:'الغردقة',          area:90,  rooms:2, baths:1, price:2700000,  bid:2850000,  bids:10, hours:140, fin:true  },
  { t:'other',       title:'مصنع صغير بمنطقة صناعية',    city:'الإسكندرية',       area:900, rooms:0, baths:2, price:13000000, bid:13000000, bids:0,  hours:480, fin:false }
];

// وقت انتهاء كل مزاد = الآن + عدد الساعات
var NOW = Date.now();
DATA.forEach(function (p, i) {
  p.end = NOW + p.hours * 3600 * 1000;
  p.ref = 'EA-' + (24100 + i * 37);
});

// 3) قراءة الفئة من الرابط مثل: auctions.html?type=bank
var currentType = new URLSearchParams(location.search).get('type') || '';
var T0 = TYPES[currentType];

if (T0) {
  document.getElementById('pageTitle').textContent = 'مزادات العقارات - ' + T0.name;
  document.getElementById('pageSub').textContent = T0.sub;
  document.getElementById('crumb').textContent = T0.name;
  document.title = 'مزادات ' + T0.name + ' | اشتري عقار';
}

// 4) تبويبات الفئات
var tabs = '<a href="auctions.html" class="' + (currentType ? '' : 'active') + '">' + icon('grid', 'sm') + ' جميع الفئات</a>';
for (var k in TYPES) {
  tabs += '<a href="auctions.html?type=' + k + '" class="' + (k === currentType ? 'active' : '') + '">' +
          icon(TYPES[k].icon, 'sm') + ' ' + TYPES[k].name + '</a>';
}
document.getElementById('typeTabs').innerHTML = tabs;

// 5) دوال مساعدة
function money(n) { return n.toLocaleString('en-US'); }
function pad(n) { return (n < 10 ? '0' : '') + n; }
function timeLeft(end) {
  var s = Math.max(0, Math.floor((end - Date.now()) / 1000));
  var d = Math.floor(s / 86400); s %= 86400;
  var h = Math.floor(s / 3600);  s %= 3600;
  var m = Math.floor(s / 60);    s %= 60;
  return (d ? d + 'd  ' : '') + pad(h) + ':' + pad(m) + ':' + pad(s);
}

// 6) رسم الكروت
function render() {
  var kw   = document.getElementById('keyword').value.trim();
  var city = document.getElementById('city').value;
  var sort = document.getElementById('sort').value;
  var fin  = document.getElementById('onlyFin').checked;

  var list = DATA.filter(function (p) {
    return (!currentType || p.t === currentType) &&
           (!city || p.city === city) &&
           (!fin || p.fin) &&
           (!kw || (p.title + ' ' + p.city).indexOf(kw) > -1);
  });

  if (sort === 'end')  list.sort(function (a, b) { return a.end - b.end; });
  if (sort === 'low')  list.sort(function (a, b) { return a.price - b.price; });
  if (sort === 'high') list.sort(function (a, b) { return b.price - a.price; });
  if (sort === 'area') list.sort(function (a, b) { return b.area - a.area; });

  // الإحصائيات أعلى الصفحة
  var total = list.reduce(function (s, p) { return s + p.bid; }, 0);
  document.getElementById('count').textContent = list.length;
  document.getElementById('stActive').textContent = list.length;
  document.getElementById('stValue').textContent = (total / 1e6).toFixed(1);
  document.getElementById('resTitle').firstChild.textContent = (T0 ? 'مزادات ' + T0.name : 'جميع المزادات') + ' ';

  var html = '';
  list.forEach(function (p) {
    var T = TYPES[p.t];
    var specs = '<span>' + icon('area', 'sm') + money(p.area) + ' م²</span>';
    if (p.rooms) specs += '<span>' + icon('bed', 'sm') + p.rooms + ' غرف</span>';
    if (p.baths) specs += '<span>' + icon('bath', 'sm') + p.baths + ' حمام</span>';

    var urgent = (p.end - Date.now()) < 24 * 3600 * 1000;

    html +=
      '<article class="card">' +
        '<div class="card-img" style="background:' + T.bg + '">' +
          '<svg class="i big"><use href="#i-' + T.icon + '"></use></svg>' +
          '<span class="tag live">مزاد مباشر</span>' +
          '<span class="tag type">' + T.name + '</span>' +
          (p.fin ? '<span class="tag fin">' + icon('bank', 'sm') + ' تمويل بنكي متاح</span>' : '') +
          '<span class="ref">' + p.ref + '</span>' +
        '</div>' +
        '<div class="card-body">' +
          '<h4>' + p.title + '</h4>' +
          '<div class="loc">' + icon('pin', 'sm') + p.city + '</div>' +
          '<div class="specs">' + specs + '</div>' +
          '<div class="prices">' +
            '<div><small>سعر البداية</small><b>' + money(p.price) + '</b> <small style="display:inline">ج.م</small></div>' +
            '<div class="current"><small>أعلى مزايدة</small><b>' + money(p.bid) + '</b> <small style="display:inline">ج.م</small></div>' +
          '</div>' +
          '<div class="countdown' + (urgent ? ' urgent' : '') + '">' +
            '<span class="lbl">' + icon('clock', 'sm') + ' الوقت المتبقي</span>' +
            '<span class="t" data-end="' + p.end + '">' + timeLeft(p.end) + '</span>' +
          '</div>' +
          '<div class="bids">' + icon('users', 'sm') + (p.bids ? p.bids + ' مزايدة حتى الآن' : 'لا توجد مزايدات بعد — كن الأول') + '</div>' +
        '</div>' +
        '<div class="card-actions"><a href="#" class="bid">زايد الآن</a><a href="#" class="details">التفاصيل</a></div>' +
      '</article>';
  });

  document.getElementById('cards').innerHTML = html || '<div class="empty">لا توجد مزادات مطابقة لمعايير البحث</div>';
}

// 7) تحديث العداد التنازلي كل ثانية
setInterval(function () {
  document.querySelectorAll('.countdown .t').forEach(function (el) {
    el.textContent = timeLeft(+el.dataset.end);
  });
}, 1000);

document.getElementById('keyword').addEventListener('keydown', function (e) { if (e.key === 'Enter') render(); });
render();
