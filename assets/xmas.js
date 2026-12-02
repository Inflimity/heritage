/* Glo Concept: Christmas layer.
   On automatically from 1 Dec to 6 Jan. Force with ?xmas=1, switch off with ?xmas=0.
   To remove for good: delete assets/xmas.js + assets/xmas.css and their two tags. */
(() => {
  const q = new URLSearchParams(location.search).get('xmas');
  const now = new Date(), m = now.getMonth(), d = now.getDate();
  if (!(q === '1' || (q !== '0' && (m === 11 || (m === 0 && d <= 6))))) return;
  document.documentElement.classList.add('xmas');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s) => document.querySelector(s);

  const HAT = `<svg class="xhat" viewBox="0 0 64 56" aria-hidden="true">
    <path d="M8 41 C 12 22, 26 7, 42 7 C 52 7, 59 13, 59 23 C 53 20, 47 26, 45 41 Z" fill="#9e2a2f"/>
    <path d="M30 12 C 36 9, 44 9, 50 12" stroke="rgba(255,255,255,.3)" stroke-width="2" fill="none" stroke-linecap="round"/>
    <rect x="3" y="37" width="47" height="13" rx="6.5" fill="#F9F8F4" stroke="#e3d6b4" stroke-width="1.5"/>
    <circle cx="59" cy="27" r="6" fill="#F9F8F4" stroke="#e3d6b4" stroke-width="1.5"/></svg>`;

  // warm gold / cream / champagne bulbs with the odd deep red, to stay on brand
  const COLORS = ['#E3C27A', '#F9F8F4', '#B89146', '#c4474d', '#F2E3B8'];
  function lights(host) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'xlights'); svg.setAttribute('aria-hidden', 'true');
    host.appendChild(svg);
    const draw = () => {
      const W = host.clientWidth; if (!W) return;
      const gap = W < 700 ? 42 : 58, sag = W < 700 ? 7 : 10;
      const n = Math.max(4, Math.round(W / gap)), step = W / n;
      svg.setAttribute('viewBox', `0 0 ${W} 36`); svg.setAttribute('width', W); svg.setAttribute('height', 36);
      let path = 'M0 1', bulbs = '';
      for (let i = 0; i < n; i++) {
        const x0 = i * step, xm = x0 + step / 2, y = 1 + sag;
        path += ` Q ${xm} ${1 + sag * 2} ${x0 + step} 1`;
        bulbs += `<g class="bulb" style="color:${COLORS[i % COLORS.length]};animation-delay:${(i % 5) * 0.41}s">
          <rect x="${xm - 2.3}" y="${y - 1}" width="4.6" height="4.6" rx="1" fill="#5c4a24"/>
          <ellipse cx="${xm}" cy="${y + 9.5}" rx="4" ry="6.3" fill="currentColor"/>
          <ellipse cx="${xm - 1.3}" cy="${y + 7}" rx="1" ry="2" fill="rgba(255,255,255,.7)"/></g>`;
      }
      svg.innerHTML = `<path d="${path}"/>${bulbs}`;
    };
    draw(); addEventListener('resize', draw);
  }

  // nav: lights + hat on the G mark
  const nav = $('nav.fixed') || $('nav');
  if (nav) {
    lights(nav);
    const mark = nav.querySelector('a > img[src*="logo-mark"]');
    if (mark) {
      const wrap = document.createElement('span'); wrap.className = 'xlogo';
      mark.replaceWith(wrap); wrap.appendChild(mark); wrap.insertAdjacentHTML('beforeend', HAT);
    }
  }

  // hero: greeting, gold baubles, gentle snow
  const hero = document.querySelector('section.relative.w-full');
  if (hero) {
    const content = hero.querySelector('.relative.z-20');
    if (content) content.insertAdjacentHTML('afterbegin',
      `<div class="xgreet-row"><div class="xgreet"><span>✦</span> Season's Greetings<em> from Glo Concept</em> <span>✦</span></div></div>`);
    const ball = (cls, c, len, dur, size) =>
      `<span class="xbauble ${cls}" style="--len:${len}px;--c:${c};--dur:${dur}s;--s:${size}px"><i></i><b></b></span>`;
    hero.insertAdjacentHTML('beforeend', `<canvas class="xsnow" aria-hidden="true"></canvas>
      <div class="xbaubles" aria-hidden="true">
        ${ball('b1', '#B89146', 150, 3.8, 38)}${ball('b2', '#9e2a2f', 90, 4.3, 26)}
        ${ball('b3', '#E3C27A', 120, 3.5, 34)}${ball('b4', '#F2E3B8', 190, 4.0, 24)}${ball('b5', '#B89146', 70, 3.2, 22)}
      </div>`);

    // snow drift, pine trees with gifts, snowman along the bottom of the hero
    const tree = (h, d) => `<svg class="xtree" style="height:${h}px;--d:${d}s" viewBox="0 0 40 58">
        <path d="M20 4 L33 22 H26 L37 37 H28 L40 52 H0 L12 37 H3 L14 22 H7 Z" fill="#1f4a3a"/>
        <path d="M14 22 H26 M12 37 H28" stroke="#F9F8F4" stroke-width="2" stroke-linecap="round" opacity=".9"/>
        <rect x="17" y="51" width="6" height="7" fill="#5c4127"/>
        <circle cx="15" cy="30" r="1.8" fill="#E3C27A"/><circle cx="25" cy="44" r="1.8" fill="#c4474d"/><circle cx="23" cy="28" r="1.6" fill="#F9F8F4"/><circle cx="13" cy="46" r="1.6" fill="#B89146"/>
        <path class="xstar" d="M20 0 l1.6 3.4 3.7.4-2.8 2.5.8 3.7L20 8.2 16.7 10l.8-3.7-2.8-2.5 3.7-.4Z" fill="#E3C27A"/></svg>`;
    const gift = (w, h, box, rib) => `<svg class="xgiftbox" style="height:${h}px" viewBox="0 0 ${w} ${h}">
        <rect x="1" y="${h * 0.3}" width="${w - 2}" height="${h * 0.7 - 1}" rx="1.5" fill="${box}"/>
        <rect x="0" y="${h * 0.22}" width="${w}" height="${h * 0.16}" rx="1.5" fill="${box}" stroke="rgba(0,0,0,.15)"/>
        <rect x="${w / 2 - 2}" y="${h * 0.22}" width="4" height="${h * 0.78}" fill="${rib}"/>
        <path d="M${w / 2} ${h * 0.22} q-${w * 0.32} -${h * 0.3} -${w * 0.08} -${h * 0.02} M${w / 2} ${h * 0.22} q${w * 0.32} -${h * 0.3} ${w * 0.08} -${h * 0.02}" stroke="${rib}" stroke-width="2.4" fill="none"/></svg>`;
    hero.insertAdjacentHTML('beforeend', `
      <svg class="xdrift" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 52 C 120 22, 260 62, 400 40 S 680 18, 820 44 S 1100 62, 1240 36 S 1400 30, 1440 42 V90 H0Z" fill="#F9F8F4"/>
      </svg>
      <div class="xtrees" aria-hidden="true">${tree(66, 0)}${tree(92, 0.6)}${gift(26, 22, '#0f0f0f', '#E3C27A')}${gift(20, 17, '#B89146', '#F9F8F4')}${tree(54, 1.2)}${gift(22, 19, '#9e2a2f', '#E3C27A')}</div>
      <svg class="xsnowman" viewBox="0 0 54 78" aria-hidden="true">
        <circle cx="27" cy="57" r="18" fill="#fff" stroke="#e6dfcf" stroke-width="1.5"/>
        <circle cx="27" cy="29" r="12.5" fill="#fff" stroke="#e6dfcf" stroke-width="1.5"/>
        <rect x="17" y="3" width="20" height="13" rx="1.5" fill="#0f0f0f"/><rect x="12" y="15" width="30" height="3.5" rx="1.5" fill="#0f0f0f"/>
        <rect x="17" y="11.5" width="20" height="3" fill="#B89146"/>
        <circle cx="23" cy="27" r="1.5" fill="#0f0f0f"/><circle cx="31" cy="27" r="1.5" fill="#0f0f0f"/>
        <path d="M27 30 l9 2 -9 1.5 Z" fill="#e2803a"/>
        <path d="M16 39 q11 6 22 0 v4 q-11 6 -22 0 Z" fill="#B89146"/><path d="M33 42 l4 10 -4 1 -3 -10 Z" fill="#a17c35"/>
        <circle cx="27" cy="52" r="1.6" fill="#0f0f0f"/><circle cx="27" cy="59" r="1.6" fill="#0f0f0f"/><circle cx="27" cy="66" r="1.6" fill="#0f0f0f"/>
        <path d="M10 52 L-2 44 M44 52 L56 43" stroke="#5c4127" stroke-width="2" stroke-linecap="round"/>
      </svg>`);
    const cv = hero.querySelector('.xsnow');
    if (cv && !reduce) {
      const ctx = cv.getContext('2d'); let W, H, flakes = [], on = true;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const size = () => {
        W = hero.clientWidth; H = hero.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const n = Math.round(W * H / (W < 700 ? 9000 : 7000));
        flakes = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 0.5 + Math.random() * 2,
          v: 0.2 + Math.random() * 0.6, w: Math.random() * 6.28, o: 0.3 + Math.random() * 0.5, g: Math.random() < 0.18 }));
      };
      size(); addEventListener('resize', size);
      new IntersectionObserver((e) => { on = e[0].isIntersecting; }).observe(hero);
      const tick = () => {
        if (on && !document.hidden) {
          ctx.clearRect(0, 0, W, H);
          for (const f of flakes) {
            f.y += f.v; f.w += 0.011; f.x += Math.sin(f.w) * 0.3;
            if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
            ctx.globalAlpha = f.o; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283);
            ctx.fillStyle = f.g ? '#E3C27A' : '#fff'; ctx.fill(); // a few gold flakes among the white
          }
        }
        requestAnimationFrame(tick);
      };
      tick();
    }
  }

  // product cards: "Gift idea" tag on the first card of each grid
  document.querySelectorAll('.aspect-\\[4\\/3\\]').forEach((box, i, all) => {
    const grid = box.closest('.grid');
    if (grid && grid.querySelector('.aspect-\\[4\\/3\\]') === box) {
      box.style.position = 'relative';
      box.insertAdjacentHTML('afterbegin', '<span class="xgift">✦ Gift idea</span>');
    }
  });

  // footer greeting under the copyright line
  const copy = [...document.querySelectorAll('footer p')].find((p) => p.textContent.includes('All rights reserved'));
  if (copy) copy.insertAdjacentHTML('beforeend', '<span class="xfoot">✦ Merry Christmas and a bright New Year from Glo Concept ✦</span>');

  // snow bunnies in gold scarves hopping along the bottom of the screen
  if (!reduce) {
    const BUNNY = `<svg viewBox="0 0 64 50" aria-hidden="true">
      <g stroke="#cdbf9f" stroke-width="1.5" fill="#fff">
        <ellipse cx="17" cy="44" rx="9" ry="3.6"/>
        <circle cx="9" cy="30" r="5.5"/>
        <ellipse cx="41" cy="7" rx="3.6" ry="10" transform="rotate(-18 41 7)"/>
        <ellipse cx="27" cy="31" rx="17" ry="12.5"/>
        <ellipse cx="47" cy="6" rx="3.6" ry="10.5" transform="rotate(8 47 6)"/>
        <circle cx="45" cy="21" r="10"/>
        <ellipse cx="41" cy="43" rx="6.5" ry="3.2"/>
      </g>
      <ellipse cx="47" cy="7" rx="1.5" ry="6.5" transform="rotate(8 47 7)" fill="#f3cfc8"/>
      <circle cx="49" cy="19" r="1.7" fill="#0f0f0f"/><circle cx="49.6" cy="18.4" r=".5" fill="#fff"/>
      <circle cx="54.4" cy="22.5" r="1.5" fill="#e3a59c"/>
      <path d="M36 27 q9 6 17 1 v4 q-8 5 -17 -1 Z" fill="#B89146"/>
      <path class="scarf" d="M38 30 l-10 7 3 2 9 -6 Z" fill="#a17c35"/>
    </svg>`;
    const puff = (x, y) => {
      const p = document.createElement('i'); p.className = 'puff';
      p.style.left = x + 'px'; p.style.top = y + 'px';
      document.body.appendChild(p); setTimeout(() => p.remove(), 800);
    };
    const bunny = (dir, dur, sz) => {
      const el = document.createElement('div');
      el.className = 'bunny' + (dir < 0 ? ' left' : '');
      el.style.setProperty('--sz', sz);
      el.innerHTML = `<div class="bun-hop">${BUNNY}</div><i class="bun-shadow"></i>`;
      document.body.appendChild(el);
      const W = innerWidth, w = 60 * sz;
      const from = dir > 0 ? -w - 10 : W + 10, to = dir > 0 ? W + 10 : -w - 10;
      const anim = el.animate([{ transform: `translateX(${from}px)` }, { transform: `translateX(${to}px)` }], { duration: dur, easing: 'linear' });
      const iv = setInterval(() => { const r = el.getBoundingClientRect(); puff(r.left + (dir > 0 ? r.width * 0.25 : r.width * 0.75), r.bottom - 6); }, 520);
      anim.onfinish = () => { clearInterval(iv); el.remove(); };
    };
    const run = () => {
      if (!document.hidden) {
        const n = Math.random() < 0.35 ? (Math.random() < 0.5 ? 2 : 3) : 1;
        const dir = Math.random() < 0.5 ? 1 : -1;
        const dur = (innerWidth < 700 ? 4200 : 6500) + Math.random() * 2500;
        for (let k = 0; k < n; k++) {
          const sz = (k === 0 ? 1 : 0.7 + Math.random() * 0.2) * (innerWidth < 700 ? 0.8 : 1);
          setTimeout(() => bunny(dir, dur * (k ? 0.92 : 1), sz), k * (380 + Math.random() * 320));
        }
      }
      setTimeout(run, 9000 + Math.random() * 12000);
    };
    setTimeout(run, 4000);
  }
})();
