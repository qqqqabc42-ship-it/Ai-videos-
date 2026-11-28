{
const D = window.SITE_DATA;
const UI = {
  ar: {
    brand: "شورت وفانلة وكورة", nav_home: "الرئيسية", nav_matches: "المباريات", nav_news: "الأخبار",
    nav_tables: "الترتيب", nav_transfers: "الانتقالات", nav_videos: "فيديو", breaking: "عاجل",
    matches_title: "مباريات", yesterday: "أمس", today: "اليوم", tomorrow: "غدًا", no_matches: "لا توجد مباريات في هذا اليوم.",
    live: "مباشر", ft: "انتهت", soon: "لم تبدأ", latest: "آخر الأخبار", table_title: "جدول الترتيب",
    scorers: "الهدافين", goals: "هدف", transfers_title: "سوق الانتقالات", videos_title: "فيديوهات",
    done: "تمت", talks: "مفاوضات", rumor: "شائعة", read_more: "اقرأ المزيد", back: "→ الرجوع للرئيسية",
    related: "أخبار ذات صلة", not_found: "الخبر غير موجود.",
    th: ["#", "الفريق", "لعب", "ف", "ت", "خ", "+/-", "نقاط"],
    about: "صفحة كورة مصرية بنكهة الشارع: أخبار الأهلي والزمالك والدوري المصري والكورة العالمية، أول بأول وبالعربي والإنجليزي.",
    follow: "تابعنا", sections: "الأقسام", demo: "المحتوى المعروض حاليًا تجريبي", other: "English"
  },
  en: {
    brand: "Short W Fanella W Kora", nav_home: "Home", nav_matches: "Matches", nav_news: "News",
    nav_tables: "Tables", nav_transfers: "Transfers", nav_videos: "Videos", breaking: "Breaking",
    matches_title: "Matches", yesterday: "Yesterday", today: "Today", tomorrow: "Tomorrow", no_matches: "No matches on this day.",
    live: "Live", ft: "FT", soon: "Upcoming", latest: "Latest news", table_title: "League table",
    scorers: "Top scorers", goals: "goals", transfers_title: "Transfer market", videos_title: "Videos",
    done: "Done deal", talks: "In talks", rumor: "Rumour", read_more: "Read more", back: "← Back to home",
    related: "Related stories", not_found: "Story not found.",
    th: ["#", "Team", "P", "W", "D", "L", "GD", "Pts"],
    about: "Egyptian football with a street-level voice: Al Ahly, Zamalek, the Egyptian League and world football, as it happens, in Arabic and English.",
    follow: "Follow us", sections: "Sections", demo: "Content shown is sample content", other: "عربي"
  }
};

let lang = "ar", day = 0, cat = "all", league = D.tables[0].id, uid = 0;
try { lang = localStorage.getItem("sfk-lang") || "ar"; } catch (e) {}
if (!UI[lang]) lang = "ar";

const $ = id => document.getElementById(id);
const t = k => UI[lang][k];
const L = o => o ? o[lang] : "";
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const team = k => D.teams[k] || { ar: k, en: k, c: "#888", c2: "#fff" };
const catName = id => L(D.categories.find(c => c.id === id));

/* ---------- generated artwork: a kit, ball or cup on a striped pitch ---------- */
function art(a) {
  const T = team(a.team), id = "a" + (uid++), c1 = T.c, c2 = T.c2;
  let stripes = "";
  for (let i = 0; i < 10; i += 2) stripes += `<rect x="${i * 40}" y="0" width="40" height="250" fill="#fff" opacity=".05"/>`;
  const ground = `
    <defs>
      <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c5a2c"/><stop offset="1" stop-color="#06301a"/></linearGradient>
      <radialGradient id="${id}l" cx=".5" cy=".35" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="400" height="250" fill="url(#${id}g)"/>${stripes}
    <path d="M250 0H400V250H330Z" fill="${c1}" opacity=".55"/>
    <path d="M290 0H310L400 160V200Z" fill="${c2}" opacity=".35"/>
    <g fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="2"><circle cx="200" cy="125" r="62"/><line x1="200" y1="0" x2="200" y2="250"/></g>
    <rect width="400" height="250" fill="url(#${id}l)"/>
    <ellipse cx="200" cy="212" rx="86" ry="12" fill="#000" opacity=".35"/>`;
  let subject = "";
  if (a.k === "jersey") {
    const shirt = "M14 32L30 18L42 12Q50 19 58 12L70 18L86 32L76 45L70 41V88H30V41L24 45Z";
    subject = `<g transform="translate(105 22) scale(1.9)">
      <clipPath id="${id}c"><path d="${shirt}"/></clipPath>
      <path d="${shirt}" fill="${c1}"/>
      <g clip-path="url(#${id}c)">
        <rect x="14" y="52" width="72" height="9" fill="${c2}" opacity="${c1.toLowerCase() === "#ffffff" ? 1 : 0}"/>
        <path d="M14 32L24 45L30 41V18Z M86 32L76 45L70 41V18Z" fill="#000" opacity=".12"/>
        <rect x="50" y="0" width="40" height="100" fill="#000" opacity=".1"/>
        <path d="M14 32L24 45L22 47L12 34Z M86 32L76 45L78 47L88 34Z" fill="${c2}"/>
      </g>
      <path d="M42 12Q50 22 58 12" fill="none" stroke="${c2}" stroke-width="3"/>
      <text x="50" y="${c1.toLowerCase() === "#ffffff" ? 47 : 66}" text-anchor="middle" font-family="Cairo,sans-serif" font-weight="900" font-size="${c1.toLowerCase() === "#ffffff" ? 16 : 24}" fill="${c2}">${esc(a.n || "")}</text>
      <path d="${shirt}" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="1"/>
    </g>`;
  } else if (a.k === "ball") {
    let patches = "";
    for (let i = 0; i < 5; i++) {
      const ang = (i * 72 - 90) * Math.PI / 180, x = 200 + Math.cos(ang) * 64, y = 120 + Math.sin(ang) * 64;
      patches += `<line x1="${200 + Math.cos(ang) * 22}" y1="${120 + Math.sin(ang) * 22}" x2="${x}" y2="${y}" stroke="#111" stroke-width="3"/>
        <circle cx="${x}" cy="${y}" r="17" fill="#111"/>`;
    }
    subject = `<circle cx="200" cy="120" r="92" fill="${c1}" opacity=".35"/>
      <clipPath id="${id}b"><circle cx="200" cy="120" r="70"/></clipPath>
      <circle cx="200" cy="120" r="70" fill="#fff"/>
      <g clip-path="url(#${id}b)">${patches}
        <path d="M200 98L221 113L213 138H187L179 113Z" fill="#111"/>
        <path d="M200 50A70 70 0 0 1 200 190A90 90 0 0 0 200 50Z" fill="#000" opacity=".14"/>
      </g>
      <circle cx="176" cy="92" r="12" fill="#fff" opacity=".6"/>`;
  } else {
    subject = `<g>
      <path d="M150 52H250V70Q250 132 200 142Q150 132 150 70Z" fill="#f4c430"/>
      <path d="M200 52H250V70Q250 132 200 142Z" fill="#c9971a"/>
      <path d="M150 64Q118 64 120 90Q122 112 156 116" fill="none" stroke="#f4c430" stroke-width="9"/>
      <path d="M250 64Q282 64 280 90Q278 112 244 116" fill="none" stroke="#c9971a" stroke-width="9"/>
      <rect x="190" y="140" width="20" height="30" fill="#c9971a"/>
      <rect x="164" y="168" width="72" height="16" rx="3" fill="#f4c430"/>
      <rect x="156" y="184" width="88" height="22" rx="3" fill="${c1}"/>
      <rect x="156" y="192" width="88" height="5" fill="${c2}"/>
      <path d="M166 60Q164 96 178 120" stroke="#fff" stroke-opacity=".55" stroke-width="5" fill="none" stroke-linecap="round"/>
    </g>`;
  }
  return `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ground}${subject}</svg>`;
}

const badge = k => {
  const T = team(k), name = L(T).replace(/^(ال|منتخب )/, "");
  return `<span class="badge" style="background:${T.c};color:${T.c2}">${esc(name.charAt(0))}</span>`;
};
const dot = k => `<span class="dot" style="background:${team(k).c}"></span>`;

/* ---------- renderers ---------- */
function i18n() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  $("langBtn").textContent = t("other");
  document.title = t("brand");
}

