/* ==========================================================================
   Shared chrome + small behaviours for the mockups.
   Vanilla JS, no build step, no network calls.
   ========================================================================== */

const NAV = [
  { href: 'index.html', label: 'Home' },
  { href: 'marketplace.html', label: 'Marketplace' },
  { href: 'portfolio.html', label: 'Portfolio' },
  { href: 'voting.html', label: 'Voting' },
  { href: 'secondary.html', label: 'Secondary' },
  { href: 'kyc.html', label: 'Verification' },
  { href: 'admin.html', label: 'Admin' }
];

function currentPage() {
  const f = location.pathname.split('/').pop();
  return f === '' ? 'index.html' : f;
}

function renderChrome() {
  const here = currentPage();
  const mount = document.getElementById('chrome');
  if (!mount) return;

  mount.innerHTML = `
    <div class="demobar" role="status">
      Demo / simulation — no real investment, no real money, no real property
    </div>
    <header class="hdr">
      <div class="wrap hdr-in">
        <a class="logo" href="index.html">
          <span class="logo-mark" aria-hidden="true"></span>
          <span>Imobil<strong>Parte</strong></span>
        </a>
        <nav class="nav" aria-label="Main">
          ${NAV.map(n => `<a href="${n.href}"${n.href === here ? ' aria-current="page"' : ''}>${n.label}</a>`).join('')}
        </nav>
        <div class="hdr-actions">
          <label class="sr-only" for="lang">Language</label>
          <select id="lang" class="langsel">
            <option>RO</option><option>RU</option><option selected>EN</option>
          </select>
          <a class="avatar" href="portfolio.html" title="${DEMO.investor.name}">${DEMO.investor.initials}</a>
        </div>
      </div>
    </header>`;
}

function renderFooter() {
  const mount = document.getElementById('footer');
  if (!mount) return;
  mount.innerHTML = `
    <footer class="ftr">
      <div class="wrap">
        <div class="ftr-cols">
          <div>
            <div class="logo" style="margin-bottom:8px"><span class="logo-mark" aria-hidden="true"></span><span>Imobil<strong>Parte</strong></span></div>
            <p style="max-width:44ch">Fractional exposure to professionally selected real-estate projects in Moldova, starting from €100.</p>
          </div>
          <div><h4>Platform</h4><ul>
            <li><a href="marketplace.html">Marketplace</a></li>
            <li><a href="portfolio.html">Portfolio</a></li>
            <li><a href="secondary.html">Secondary market</a></li>
          </ul></div>
          <div><h4>Learn</h4><ul>
            <li><a href="#">How it works</a></li>
            <li><a href="#">Fees</a></li>
            <li><a href="#">Risks</a></li>
            <li><a href="#">SPV structure</a></li>
          </ul></div>
          <div><h4>Legal</h4><ul>
            <li><a href="#">Terms</a></li>
            <li><a href="#">Privacy notice</a></li>
            <li><a href="#">Risk disclosure</a></li>
            <li><a href="#">Complaints</a></li>
          </ul></div>
        </div>
        <hr class="hr">
        <p class="tiny" style="margin:0">
          <strong>This is a simulation.</strong> No investment product is offered here and no money is accepted.
          Any real offering would require authorisation under Law No. 181/2023 on crowdfunding services and
          supervision by the National Commission for Financial Markets (CNPF). Capital is at risk; real estate
          can lose value, and past performance does not indicate future results.
        </p>
      </div>
    </footer>`;
}

/* ---------------------------------------------------------------- tabs */
function initTabs() {
  document.querySelectorAll('[data-tabs]').forEach(group => {
    const btns = group.querySelectorAll('[role="tab"]');
    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        btns.forEach(b => {
          const sel = b === btn;
          b.setAttribute('aria-selected', sel);
          const panel = document.getElementById(b.getAttribute('aria-controls'));
          if (panel) panel.hidden = !sel;
        });
      });
    });
  });
}

/* ------------------------------------------------------------- chips */
function initChips() {
  document.querySelectorAll('[data-chipgroup]').forEach(group => {
    group.querySelectorAll('.chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const single = group.dataset.chipgroup === 'single';
        if (single) group.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', 'false'));
        chip.setAttribute('aria-pressed', single ? 'true' : chip.getAttribute('aria-pressed') !== 'true');
        group.dispatchEvent(new CustomEvent('chipchange', { bubbles: true }));
      });
    });
  });
}

/* --------------------------------------------------- project card markup */
function projectCard(p) {
  const fundedPct = pct(p.raisedAmount, p.targetAmount);
  const open = p.status === 'FUNDING';
  return `
  <article class="card pcard">
    <div class="pcard-img">
      <span class="${STATUS_BADGE[p.status]}">${p.status.replace('_', ' ')}</span>
      <span class="badge badge-risk ${RISK_BADGE[p.risk].split(' ').slice(1).join(' ')}">${p.risk} risk</span>
      ${p.type} photo
    </div>
    <div class="pcard-bd">
      <div>
        <h3><a href="property.html?id=${p.id}">${p.name}</a></h3>
        <div class="loc">${p.city} · ${p.district} · ${p.area} ${p.type === 'LAND' ? 'm² land' : 'm²'} · <span class="mono">${p.id}</span></div>
      </div>
      <div class="pcard-figs">
        <div><b>${money(p.purchasePrice, 'EUR', { noCents: true })}</b><span>Property value</span></div>
        <div><b>${money(p.minInvestment, 'EUR', { noCents: true })}</b><span>Minimum</span></div>
        <div><b>${p.holdingMonths[0]}–${p.holdingMonths[1]} mo</b><span>Holding</span></div>
      </div>
      <div>
        <div class="row-between tiny" style="margin-bottom:5px">
          <span><strong class="num">${money(p.raisedAmount, 'EUR', { noCents: true })}</strong> of ${money(p.targetAmount, 'EUR', { noCents: true })}</span>
          <span class="muted">${fundedPct} · ${p.investors} investors</span>
        </div>
        <div class="prog"><i style="width:${(p.raisedAmount * 100) / p.targetAmount}%"></i></div>
      </div>
      <div class="pcard-ft">
        <a class="btn ${open ? 'btn-accent' : 'btn-ghost'} btn-block btn-sm" href="${open ? 'invest.html?id=' + p.id : 'property.html?id=' + p.id}">
          ${open ? 'Simulate investment' : 'View project'}
        </a>
      </div>
    </div>
  </article>`;
}

/* ------------------------------------------------------------ boot */
document.addEventListener('DOMContentLoaded', () => {
  renderChrome();
  renderFooter();
  initTabs();
  initChips();
  document.querySelectorAll('[data-noop]').forEach(el =>
    el.addEventListener('click', e => {
      e.preventDefault();
      alert('Mockup only — this action is not wired to a backend.');
    })
  );
});
