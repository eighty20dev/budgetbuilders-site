// BudgetBuilders — shared header, footer and page behavior.
// Edit the nav links or contact info here once and every page updates.
{
  // Values come from settings.js (with these as backups if it's missing).
  const S = Object.assign({ studentsReached: 200, workshopsHosted: 5, email: 'contactbudgetbuilders@gmail.com', instagram: '_budgetbuilders' }, typeof SETTINGS === 'object' ? SETTINGS : {});
  const EMAIL = S.email;
  const INSTA = S.instagram;

  // Fill every element marked data-set="..." with its value from settings.js
  document.querySelectorAll('[data-set]').forEach(el => {
    const key = el.dataset.set, v = S[key];
    if (v === undefined) return;
    if (key === 'email') { el.textContent = v; el.href = 'mailto:' + v; }
    else if (key === 'instagram') { el.textContent = '@' + v; el.href = 'https://instagram.com/' + v; }
    else el.textContent = v + (el.dataset.fmt === 'plus' ? '+' : '');
  });
  const pages = [
    ['index.html', 'Home'],
    ['about.html', 'About'],
    ['workshops.html', 'Workshops'],
    ['team.html', 'Team'],
  ];
  const here = location.pathname.split('/').pop() || 'index.html';
  const logo = '<img src="images/logo.png" alt="BudgetBuilders logo" onerror="this.remove()">';

  const header = document.querySelector('header');
  header.className = 'nav';
  header.innerHTML = `<div class="wrap">
    <a class="brand" href="index.html">${logo}<span>BudgetBuilders</span></a>
    <button class="menu-btn" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
    <ul>
      ${pages.map(([href, name]) => `<li><a href="${href}"${href === here ? ' aria-current="page"' : ''}>${name}</a></li>`).join('')}
      <li><a class="btn btn-primary" href="get-involved.html"${here === 'get-involved.html' ? ' aria-current="page"' : ''}>Get Involved</a></li>
    </ul></div>`;

  const menuBtn = header.querySelector('.menu-btn');
  const menu = header.querySelector('ul');
  menuBtn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });

  const footer = document.querySelector('footer');
  footer.innerHTML = `<div class="wrap">
    <div class="cols">
      <div>
        <a class="brand" href="index.html">${logo}<span>BudgetBuilders</span></a>
        <p>A student-led organization in Canton, Michigan. Free workshops in money, business, and public speaking.</p>
      </div>
      <div><h4>Explore</h4>${pages.map(([h, n]) => `<a href="${h}">${n}</a>`).join('')}<a href="get-involved.html">Get Involved</a></div>
      <div><h4>Contact</h4><a href="mailto:${EMAIL}">${EMAIL}</a><a href="https://instagram.com/${INSTA}" target="_blank" rel="noopener">Instagram: @${INSTA}</a><span>Canton, Michigan</span></div>
    </div>
    <div class="base">© ${new Date().getFullYear()} BudgetBuilders · All Rights Reserved · Canton, Michigan</div>
  </div>`;

  // Fade sections in as they scroll into view
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}