function ticker() {
  const items = D.news.map(n => `<a href="#article-${n.id}">${esc(L(n.title))}</a>`).join("");
  $("ticker").innerHTML = items + items;
}

function tabs(el, list, cur, onPick) {
  el.innerHTML = list.map(x => `<button type="button" data-v="${esc(x.v)}" class="${String(x.v) === String(cur) ? "on" : ""}">${esc(x.label)}</button>`).join("");
  el.onclick = e => { const b = e.target.closest("button"); if (b) onPick(b.dataset.v); };
}

function matches() {
  tabs($("dayTabs"), [{ v: -1, label: t("yesterday") }, { v: 0, label: t("today") }, { v: 1, label: t("tomorrow") }], day, v => { day = +v; matches(); });
  const list = D.matches.filter(m => m.day === day);
  $("matchRow").innerHTML = list.length ? list.map(m => {
    const played = m.hs !== null && m.hs !== undefined;
    const st = m.status === "live" ? `<span class="status live">${t("live")} ${esc(m.min || "")}</span>`
      : m.status === "ft" ? `<span class="status">${t("ft")}</span>` : `<span class="m-time">${esc(m.time || "")}</span>`;
    const row = (k, g, win) => `<div class="m-team ${win ? "win" : ""}">${badge(k)}<span>${esc(L(team(k)))}</span><span class="score">${played ? g : "–"}</span></div>`;
    return `<div class="match"><div class="m-top"><span>${esc(L(m.comp))}</span>${st}</div>
      ${row(m.home, m.hs, played && m.hs > m.as)}${row(m.away, m.as, played && m.as > m.hs)}</div>`;
  }).join("") : `<p class="empty">${t("no_matches")}</p>`;
}

