// ---------- Sidebar (same behaviour as product.html / add_product.html) ----------
const sidebar = document.getElementById('sidebar');
const categoryGroup = document.getElementById('categoryGroup');
const categoryToggle = document.getElementById('categoryToggle');
const productGroup = document.getElementById('productGroup');
const productToggle = productGroup.querySelector('.submenu-toggle');

document.querySelectorAll('.js-sidebar-toggle').forEach(function (btn) {
  btn.addEventListener('click', function () {
    sidebar.classList.toggle('collapsed');
  });
});

categoryToggle.addEventListener('click', function () {
  const open = categoryGroup.classList.toggle('open');
  categoryToggle.setAttribute('aria-expanded', open);
});

productToggle.addEventListener('click', function () {
  const open = productGroup.classList.toggle('open');
  productToggle.setAttribute('aria-expanded', open);
});

// ---------- Booking habits chart ----------
// Edit these numbers (or fill them from your backend later).
const HABIT_DATA = {
  'This year': [
    { m: 'Jan', views: 360, bookings: 260 },
    { m: 'Feb', views: 580, bookings: 330 },
    { m: 'Mar', views: 210, bookings: 130 },
    { m: 'Apr', views: 520, bookings: 440 },
    { m: 'May', views: 340, bookings: 120 },
    { m: 'Jun', views: 400, bookings: 290 },
    { m: 'Jul', views: 380, bookings: 180 }
  ],
  'Last year': [
    { m: 'Jan', views: 280, bookings: 150 },
    { m: 'Feb', views: 340, bookings: 220 },
    { m: 'Mar', views: 460, bookings: 310 },
    { m: 'Apr', views: 300, bookings: 190 },
    { m: 'May', views: 520, bookings: 400 },
    { m: 'Jun', views: 410, bookings: 250 },
    { m: 'Jul', views: 350, bookings: 210 }
  ]
};

const CHART_MAX = 600;   // top value of the y axis
const PLOT_HEIGHT = 260; // must match .dash-pair height in dashboard.css

const groupsEl = document.getElementById('habitGroups');
const tipEl = document.getElementById('habitTip');
const plotEl = document.getElementById('habitPlot');
const rangeEl = document.getElementById('habitRange');

let rows = HABIT_DATA['This year'];
let active = 3;

function fmt(n) {
  return n.toLocaleString('en-IN');
}

function renderChart() {
  groupsEl.innerHTML = '';

  rows.forEach(function (r, i) {
    const g = document.createElement('div');
    g.className = 'dash-group';
    g.tabIndex = 0;
    g.setAttribute('aria-label', r.m + ': ' + r.views + ' views, ' + r.bookings + ' bookings');
    g.innerHTML =
      '<div class="dash-pair">' +
        '<span class="dash-bar views" style="height:' + (r.views / CHART_MAX * 100) + '%"></span>' +
        '<span class="dash-bar bookings" style="height:' + (r.bookings / CHART_MAX * 100) + '%"></span>' +
      '</div>' +
      '<span class="dash-month">' + r.m + '</span>';

    ['mouseenter', 'focus', 'click'].forEach(function (ev) {
      g.addEventListener(ev, function () { setActive(i); });
    });
    groupsEl.appendChild(g);
  });

  setActive(Math.min(active, rows.length - 1));
}

function setActive(i) {
  active = i;
  const groups = groupsEl.children;
  Array.prototype.forEach.call(groups, function (g, idx) {
    g.classList.toggle('active', idx === i);
  });

  const g = groups[i];
  const r = rows[i];

  tipEl.innerHTML =
    '<div><i class="dot views"></i><b>' + fmt(r.views) + '</b> Views</div>' +
    '<div><i class="dot bookings"></i><b>' + fmt(r.bookings) + '</b> Bookings</div>';

  const barTop = PLOT_HEIGHT * (1 - Math.max(r.views, r.bookings) / CHART_MAX);
  tipEl.style.top = Math.max(0, barTop - 26) + 'px';

  // Tooltip sits to the right of the group, flips to the left near the edge
  const centre = g.offsetLeft + g.offsetWidth / 2;
  const w = tipEl.offsetWidth;
  const flip = centre + 34 + w > plotEl.clientWidth;
  tipEl.classList.toggle('flip', flip);
  tipEl.style.left = Math.max(0, flip ? centre - 34 - w : centre + 34) + 'px';
}

rangeEl.addEventListener('change', function () {
  rows = HABIT_DATA[rangeEl.value];
  renderChart();
});

window.addEventListener('resize', function () { setActive(active); });

renderChart();