// AY ALLFUN STUDIO prototype, second design. Hash routes: #home, #bhajan, #gaming, #top10,
// #shorts, #apps, #search, #about, #watch-<slug>, #short-<slug>.
// Data: videos.js. Icons: icons.js. Every value from the data is escaped before use.
{
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const main = $('#main');
  const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const icon = n => `<svg viewBox="0 0 256 256" aria-hidden="true"><path d="${ICONS[n]}"/></svg>`;

  // YouTube's player only loads when the site is opened directly. Inside a sandboxed
  // preview frame it is blocked, so there we link out to YouTube instead.
  const canPlay = window.top === window.self && location.protocol.startsWith('http');

  const CATS = {
    bhajan: { name: 'Bhajan', title: 'Bhajan', lead: 'Devotional music for a peaceful start to the day.', door: 'Devotional music' },
    gaming: { name: 'Gaming', title: 'Gaming', lead: 'Pokémon GO shinies, raids and perfect catches.', door: 'Pokémon GO Shorts' },
    top10: { name: 'Top 10', title: 'Top 10', lead: 'The classic AY ALLFUN countdowns, from 2016 to 2018.', door: 'The classic countdowns' },
  };
  const SUB = {
    studio: 'https://www.youtube.com/@AYALLFUNSTUDIO',
    allfun: 'https://www.youtube.com/@AYALLFUN',
  };
  const CHAN = { studio: 'AY ALLFUN STUDIO', allfun: 'AY ALLFUN' };

  // AY ALLFUN STUDIO™ Apps & Games
  const APPS = [
    {
      name: 'AY Music Visualizer',
      tag: 'Live',
      cat: 'Web App',
      desc: 'Offline WebCodecs music video exporter with 26 presets and manual lyrics sync.',
      url: 'https://ay-music-visualizer.vercel.app',
      cta: 'Open App',
      color: '#d946ef',
    },
    {
      name: 'AY Audio Studio',
      tag: 'Live',
      cat: 'Audio Tool',
      desc: 'Browser-based audio editing, effects and sound mixing studio.',
      url: 'https://ay-allfun-studio.cloud.run',
      cta: 'Open App',
      color: '#06b6d4',
    },
    {
      name: 'AY Stickman Castle War',
      tag: 'Coming soon',
      cat: 'Strategy Game',
      desc: 'Train your army, defend your tower and defeat the enemy castle.',
      url: '',
      cta: 'In Development',
      color: '#f59e0b',
    },
    {
      name: 'AY Play Arena',
      tag: 'Coming soon',
      cat: 'Gaming Hub',
      desc: 'Mini-games, arcade challenges and fun web experiments in one place.',
      url: '',
      cta: 'Coming soon',
      color: '#10b981',
    },
  ];

  // Official featured AY ALLFUN STUDIO YouTube videos (lazy-loaded thumbnails -> embed iframe on play)
  const OFFICIAL_VIDEOS = [
    {
      id: 'sKf_4yIJnK0',
      badge: 'Full Video',
      title: '❤️ प्रेम से राधे राधे बोलो 🙏 | दिल छू लेने वाला राधा-कृष्ण भजन 🌸 | श्याम मिलेंगे तुमको',
      url: 'https://youtu.be/sKf_4yIJnK0',
    },
    {
      id: 'HROmPvpUxD4',
      badge: 'Short',
      title: '❤️ प्रेम से राधे राधे बोलो 🙏 | राधा-कृष्ण भजन Short 🌸',
      url: 'https://youtube.com/shorts/HROmPvpUxD4',
    },
    {
      id: 'nM_E26o8aQg',
      badge: 'Short',
      title: 'राम मिले अयोध्या में 🙏 | Ram Bhajan | AY ALLFUN STUDIO',
      url: 'https://youtube.com/shorts/nM_E26o8aQg',
    },
  ];

  const appCards = () => `<div class="apps-scroll-pad" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px;margin-top:20px">${APPS.map(a => `
    <div style="border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:20px;background:rgba(255,255,255,.04);display:flex;flex-direction:column;justify-content:space-between;gap:14px">
      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px">
          <span style="font-size:11px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:${esc(a.color)}">${esc(a.cat)}</span>
          <span style="font-size:11px;padding:3px 9px;border-radius:999px;border:1px solid rgba(255,255,255,.18);color:#e4e4e7">${esc(a.tag)}</span>
        </div>
        <h3 class="t-s" style="margin:0 0 6px">${esc(a.name)}</h3>
        <p class="sub" style="margin:0;font-size:14px;line-height:1.55">${esc(a.desc)}</p>
      </div>
      <div>${a.url ? `<a class="pill small" href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.cta)}</a>` : `<button type="button" class="pill glass small is-disabled" disabled aria-disabled="true">${esc(a.cta)}</button>`}</div>
    </div>`).join('')}</div>`;

  const ytShowcase = () => `<section class="sec yt-showcase" aria-label="Official YouTube Videos"><div class="in"><h2 class="t-l">Official YouTube Videos</h2><p class="sub">Featured bhajans, Shorts, and releases from @AYALLFUNSTUDIO.</p>
    <div class="yt-grid">${OFFICIAL_VIDEOS.map(v => `
      <article class="yt-card">
        <button type="button" class="yt-media" data-yt-play="${esc(v.id)}" data-yt-title="${esc(v.title)}" data-yt-url="${esc(v.url)}" aria-label="Play ${esc(v.title)}">
          <img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="${esc(v.title)}" loading="lazy" decoding="async">
          <span class="yt-badge">${esc(v.badge)}</span>
          <span class="yt-play" aria-hidden="true">${icon('play')}</span>
        </button>
        <div class="yt-body">
          <h3 class="yt-title" lang="hi">${esc(v.title)}</h3>
          <a class="yt-watch-btn" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">${icon('yt')}Watch on YouTube</a>
        </div>
      </article>`).join('')}</div></div></section>`;

  const by = cat => VIDEOS.filter(v => v.cat === cat);
  const top = list => [...list].sort((a, b) => (b.views || 0) - (a.views || 0));
  const fresh = list => [...list].sort((a, b) => b.date.localeCompare(a.date));
  const extra = v => v.g.includes('Extras');
  const seen = v => v.views == null ? '' : v.views < 1000 ? `${v.views} views` : `${(v.views / 1000).toFixed(1).replace('.0', '')}K views`;
  const len = v => `${Math.floor(v.sec / 60)}:${String(v.sec % 60).padStart(2, '0')}`;
  const day = v => { const [y, m, d] = v.date.split('-'); return new Date(+y, m - 1, +d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }); };
  const url = v => v.short ? `https://www.youtube.com/shorts/${v.id}` : `https://www.youtube.com/watch?v=${v.id}`;
  const clip = v => v.short && v.cat === 'gaming';
  const href = v => clip(v) ? `#short-${v.slug}` : `#watch-${v.slug}`;
  const lang = v => v.cat === 'bhajan' ? ' lang="hi"' : '';
  const wa = v => `https://wa.me/?text=${encodeURIComponent(`${v.t} ${url(v)}`)}`;

  // window.IMG holds bundled pictures in the shared preview; otherwise each is its own file.
  const key = v => clip(v) ? v.id : `p-${v.id}`;
  const src = k => window.IMG ? IMG[k] || BLANK : `img/${k}.webp`;
  const pic = (v, eager) => `<img data-v="${esc(key(v))}" src="${esc(src(key(v)))}" alt="" ${clip(v) ? 'width="420" height="747"' : 'width="540" height="720"'} ${eager ? '' : 'loading="lazy"'} decoding="async">`;

  const poster = (v, note = seen(v)) => `<a class="poster" href="${href(v)}" style="--t:${esc(v.tint)}"><div class="art">${pic(v)}<span class="cap"${lang(v)}>${esc(v.t)}</span></div>${note ? `<span class="seen">${note}</span>` : ''}</a>`;
  const short = v => `<a class="short" href="${href(v)}" style="--t:${esc(v.tint)}"><div class="art">${pic(v)}</div><span class="name">${esc(v.t)}</span><span class="seen">${seen(v)}</span></a>`;
  const card = v => clip(v) ? short(v) : poster(v);
  const embed = (v, auto) => `<iframe src="https://www.youtube-nocookie.com/embed/${esc(v.id)}?rel=0&playsinline=1${auto ? '&autoplay=1' : ''}" title="${esc(v.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  const more = (to, text) => `<a class="more" href="${to}">${text}${icon('right')}</a>`;
  const arrows = what => `<div class="arrows"><button type="button" class="round" data-shelf="-1" aria-label="Previous ${what}" disabled>${icon('left')}</button><button type="button" class="round" data-shelf="1" aria-label="Next ${what}">${icon('right')}</button></div>`;

  // The two lists that open the home page. They are kept apart on purpose:
  // Latest goes by date, Popular goes by views, across all three channels.
  const newest = () => fresh(VIDEOS.filter(v => !extra(v))).slice(0, 10);
  const popular = () => top(VIDEOS.filter(v => !extra(v))).slice(0, 10);
  const added = v => { const [y, m, d] = v.date.split('-'); return new Date(+y, m - 1, +d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); };

  /* ---------- Pages ---------- */

  const home = () => {
    const b = by('bhajan')[0], find = s => VIDEOS.find(v => v.slug === s);
    return `
    <section class="hero">
      <picture><source media="(min-width: 834px)" srcset="img/hero-wide.webp"><img src="img/hero-tall.webp" alt="Shri Ram and Sita Mata in front of the Ram Mandir in Ayodhya" fetchpriority="high"></picture>
      <div class="hero-in"><h1 class="t-xl" lang="hi">${esc(b.t)}</h1><p class="sub">A new Ram bhajan from AY ALLFUN STUDIO.</p>
        <div class="row"><a class="pill" href="${href(b)}">${icon('play')}Play</a><a class="pill glass" href="${esc(wa(b))}" target="_blank" rel="noopener">${icon('wa')}Share</a></div></div>
    </section>

    <section class="sec latest"><div class="in"><h2 class="t-l">Latest videos</h2><p class="sub">Just added, from all three channels.</p></div>
      <div class="shelf" tabindex="0" role="region" aria-label="Latest videos">${newest().map(v => poster(v, added(v))).join('')}</div>
      <div class="in foot"><span></span>${arrows('latest videos')}</div></section>

    <section class="sec popular"><div class="in"><h2 class="t-l">Popular</h2><p class="sub">The ten videos you have watched the most.</p></div>
      <ol class="shelf chart" tabindex="0" aria-label="Popular videos">${popular().map((v, i) => `<li><span class="num">${i + 1}</span>${poster(v)}</li>`).join('')}</ol>
      <div class="in foot"><span></span>${arrows('popular videos')}</div></section>

    <section class="sec apps"><div class="in"><h2 class="t-l">Apps & Games</h2><p class="sub">Tools, visualizers and games built by AY ALLFUN STUDIO™.</p>${appCards()}</div></section>

    ${ytShowcase()}

    <section class="doors" aria-label="Categories">${Object.entries(CATS).map(([k, c]) => `<a class="door" href="#${k}"><img src="img/t-${k}.webp" alt="" decoding="async"><div class="door-t"><h2 class="t-m">${c.name}</h2><p class="sub">${c.door}</p><span class="pill glass">Explore</span></div></a>`).join('')}</section>

    <section class="sec"><div class="in"><h2 class="t-l">More Shorts</h2><p class="sub">Shinies, raids and lucky catches from AY ALLFUN.</p></div>
      <div class="shelf" tabindex="0" role="region" aria-label="More Shorts">${top(by('gaming').filter(v => v.short && !popular().includes(v) && !newest().includes(v))).slice(0, 14).map(short).join('')}</div>
      <div class="in foot">${more('#shorts', 'Watch the Shorts feed')}${arrows('Shorts')}</div></section>`;
  };

  const appsPage = () => `<section class="page"><div class="in"><h1 class="t-l">Apps & Games</h1><p class="sub" style="margin-top:10px;max-width:34em">Tools, music visualizers and web games from AY ALLFUN STUDIO™.</p>${appCards()}</div>${ytShowcase()}</section>`;

  const state = {}; // remembered filter, sort and page size for each category
  const library = c => {
    const s = state[c] ||= { tag: 'All', sort: c === 'top10' ? 'top' : 'new', n: 30 }, all = by(c), last = t => /^(More|Extras)$/.test(t);
    const tags = ['All', ...[...new Set(all.flatMap(v => v.g))].sort((a, b) => last(a) - last(b))];
    let list = all.filter(v => s.tag === 'All' || v.g.includes(s.tag));
    list = s.sort === 'new' ? fresh(list) : top(list);
    return `<div class="chips" role="group" aria-label="Filter">${tags.map(t => `<button type="button" data-tag="${esc(t)}" aria-pressed="${t === s.tag}">${esc(t)}</button>`).join('')}</div>
      <div class="bar"><span>${list.length} ${list.length === 1 ? 'video' : 'videos'}</span><label><span class="sr">Sort by</span><select id="sort"><option value="new"${s.sort === 'new' ? ' selected' : ''}>Newest first</option><option value="top"${s.sort === 'top' ? ' selected' : ''}>Most watched</option></select></label></div>
      <div class="grid${c === 'gaming' ? ' clips' : ''}">${list.slice(0, s.n).map(card).join('')}</div>
      ${list.length > s.n ? '<div class="center"><button type="button" class="pill glass" data-more>Show more</button></div>' : ''}`;
  };
  const category = c => {
    const [wide, tall] = c === 'bhajan' ? ['hero-wide', 'hero-tall'] : [`w-${c}`, c === 'gaming' ? 't-gaming' : `w-${c}`];
    const art = `<picture><source media="(min-width: 834px)" srcset="img/${wide}.webp"><img src="img/${tall}.webp" alt="" fetchpriority="high" style="object-position:50% 12%"></picture>`;
    const b = by('bhajan')[0];
    return `<section class="top">${art}<div class="in"><h1 class="t-xl">${CATS[c].title}</h1><p class="sub">${CATS[c].lead}</p>
        ${c === 'gaming' ? `<div class="row"><a class="pill" href="#shorts">${icon('play')}Play Shorts</a></div>` : c === 'bhajan' ? `<div class="row"><a class="pill" href="${href(b)}">${icon('play')}Play</a></div>` : ''}</div></section>
      <section class="lib"><div class="in">${c === 'bhajan' ? `<a class="track" href="${href(b)}" style="margin-top:20px">${pic(b)}<span><span class="t-s" lang="hi" style="display:block">${esc(b.t)}</span><span class="seen">Ram bhajan, ${len(b)}</span></span><span class="round">${icon('play')}</span></a>
        <p class="quiet">More bhajans are on the way. Each new release will appear here.</p><div class="row" style="margin-top:22px"><a class="pill glass" href="${SUB.studio}?sub_confirmation=1" target="_blank" rel="noopener">${icon('yt')}Subscribe on YouTube</a></div>` : `<div id="lib">${library(c)}</div>`}</div></section>`;
  };

  const watch = v => {
    const play = canPlay && v.embed;
    const why = v.age ? 'Age-restricted. Plays on YouTube.' : !v.embed ? 'Plays on YouTube.' : 'This preview opens videos on YouTube. On the real site they play right here.';
    const rel = top(by(v.cat).filter(x => x !== v && !extra(x))).sort((a, b) => b.g.some(g => v.g.includes(g)) - a.g.some(g => v.g.includes(g))).slice(0, 10);
    if (rel.length < 5) rel.push(...top(VIDEOS.filter(x => x.cat !== v.cat && !clip(x) && !extra(x))).slice(0, 8 - rel.length)); const bh = v.cat === 'bhajan';
    const left = `${v.d ? `<h2 class="t-s">About</h2><p class="body"${lang(v)}>${esc(v.d)}</p>` : ''}
      ${bh ? '<h2 class="t-s">Lyrics</h2><p class="body">Prototype note: Hindi and Roman lyrics go here once the studio confirms it owns them.</p>' : ''}`;
    return `<section class="watch"><div class="amb" data-bg="${esc(key(v))}" style="background-image:url(${esc(src(key(v)))})"></div><div class="in">
        <div class="player${v.short ? ' tall' : ''}">${play ? embed(v) : `<div class="still">${pic(v, true)}${pic(v, true)}<a class="big" href="${esc(url(v))}" target="_blank" rel="noopener" aria-label="Play on YouTube">${icon('play')}</a></div>`}</div>
        ${play ? '' : `<p class="note">${why}</p>`}
        <div class="head"><h1 class="t-m"${lang(v)}>${esc(v.t)}</h1><p class="sub">${CHAN[v.ch]}</p>
          <div class="row"><a class="pill" href="${esc(wa(v))}" target="_blank" rel="noopener">${icon('wa')}Share</a><button type="button" class="pill glass" data-copy="${esc(url(v))}">${icon('link')}Copy link</button></div></div>
        <div class="cols"><div>${left.trim() || `<h2 class="t-s">About</h2><p class="body">${esc(v.t)}, from ${CHAN[v.ch]}.</p>`}</div>
          <div><h2 class="t-s">Details</h2><dl class="spec"><div><dt>Published</dt><dd>${day(v)}</dd></div><div><dt>Length</dt><dd>${len(v)}</dd></div>${seen(v) ? `<div><dt>Views</dt><dd>${v.views.toLocaleString('en-IN')}</dd></div>` : ''}<div><dt>Channel</dt><dd><a href="${SUB[v.ch]}?sub_confirmation=1" target="_blank" rel="noopener" style="text-decoration:underline;text-underline-offset:3px">Subscribe</a></dd></div></dl></div></div>
      </div></section>
      <section class="rel"><div class="in"><h2 class="t-m">Watch next</h2></div><div class="shelf" tabindex="0" role="region" aria-label="Watch next">${rel.map(x => clip(x) ? short(x) : poster(x, '')).join('')}</div><div class="in foot"><span></span>${arrows('videos')}</div></section>`;
  };

  let feedList = [];
  const still = (v, i) => `${pic(v, i < 2)}${canPlay && v.embed ? `<button type="button" class="big" data-play="${i}" aria-label="Play ${esc(v.t)}">${icon('play')}</button>` : `<a class="big" href="${esc(url(v))}" target="_blank" rel="noopener" aria-label="Play ${esc(v.t)} on YouTube">${icon('play')}</a>`}`;
  const shorts = start => {
    feedList = top(by('gaming').filter(v => v.short));
    if (start) feedList = [start, ...feedList.filter(v => v !== start)];
    return `<section class="feedwrap"><h1 class="sr">Shorts</h1>
      <div class="feed" tabindex="0" role="region" aria-label="Shorts, swipe up for the next one">${feedList.map((v, i) => `<article data-i="${i}"><div class="stage">${still(v, i)}</div>
        <div class="meta"><div><span class="name">${esc(v.t)}</span><span class="seen">${seen(v)}</span></div><a class="round" href="${esc(wa(v))}" target="_blank" rel="noopener" aria-label="Share ${esc(v.t)} on WhatsApp">${icon('share')}</a></div></article>`).join('')}</div>
      <div class="fnav"><button type="button" class="round" data-step="-1" aria-label="Previous Short">${icon('up')}</button><button type="button" class="round" data-step="1" aria-label="Next Short">${icon('down')}</button></div></section>`;
  };

  let term = '';
  const results = () => {
    const q = term.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const hit = v => { const s = `${v.t} ${v.slug} ${v.g} ${CATS[v.cat].title} ${v.d}`.toLowerCase(); return q.every(w => s.includes(w)); };
    const list = q.length ? top(VIDEOS.filter(hit)) : top(VIDEOS.filter(v => !clip(v) && !extra(v))).slice(0, 10);
    const a = list.filter(v => !clip(v)), b = list.filter(clip);
    const head = !q.length ? 'Popular' : list.length ? `${list.length} ${list.length === 1 ? 'result' : 'results'}` : 'No results';
    return `<h2 class="t-s" style="margin-bottom:18px">${head}</h2>${q.length && !list.length ? '<p class="quiet">Try a shorter word, such as shiny, raid, chicken or DJ.</p>' : ''}
      ${a.length ? `<div class="grid">${a.map(card).join('')}</div>` : ''}${b.length ? `<div class="grid"${a.length ? ' style="margin-top:44px"' : ''}>${b.slice(0, 40).map(card).join('')}</div>` : ''}`;
  };
  const search = () => `<section class="page"><div class="in"><h1 class="t-l">Search</h1>
    <div class="sbox">${icon('search')}<label class="sr" for="q">Search all videos</label><input id="q" type="search" placeholder="Shiny, raid, chicken, DJ" value="${esc(term)}" autocomplete="off"></div>
    <div id="res">${results()}</div></div></section>`;
  const NETS = [['studio', 'Bhajans, music and studio projects.'], ['allfun', 'Gaming Shorts and Top 10s.']];
  const about = () => `<section class="page"><div class="in"><h1 class="t-l">One studio.<br>Two channels.</h1><p class="sub" style="margin-top:14px;max-width:32em">AY ALLFUN STUDIO is the home of all our channels: devotional music, gaming and countdowns.</p>
    <div class="nets">${NETS.map(([c, d]) => `<div class="net"><img src="img/ch-${c}.webp" alt="" width="240" height="240"><h2 class="t-s">${CHAN[c]}</h2><p>${d}</p><a class="pill glass" href="${SUB[c]}" target="_blank" rel="noopener">${icon('yt')}Visit channel</a></div>`).join('')}</div></div></section>`;

  /* ---------- Shell ---------- */

  const items = [['home', 'Home'], ...Object.entries(CATS).map(([k, c]) => [k, c.name])];
  $('.tabs').innerHTML = items.map(([k, n]) => `<a href="#${k}">${icon(k)}${n}</a>`).join('');
  $('.links').innerHTML = [...items, ['shorts', 'Shorts'], ['apps', 'Apps'], ['about', 'About']].map(([k, n]) => `<a href="#${k}">${n}</a>`).join('');
  $('.nav .round').innerHTML = icon('search');
  $('#foot').innerHTML = `<div class="in"><div><h2 class="t-m">Work with us</h2><p class="sub">For business and collaborations.</p><a class="mail" href="mailto:ayallfunstudio@gmail.com">ayallfunstudio@gmail.com</a></div>
    <div class="fl"><a href="#apps">Apps</a><a href="#about">About</a><a href="#shorts">Shorts</a><a href="/privacy-policy">Privacy Policy</a><a href="/terms">Terms</a><a href="/refund-policy">Refund Policy</a><a href="/contact">Contact</a>${NETS.map(([c]) => `<a href="${SUB[c]}" target="_blank" rel="noopener">${CHAN[c]}</a>`).join('')}</div>
    <p class="fine">© 2026 AY ALLFUN STUDIO™. Titles, dates and view counts are from YouTube, 23 December 2026.</p></div>`;

  let timer;
  const say = t => { $('#say').textContent = t; clearTimeout(timer); timer = setTimeout(() => $('#say').textContent = '', 2200); };

  const spots = {}; // scroll position of each history entry, restored on Back
  let now = null, spot = null;

  function show() {
    const h = decodeURIComponent(location.hash.slice(1)) || 'home';
    if (h === 'main') { main.focus(); return; }
    if (spot) spots[spot] = scrollY;
    const m = h.match(/^(watch|short)-(.+)$/), v = m && VIDEOS.find(x => x.slug === m[2]);
    let html, tab = h, title, feed = h === 'shorts';
    if (v) { feed = m[1] === 'short' && clip(v); html = feed ? shorts(v) : watch(v); tab = v.cat; title = v.t; }
    else if (CATS[h]) { html = category(h); title = CATS[h].title; }
    else if (h === 'shorts') { html = shorts(); title = 'Shorts'; }
    else if (h === 'apps') { html = appsPage(); title = 'Apps & Games'; }
    else if (h === 'search') { html = search(); title = 'Search'; }
    else if (h === 'about') { html = about(); title = 'About'; }
    else { html = home(); tab = 'home'; }
    main.innerHTML = html;
    $('#foot').hidden = feed;
    document.title = title ? `${title} | AY ALLFUN STUDIO` : 'AY ALLFUN STUDIO';
    for (const a of $$('.tabs a, .links a')) {
      const want = feed ? (a.closest('.tabs') ? 'gaming' : 'shorts') : tab;
      a.hash.slice(1) === want ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    }
    const first = now === null;
    now = h;
    // An entry already marked in history is a Back or Forward; anything else is a new visit.
    spot = history.state?.key;
    const y = spot ? spots[spot] || 0 : 0;
    if (!spot) { spot = `p${Date.now()}`; try { history.replaceState({ key: spot }, ''); } catch { /* preview frames may refuse */ } }
    scrollTo({ top: y, behavior: 'instant' });
    glass();
    if (!first) main.focus({ preventScroll: true });
    if (h === 'search' && matchMedia('(pointer: fine)').matches) $('#q').focus({ preventScroll: true });
    $$('.shelf').forEach(s => { const n = s.nextElementSibling; if (n && $('.arrows', n)) s.addEventListener('scroll', () => ends(s), { passive: true }); });
    if (feed) watchFeed();
  }

  const glass = () => $('.nav').classList.toggle('solid', scrollY > 24);
  addEventListener('scroll', glass, { passive: true });
  const ends = s => { const [a, b] = $$('.arrows button', s.nextElementSibling); a.disabled = s.scrollLeft < 8; b.disabled = s.scrollLeft > s.scrollWidth - s.clientWidth - 8; };

  // Stop a Short when it is swiped away, by putting its picture back.
  let feedObs;
  function watchFeed() {
    feedObs?.disconnect();
    feedObs = new IntersectionObserver(es => es.forEach(e => {
      const i = +e.target.dataset.i;
      if (e.isIntersecting && !$('.glow', e.target) && matchMedia('(min-width: 834px)').matches) e.target.insertAdjacentHTML('afterbegin', `<div class="glow" style="background-image:url(${esc(src(key(feedList[i])))})"></div>`);
      if (!e.isIntersecting) { $('.glow', e.target)?.remove(); if ($('iframe', e.target)) $('.stage', e.target).innerHTML = still(feedList[i], i); }
    }), { root: $('.feed'), threshold: .1 });
    $$('.feed article').forEach(a => feedObs.observe(a));
  }

  const redraw = sel => { const x = $('.chips').scrollLeft; $('#lib').innerHTML = library(now); $('.chips').scrollLeft = x; $(sel)?.focus({ preventScroll: true }); };

  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset, behavior = calm ? 'auto' : 'smooth';
    if (d.tag) { Object.assign(state[now], { tag: d.tag, n: 30 }); redraw(`[data-tag="${CSS.escape(d.tag)}"]`); }
    else if ('more' in d) { const n = state[now].n; state[now].n += 30; redraw(); $$('.grid a')[n]?.focus({ preventScroll: true }); }
    else if (d.shelf) { const s = b.closest('.foot').previousElementSibling; s.scrollBy({ left: d.shelf * s.clientWidth * .75, behavior }); }
    else if (d.step) { const f = $('.feed'); f.scrollBy({ top: d.step * f.clientHeight, behavior }); }
    else if (d.play) b.parentElement.innerHTML = embed(feedList[d.play], true);
    else if (d.ytPlay) {
      if (!canPlay && d.ytUrl) { window.open(d.ytUrl, '_blank', 'noopener,noreferrer'); return; }
      b.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${esc(d.ytPlay)}?rel=0&playsinline=1&autoplay=1" title="${esc(d.ytTitle || 'YouTube Video')}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    }
    else if (d.copy) navigator.clipboard.writeText(d.copy).then(() => say('Link copied'), () => say('Could not copy the link'));
  });
  document.addEventListener('change', e => { if (e.target.id === 'sort') { Object.assign(state[now], { sort: e.target.value, n: 30 }); redraw('#sort'); } });
  document.addEventListener('input', e => { if (e.target.id === 'q') { term = e.target.value; $('#res').innerHTML = results(); } });

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  addEventListener('hashchange', () => { main.classList.add('turn'); show(); });
  show();
}