const meta = n => `<div class="meta"><b>${esc(catName(n.cat))}</b><span>${esc(L(n.ago))}</span></div>`;
const card = n => `<a class="card" href="#article-${n.id}"><div class="art">${art(n.art)}</div>${meta(n)}<h3>${esc(L(n.title))}</h3><p>${esc(L(n.excerpt))}</p></a>`;

function heroIds() {
  const lead = D.news.find(n => n.featured) || D.news[0];
  return [lead, ...D.news.filter(n => n !== lead).slice(0, 4)];
}

function hero() {
  const [lead, ...side] = heroIds();
  $("hero").innerHTML = `<a class="lead" href="#article-${lead.id}"><div class="art">${art(lead.art)}</div>
      <div class="lead-text"><span class="chip">${esc(catName(lead.cat))}</span><h1>${esc(L(lead.title))}</h1><p>${esc(L(lead.excerpt))}</p></div></a>
    <div class="side-list">${side.map(n => `<a class="mini" href="#article-${n.id}"><div class="art">${art(n.art)}</div><div>${meta(n)}<h3>${esc(L(n.title))}</h3></div></a>`).join("")}</div>`;
}

function news() {
  tabs($("catTabs"), D.categories.map(c => ({ v: c.id, label: L(c) })), cat, v => { cat = v; news(); });
  const inHero = heroIds().map(n => n.id);
  const list = cat === "all" ? D.news.filter(n => !inHero.includes(n.id)) : D.news.filter(n => n.cat === cat);
  $("newsGrid").innerHTML = list.map(card).join("");
}

