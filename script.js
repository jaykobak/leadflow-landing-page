// ── Mobile menu ──
function toggleMenu() {
    const m = document.getElementById('mobile-menu');
    m.classList.toggle('open');
}

// ── Scroll reveal ──
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal, .stagger').forEach(el => observer.observe(el));

// ── Live feed animation ──
const leads = [
    { initials: 'DM', color: '#e84b2f', bg: '#fff1ee', title: 'Medical — New Patient', loc: 'Ibadan, NG', status: 'NEW', statusColor: '#22c55e', statusBg: '#f0fdf4' },
    { initials: 'FA', color: '#3b82f6', bg: '#eff6ff', title: 'Financial — Consultation', loc: 'Lagos, NG', status: 'SENT', statusColor: '#3b82f6', statusBg: '#eff6ff' },
    { initials: 'RE', color: '#a855f7', bg: '#fdf4ff', title: 'Real Estate — Seller', loc: 'Abuja, NG', status: 'NEW', statusColor: '#22c55e', statusBg: '#f0fdf4' },
    { initials: 'IN', color: '#f59e0b', bg: '#fffbeb', title: 'Insurance — Life Policy', loc: 'Kano, NG', status: 'SENT', statusColor: '#3b82f6', statusBg: '#eff6ff' },
    { initials: 'HS', color: '#10b981', bg: '#ecfdf5', title: 'Home Services — Roofing', loc: 'Lagos, NG', status: 'NEW', statusColor: '#22c55e', statusBg: '#f0fdf4' },
];
let feedIdx = 0;
const MAX_FEED_ITEMS = 4;

setInterval(() => {
    const feed = document.getElementById('lead-feed');
    if (!feed) return;
    const l = leads[feedIdx % leads.length];
    feedIdx++;

    const item = document.createElement('div');
    item.style.cssText = 'display:flex;align-items:center;gap:10px;padding:8px 10px;background:#fff;border:1px solid #e2e0da;border-radius:5px;opacity:0;transform:translateY(-8px);transition:all 0.4s ease;';
    item.innerHTML = `
      <div style="width:28px;height:28px;border-radius:50%;background:${l.bg};display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-size:0.68rem;font-weight:800;color:${l.color};flex-shrink:0;">${l.initials}</div>
      <div style="flex:1;min-width:0;">
        <div style="font-size:0.75rem;font-weight:600;color:#0a0a0a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${l.title}</div>
        <div style="font-size:0.67rem;color:#6b6b6b;">${l.loc} · Just now</div>
      </div>
      <div style="font-size:0.65rem;font-weight:700;color:${l.statusColor};background:${l.statusBg};padding:2px 7px;border-radius:20px;flex-shrink:0;">${l.status}</div>
    `;

    feed.insertBefore(item, feed.firstChild);
    requestAnimationFrame(() => {
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
    });

    while (feed.children.length > MAX_FEED_ITEMS) {
        feed.removeChild(feed.lastElementChild);
    }
}, 3500);

// ── Form submit ──
function handleSubmit() {
    const btn = event.target;
    btn.textContent = '✓ Request Submitted!';
    btn.style.background = '#22c55e';
    btn.style.transform = 'scale(0.98)';
    setTimeout(() => {
        btn.textContent = 'Get My Free Quote →';
        btn.style.background = '';
        btn.style.transform = '';
    }, 3000);
}

// ── Pulse animation for live dot ──
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.5; transform: scale(1.4); }
    }
  `;
document.head.appendChild(style);