function table() {
  tabs($("leagueTabs"), D.tables.map(x => ({ v: x.id, label: L(x) })), league, v => { league = v; table(); });
  const tb = D.tables.find(x => x.id === league);
  $("leagueTable").innerHTML = `<thead><tr>${t("th").map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${
    tb.rows.map((r, i) => `<tr class="${i < 3 ? "q" : ""}"><td>${i + 1}</td><td><span class="team">${dot(r.team)}${esc(L(team(r.team)))}</span></td>
      <td>${r.p}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td><td><bdi dir="ltr">&#x200E;${r.gd > 0 ? "+" + r.gd : r.gd}&#x200E;</bdi></td><td class="pts">${r.pts}</td></tr>`).join("")
  }</tbody>`;
  $("scorers").innerHTML = D.scorers.map((s, i) => `<li><span class="n">${i + 1}</span><div><b>${esc(L(s.name))}</b><small>${esc(L(team(s.team)))}</small></div><span class="g">${s.g}<span>${t("goals")}</span></span></li>`).join("");
}

function transfers() {
  $("transferList").innerHTML = D.transfers.map(x => `<div class="tr">
    <div class="tr-who"><div><h3>${esc(L(x.who))}</h3><small>${esc(L(x.pos))}</small></div><span class="tr-state ${esc(x.state)}">${t(x.state)}</span></div>
    <div class="tr-path"><span>${badge(x.from)}${esc(L(team(x.from)))}</span><span class="tr-arrow">➜</span><span>${esc(L(team(x.to)))}${badge(x.to)}</span></div>
    <div class="tr-fee"><b>${esc(L(x.fee))}</b></div></div>`).join("");
}

function videos() {
  $("videoList").innerHTML = D.videos.map(v => `<a class="vid" href="${esc(v.url || "#videos")}"${v.url ? ' target="_blank" rel="noopener"' : ""}>
    <div class="art">${art(v.art)}<span class="play"></span><span class="dur">${esc(v.dur)}</span></div><h3>${esc(L(v.title))}</h3></a>`).join("");
}

const ICONS = {
  facebook: '<path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H7v4h2v9h4v-9h3l1-4h-4V9c0-.6.4-1 1-1z"/>',
  instagram: '<path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 8a3 3 0 110-6 3 3 0 010 6zm5.5-9.5a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4zM17 2H7a5 5 0 00-5 5v10a5 5 0 005 5h10a5 5 0 005-5V7a5 5 0 00-5-5zm3 15a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3h10a3 3 0 013 3z"/>',
  tiktok: '<path d="M16 3c.3 2.2 1.7 3.7 4 4v3.2c-1.5 0-2.8-.4-4-1.2V15a6 6 0 11-6-6v3.3a2.7 2.7 0 102.7 2.7V3z"/>',
  youtube: '<path d="M22 8.2a3 3 0 00-2-2C18.2 5.7 12 5.7 12 5.7s-6.2 0-8 .5a3 3 0 00-2 2A31 31 0 002 12a31 31 0 00.4 3.8 3 3 0 002 2c1.8.5 8 .5 8 .5s6.2 0 8-.5a3 3 0 002-2A31 31 0 0022 12a31 31 0 00-.4-3.8zM10 15V9l5.2 3z"/>'
};
function social() {
  $("social").innerHTML = Object.entries(D.social).map(([k, url]) => `<a href="${esc(url)}" aria-label="${k}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24">${ICONS[k] || ""}</svg></a>`).join("");
  $("year").textContent = new Date().getFullYear();
}

function article(id) {
  const n = D.news.find(x => x.id === id);
  const v = $("article-view");
  if (!n) { v.innerHTML = `<div class="band"><div class="article"><a class="back" href="#home">${t("back")}</a><p>${t("not_found")}</p></div></div>`; return; }
  const body = L(n.body) || [];
  const rel = D.news.filter(x => x.id !== n.id && x.cat === n.cat).concat(D.news.filter(x => x.id !== n.id && x.cat !== n.cat)).slice(0, 3);
  v.innerHTML = `<div class="band"><article class="article">
    <a class="back" href="#home">${t("back")}</a>${meta(n)}<h1>${esc(L(n.title))}</h1>
    <div class="art">${art(n.art)}</div>
    <div class="body"><p class="lede">${esc(L(n.excerpt))}</p>${body.map(p => `<p>${esc(p)}</p>`).join("")}</div>
    <div class="related"><div class="sec-head"><h2>${t("related")}</h2></div><div class="grid">${rel.map(card).join("")}</div></div>
  </article></div>`;
}

/* ---------- routing ---------- */
function route() {
  const h = location.hash.replace("#", "") || "home";
  const m = h.match(/^article-(\d+)$/);
  document.querySelectorAll(".nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + h || (h === "home" && a.getAttribute("href") === "#home")));
  if (m) {
    $("home-view").hidden = true; $("article-view").hidden = false;
    article(+m[1]); window.scrollTo(0, 0);
  } else {
    $("home-view").hidden = false; $("article-view").hidden = true;
    const target = h !== "home" && document.getElementById(h);
    if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
  }
}

function renderAll() {
  i18n(); ticker(); matches(); hero(); news(); table(); transfers(); videos(); social();
  const m = (location.hash.match(/^#article-(\d+)$/) || [])[1];
  if (m) article(+m);
}

$("langBtn").onclick = () => {
  lang = lang === "ar" ? "en" : "ar";
  try { localStorage.setItem("sfk-lang", lang); } catch (e) {}
  renderAll();
};
$("burger").onclick = () => {
  const open = $("nav").classList.toggle("open");
  $("burger").setAttribute("aria-expanded", open);
};
$("nav").onclick = e => { if (e.target.closest("a")) { $("nav").classList.remove("open"); $("burger").setAttribute("aria-expanded", "false"); } };
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]');
  if (a && a.getAttribute("href") === location.hash) route();
});
window.addEventListener("hashchange", route);

renderAll();
route();
}
