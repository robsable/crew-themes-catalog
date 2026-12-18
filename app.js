(function () {
  "use strict";
  var KC = window.KC, root = new URL(document.body.getAttribute("data-root") || "./", location.href).href;
  var $ = function (id) { return document.getElementById(id); };
  document.querySelectorAll("a[href]").forEach(function (a) {
    var h = a.getAttribute("href");
    if (h && !/^(#|[a-z][a-z0-9+.-]*:)/i.test(h)) a.setAttribute("href", a.href);
  });
  var T = KC.themes, G = KC.groups, gById = {};
  var LAST_KEY = "kc-last";
  var setLast = function (slug) {
    if (!T[slug]) return;
    try { localStorage.setItem(LAST_KEY, slug); } catch (e) {}
    document.querySelectorAll("a[data-browse]").forEach(function (a) { a.href = root + "t/" + slug + ".html"; });
  };
  (function () { var v = document.querySelector("main.theme"), s = v && v.getAttribute("data-view"), l = null;
    try { l = localStorage.getItem(LAST_KEY); } catch (e) {}
    setLast(s || l); })();
  G.forEach(function (g) { gById[g.id] = g; });
  var typing = function (ev) { var t = ev.target; return t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA"); };

  var track = function (name, dims) {
    try { var h = window.harmony; if (h && h.metrics && h.metrics.track) h.metrics.track(name, 1, "count", dims || {}); } catch (e) {}
  };

  var SEEN_KEY = "kct-welcomed", isWelcome = !!document.querySelector("main[data-welcome]");
  if (isWelcome && new URLSearchParams(location.search).get("reset") === "1") {
    try { ["kct-welcomed", "kct-has-app", "kct-has-app-hide", "kct-app-origin"].forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {}
    var rn = new URLSearchParams(location.search).get("next"), to = root;
    try { if (rn) { var ru = new URL(rn, location.href); if (ru.origin === location.origin) to = ru.href; } } catch (e) {}
    location.replace(to);
    return;
  }
  var seen = function () { try { return !!localStorage.getItem(SEEN_KEY); } catch (e) { return true; } };
  if (!isWelcome && !seen()) {
    try { localStorage.setItem(SEEN_KEY, "1"); } catch (e) {}
    location.replace(root + "welcome.html?next=" + encodeURIComponent(location.pathname + location.search + location.hash));
    return;
  }
  if (isWelcome) {
    var wp = new URLSearchParams(location.search), fromApp = wp.get("from") === "app", wTries = 20;
    var repeat = fromApp && seen();
    if (repeat && $("welShort")) { $("welShort").hidden = false; $("welFull").hidden = true; }
    try { localStorage.setItem(SEEN_KEY, "1"); if (fromApp) localStorage.setItem("kct-has-app", "1"); } catch (e) {}
    if (fromApp && $("welBm")) {
      if (/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)) $("welKey").textContent = "\u2318D";
      $("welBm").hidden = false;
    }
    var next = wp.get("next");
    if (next && $("welNext")) {
      try {
        var nu = new URL(next, location.href);
        if (nu.origin === location.origin && !/welcome\.html$/.test(nu.pathname)) { $("welNext").href = nu.href; $("welNext").hidden = false; }
      } catch (e) {}
    }
    (function wel() {
      var h = window.harmony;
      if (h && h.metrics && h.metrics.track) track(fromApp ? "app_welcome" : "site_welcome", fromApp ? { version: wp.get("v") || "", repeat: repeat ? "yes" : "no" } : { next: next ? "deep" : "home" });
      else if (wTries-- > 0) setTimeout(wel, 300);
    })();
  }

  function toast(msg) {
    var d = document.createElement("div"); d.className = "toast"; d.textContent = msg;
    document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2200);
  }
  function copy(text, btn) {
    var done = function () {
      if (btn) { var was = btn.textContent; btn.textContent = "Copied"; btn.classList.add("done"); setTimeout(function () { btn.textContent = was; btn.classList.remove("done"); }, 1800); }
      toast("Prompt copied. Paste it into a new Kiro Crew chat.");
    };
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(done, function () { fallback(); }); } else { fallback(); }
    function fallback() { var a = document.createElement("textarea"); a.value = text; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); done(); } catch (e) { toast("Copy failed: select the prompt and copy it."); } a.remove(); }
  }

  var FAV_KEY = "kc-favorites", favs = [];
  try { favs = JSON.parse(localStorage.getItem(FAV_KEY) || "[]"); } catch (e) { favs = []; }
  if (!Array.isArray(favs)) favs = [];
  var APP = "dashboard", PREF = "favorites";
  var prefs = function () { var h = window.harmony; return h && h.preferences && h.preferences.getPreferences && h.preferences.writePreferences ? h.preferences : null; };
  var keepLocal = function () { try { localStorage.setItem(FAV_KEY, JSON.stringify(favs)); } catch (e) {} };
  var saveFavs = function () {
    keepLocal();
    var p = prefs(); if (p) { try { var r = p.writePreferences({ appName: APP, preferenceName: PREF, value: favs }); if (r && r.catch) r.catch(function () {}); } catch (e) {} }
  };
  var drawFavPage = function () {
    var grid = $("favGrid"); if (!grid) return; grid.innerHTML = "";
    favs.filter(function (s) { return T[s]; }).forEach(function (s) {
      var t = T[s], a = document.createElement("a"); a.href = root + "t/" + s + ".html"; a.className = "favtile";
      var i = document.createElement("img"); i.src = root + "icons/" + s + ".svg"; i.alt = "";
      var b = document.createElement("b"); b.textContent = t.short || t.name; a.title = t.name;
      var sm = document.createElement("small"); sm.textContent = t.groupName;
      a.append(i, b, sm); grid.appendChild(a);
    });
    $("favEmpty").hidden = favs.length > 0;
  };
  var drawFavs = function () {
    document.querySelectorAll("[data-fav]").forEach(function (b) {
      var on = favs.indexOf(b.getAttribute("data-fav")) >= 0;
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false");
      b.querySelector(".h").textContent = on ? "♥" : "♡"; b.querySelector(".t").textContent = on ? "Favorited" : "Favorite";
    });
    drawFavPage();
  };
  var toggleFav = function (slug) {
    if (!slug || !T[slug]) return;
    var i = favs.indexOf(slug);
    if (i >= 0) { favs.splice(i, 1); track("theme_unliked", { theme: slug }); }
    else { favs.unshift(slug); track("theme_liked", { theme: slug, group: T[slug].group }); }
    saveFavs(); drawFavs();
  };
  document.querySelectorAll(".theme [data-fav]").forEach(function (b) { b.addEventListener("click", function () { toggleFav(b.getAttribute("data-fav")); }); });
  var loadFavs = function (tries) {
    var p = prefs();
    if (!p) { if (tries > 0) setTimeout(function () { loadFavs(tries - 1); }, 400); return; }
    try {
      p.getPreferences({ appName: APP, preferenceName: PREF }, true).then(function (r) {
        var v = r && r.value;
        if (Array.isArray(v)) { favs = v.filter(function (s) { return T[s]; }); keepLocal(); drawFavs(); }
        else if (favs.length) saveFavs();
      }, function () { if (favs.length) saveFavs(); });
    } catch (e) {}
  };
  drawFavs(); loadFavs(10);

  document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("a[download]");
    if (a) {
      var z = a.getAttribute("data-zip") || (a.getAttribute("href") || "").split("/").pop().replace(".zip", "");
      var all = /-all$/.test(z);
      track("zip_downloaded", all ? { collection: z.replace(/-all$/, "") } : { theme: z });
    }
  });
  var viewed = document.querySelector("[data-view]");
  if (viewed) setTimeout(function () { track("theme_view", { theme: viewed.getAttribute("data-view"), where: "page" }); }, 1500);

  var burger = $("burger"), topBar = document.querySelector("header.top");
  if (burger && topBar) {
    var setOpen = function (on) { topBar.classList.toggle("open", on); burger.setAttribute("aria-expanded", on ? "true" : "false"); burger.setAttribute("aria-label", on ? "Close menu" : "Menu"); };
    burger.addEventListener("click", function (ev) { ev.stopPropagation(); setOpen(!topBar.classList.contains("open")); });
    document.addEventListener("click", function (ev) { if (topBar.classList.contains("open") && !topBar.contains(ev.target)) setOpen(false); });
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && topBar.classList.contains("open")) { setOpen(false); burger.focus(); } });
    $("menu").addEventListener("click", function (ev) { if (ev.target.closest("a")) setOpen(false); });
  }
  var mb = $("mode");
  var label = function () { var light = document.documentElement.getAttribute("data-mode") === "light", t = light ? "Switch to dark mode" : "Switch to light mode"; mb.title = t; mb.setAttribute("aria-label", t); };
  if (mb) {
    label();
    mb.addEventListener("click", function () {
      var m = document.documentElement.getAttribute("data-mode") === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-mode", m);
      try { localStorage.setItem("kc-mode", m); } catch (e) {}
      label();
    });
  }
  var setCard = function (img, t) { img.width = t.cw; img.height = t.ch; img.src = root + "cards/" + t.slug + ".png"; img.alt = t.name; };

  var q = $("q"), hits = $("hits");
  if (q) {
    var sel = -1;
    var run = function () {
      var s = q.value.trim().toLowerCase(); hits.innerHTML = ""; sel = -1;
      if (!s) { hits.hidden = true; return; }
      var found = Object.keys(T).map(function (k) { return T[k]; }).filter(function (t) {
        return (t.name + " " + t.tagline + " " + t.groupName + " " + t.bot).toLowerCase().indexOf(s) >= 0;
      }).slice(0, 12);
      found.forEach(function (t) {
        var a = document.createElement("a"); a.href = root + "t/" + t.slug + ".html";
        var i = document.createElement("img"); i.src = root + "icons/" + t.slug + ".svg"; i.alt = "";
        var b = document.createElement("b"); b.textContent = t.short || t.name; a.title = t.name;
        var sm = document.createElement("small"); sm.textContent = t.groupName;
        a.append(i, b, sm); hits.appendChild(a);
      });
      if (!found.length) { var p = document.createElement("a"); p.textContent = "No themes match"; hits.appendChild(p); }
      hits.hidden = false;
    };
    q.addEventListener("input", run);
    q.addEventListener("keydown", function (ev) {
      var list = hits.querySelectorAll("a[href]");
      if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
        ev.preventDefault(); sel = (sel + (ev.key === "ArrowDown" ? 1 : -1) + list.length) % Math.max(list.length, 1);
        list.forEach(function (a, i) { a.classList.toggle("sel", i === sel); });
      } else if (ev.key === "Enter" && list.length) { location.href = list[Math.max(sel, 0)].href; }
      else if (ev.key === "Escape") { q.value = ""; run(); q.blur(); }
    });
    document.addEventListener("click", function (ev) { if (!ev.target.closest(".search")) hits.hidden = true; });
  }
  document.addEventListener("keydown", function (ev) {
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") {
      var f = $("q") || $("filter"); if (f) { ev.preventDefault(); f.focus(); }
    }
  });

  var hex = function (h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); };
  var lum = function (c) { var l = c.map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]; };
  var ratio = function (a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  var fit = function (c, bg, need) {
    var to = lum(bg) > 0.4 ? 0 : 255, k = 0, m = c;
    while (ratio(m, bg) < need && k < 1) { k += 0.05; m = c.map(function (v) { return Math.round(v + (to - v) * k); }); }
    return "rgb(" + m.join(",") + ")";
  };
  var vibeT = null;
  var vibe = function (t) {
    var hero = document.querySelector(".hero"); if (!hero || !t) return; vibeT = t;
    var light = document.documentElement.getAttribute("data-mode") === "light";
    var a = hex(t.colors[light ? "light" : "dark"][2]), b = hex(t.colors[light ? "dark" : "light"][2]);
    var page = light ? [247, 245, 252] : [13, 11, 26], white = [255, 255, 255];
    hero.style.setProperty("--v1", fit(a, page, 3)); hero.style.setProperty("--v2", fit(b, page, 3));
    hero.style.setProperty("--b1", fit(a, white, 4.5)); hero.style.setProperty("--b2", fit(b, white, 4.5));
  };
  if (mb) mb.addEventListener("click", function () { vibe(vibeT); });

  if ($("feat")) {
    var picks = G.map(function (g) { return g.themes[Math.floor(Math.random() * g.themes.length)]; });
    for (var i = picks.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = picks[i]; picks[i] = picks[j]; picks[j] = x; }
    var at = 0, dots = $("featDots"), SPOT_MAX = 16;
    picks.forEach(function (_, k) { var d = document.createElement("i"); d.title = "Slide " + (k + 1); d.addEventListener("click", function () { stop(); show(k); }); dots.appendChild(d); });
    var spot = function (t) {
      var box = $("spot"); if (!box) return;
      var g = gById[t.group];
      $("spotName").textContent = g.name; if (g.internal && KC.badge) $("spotName").insertAdjacentHTML("beforeend", KC.badge); $("spotCount").textContent = g.themes.length + " themes";
      $("spotBlurb").textContent = g.blurb; $("spotOpen").href = root + "g/" + g.id + ".html";
      var list = g.themes.slice(0, SPOT_MAX);
      if (list.indexOf(t.slug) < 0) list[list.length - 1] = t.slug;
      var ic = $("spotIcons"); ic.textContent = "";
      list.forEach(function (s) {
        var a = document.createElement("a"); a.href = root + "g/" + g.id + "/" + s + ".html"; a.title = T[s].name;
        if (s === t.slug) a.className = "on";
        var im = document.createElement("img"); im.src = root + "icons/" + s + ".svg"; im.alt = "";
        var sp = document.createElement("span"), nm = T[s].short || T[s].name, pre = g.name + " ";
        sp.textContent = nm.indexOf(pre) === 0 && nm.length > pre.length ? nm.slice(pre.length) : nm;
        a.appendChild(im); a.appendChild(sp);
        a.addEventListener("click", function (ev) { if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return; ev.preventDefault(); stop(); picks[at] = s; show(at); });
        ic.appendChild(a);
      });
      $("spotMore").textContent = g.themes.length > SPOT_MAX ? "+" + (g.themes.length - SPOT_MAX) + " more in the collection" : "";
    };
    var bar = $("featBar"), play = $("featPlay"), timer = null, held = false;
    var stopped = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    var restart = function () {
      clearTimeout(timer); if (!bar) return;
      bar.classList.remove("run"); void bar.offsetWidth;
      if (play) {
        play.classList.toggle("paused", stopped);
        var lab = stopped ? "Play auto-play" : "Pause auto-play";
        play.setAttribute("aria-label", lab); play.title = lab;
      }
      if (stopped || held || document.hidden) return;
      bar.classList.add("run"); timer = setTimeout(function () { show(at + 1); }, 10000);
    };
    var stop = function () { stopped = true; restart(); };
    if (play) play.addEventListener("click", function () { stopped = !stopped; restart(); });
    [$("feat"), $("spot")].forEach(function (el) {
      if (!el) return;
      el.addEventListener("mouseenter", function () { held = true; restart(); });
      el.addEventListener("mouseleave", function () { held = false; restart(); });
    });
    document.addEventListener("visibilitychange", restart);
    var show = function (k) {
      at = (k + picks.length) % picks.length; var t = T[picks[at]];
      setCard($("featImg"), t);
      $("featName").textContent = t.short || t.name; $("featName").title = t.name; $("featLab").textContent = "Featured · " + t.groupName; vibe(t);
      var href = root + "g/" + t.group + "/" + t.slug + ".html"; $("featLink").href = href; $("featOpen").href = href;
      dots.querySelectorAll("i").forEach(function (d, n) { d.classList.toggle("on", n === at); });
      spot(t); restart();
    };
    $("featPrev").addEventListener("click", function () { stop(); show(at - 1); });
    $("featNext").addEventListener("click", function () { stop(); show(at + 1); });
    $("featLink").addEventListener("click", function () { track("featured_opened", { theme: picks[at] }); });
    document.addEventListener("keydown", function (ev) {
      if (typing(ev)) return;
      if (ev.key === "ArrowLeft") { stop(); show(at - 1); }
      if (ev.key === "ArrowRight") { stop(); show(at + 1); }
    });
    show(0);
  }

  var sc = $("shelfChips");
  if (sc) {
    var chipsEls = sc.querySelectorAll(".chip"), shelfEls = document.querySelectorAll("section.shelf");
    sc.addEventListener("click", function (ev) {
      var c = ev.target.closest(".chip"); if (!c) return;
      var want = c.getAttribute("data-shelf");
      chipsEls.forEach(function (x) { var on = x === c; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on ? "true" : "false"); });
      shelfEls.forEach(function (sh) { sh.hidden = !!want && sh.getAttribute("data-shelf") !== want; });
    });
  }

  var pop = $("popular");
  if (pop) {
    var deal = function () {
      var rest = Object.keys(T), pick = [];
      while (pick.length < 40 && rest.length) pick.push(rest.splice(Math.floor(Math.random() * rest.length), 1)[0]);
      pop.textContent = "";
      pick.forEach(function (s) {
        var a = document.createElement("a"); a.href = root + "t/" + s + ".html"; a.title = T[s].name + " · " + T[s].groupName;
        var i = document.createElement("img"); i.src = root + "icons/" + s + ".svg"; i.alt = ""; i.loading = "lazy";
        var n = document.createElement("span"); n.className = "n"; n.textContent = T[s].short || T[s].name;
        var c = document.createElement("small"); c.textContent = T[s].groupName;
        a.append(i, n, c); pop.appendChild(a);
      });
    };
    deal();
    if ($("shuffle")) $("shuffle").addEventListener("click", deal);
  }

  if ($("gImg")) {
    var gm = document.querySelector("main.gallery"), params = new URLSearchParams(location.search);
    var gid = gm.getAttribute("data-g") || params.get("g") || "", cur = gm.getAttribute("data-t") || params.get("t");
    var urlFor = function (s) { return root + "g/" + (gid || "all") + "/" + s + ".html"; };
    var fromPath = function () {
      var m = /\/g\/([a-z0-9-]+)\/([a-z0-9-]+)\.html$/.exec(location.pathname), n = /\/g\/([a-z0-9-]+)\.html$/.exec(location.pathname);
      if (m) { gid = m[1] === "all" ? "" : m[1]; cur = m[2]; } else if (n) { gid = n[1]; cur = null; } else { gid = ""; cur = null; }
    };
    var all = [].concat.apply([], G.map(function (g) { return g.themes; }));
    var chips = document.querySelectorAll(".chip");
    chips[0].querySelector("i").textContent = all.length;
    var list = function () { return gid && gById[gid] ? gById[gid].themes : all; };
    var pos = function () { var l = list(), k = l.indexOf(cur); if (k < 0 && !gid) k = l.indexOf("arctic"); return k < 0 ? 0 : k; };
    var strip = $("strip"), viewTimer = null;
    var drawStrip = function () {
      strip.innerHTML = "";
      list().forEach(function (s) {
        var a = document.createElement("a"); a.href = urlFor(s); a.setAttribute("data-s", s);
        var i = document.createElement("img"); i.src = root + "icons/" + s + ".svg"; i.alt = ""; i.loading = "lazy";
        a.title = T[s].name; a.append(i, document.createTextNode(T[s].short || T[s].name));
        a.addEventListener("click", function (ev) { ev.preventDefault(); cur = s; draw(true); });
        strip.appendChild(a);
      });
      chips.forEach(function (c) {
        var on = c.getAttribute("data-g") === gid; c.classList.toggle("on", on);
        if (on) { var row = $("chips"); row.scrollTo({ left: c.offsetLeft - row.clientWidth / 2 + c.clientWidth / 2, behavior: "smooth" }); }
      });
      var g = gById[gid], bar = $("gbar"); bar.hidden = !g;
      if (g) { $("gbarText").textContent = g.name + ": all " + g.themes.length + " themes"; $("gZipAll").href = "https://github.com/robsable/crew-themes-catalog/releases/latest/download/" + g.id + "-all.zip"; $("gZipAll").setAttribute("data-zip", g.id + "-all"); }
    };
    var draw = function (push) {
      var l = list(), k = pos(); cur = l[k]; var t = T[cur];
      setCard($("gImg"), t);
      $("gName").textContent = t.name; $("gTag").textContent = t.tagline;
      $("gWhere").textContent = (gid ? gById[gid].name : "All themes") + " · " + (k + 1) + " of " + l.length;
      if (t.internal && KC.badge) $("gWhere").insertAdjacentHTML("beforeend", " " + KC.badge);
      $("gZip").href = "https://github.com/robsable/crew-themes-catalog/releases/latest/download/" + t.slug + ".zip"; $("gZip").setAttribute("data-zip", t.slug); $("gPage").href = root + "t/" + t.slug + ".html"; setLast(t.slug);
      $("gFav").setAttribute("data-fav", t.slug); drawFavs();
      strip.querySelectorAll("a").forEach(function (a) { var on = a.getAttribute("data-s") === cur; a.classList.toggle("on", on); if (on) strip.scrollTo(strip.scrollHeight > strip.clientHeight + 4   // the left rail scrolls down, the narrow-screen row across
        ? { top: a.offsetTop - strip.clientHeight / 2 + a.clientHeight / 2 } : { left: a.offsetLeft - strip.clientWidth / 2 + a.clientWidth / 2 }); });
      if (push) history.pushState(null, "", urlFor(cur));
      else if (location.search) history.replaceState(null, "", urlFor(cur));
      clearTimeout(viewTimer); viewTimer = setTimeout(function () { track("theme_view", { theme: t.slug, where: "gallery" }); }, 1500);
      var nx = T[l[(k + 1) % l.length]]; (new Image()).src = root + "cards/" + nx.slug + ".png";
    };
    var step = function (d) { var l = list(); cur = l[(pos() + d + l.length) % l.length]; draw(true); };
    chips.forEach(function (c) { c.addEventListener("click", function () { gid = c.getAttribute("data-g"); if (list().indexOf(cur) < 0) cur = null; drawStrip(); draw(true); }); });
    $("gPrev").addEventListener("click", function () { step(-1); });
    $("gNext").addEventListener("click", function () { step(1); });
    $("gFav").addEventListener("click", function () { toggleFav($("gFav").getAttribute("data-fav")); });
    $("gCopy").addEventListener("click", function () { copy(T[cur].prompt, $("gCopy")); track("prompt_copied", { theme: cur, where: "gallery" }); });
    $("gCopyAll").addEventListener("click", function () { copy(gById[gid].prompt, $("gCopyAll")); track("collection_prompt_copied", { collection: gid, where: "gallery" }); });
    document.addEventListener("keydown", function (ev) {
      if (typing(ev)) return;
      if (ev.key === "ArrowLeft") step(-1); else if (ev.key === "ArrowRight") step(1);
      else if (ev.key === "Escape") { gid = ""; drawStrip(); draw(true); }
    });
    window.addEventListener("popstate", function () { fromPath(); drawStrip(); draw(false); });
    drawStrip(); draw(false);
  }

  document.querySelectorAll("[data-prompt]").forEach(function (b) {
    b.addEventListener("click", function () {
      copy(b.getAttribute("data-prompt"), b);
      var g = b.getAttribute("data-group");
      if (b.hasAttribute("data-app")) track("app_command_copied", { where: document.querySelector("main.install") ? "install" : "welcome" });
      else if (g) track("collection_prompt_copied", { collection: g, where: "install" });
      else track("prompt_copied", { theme: viewed ? viewed.getAttribute("data-view") : "", where: "page" });
    });
  });
  document.querySelectorAll(".c[data-c]").forEach(function (c) { c.style.background = c.getAttribute("data-c"); });
  document.querySelectorAll("#cmChips [data-cm]").forEach(function (b) {
    b.addEventListener("click", function () {
      var k = b.getAttribute("data-cm");
      document.querySelectorAll("#cmChips [data-cm]").forEach(function (x) { x.classList.toggle("on", x === b); });
      document.querySelectorAll(".csec").forEach(function (sec) { sec.hidden = k !== "all" && sec.getAttribute("data-kind") !== k; });
    });
  });
  var filter = $("filter");
  var onItem = document.querySelector(".side a.on");
  if (onItem) { var sd = onItem.closest(".side"); sd.scrollTop = Math.max(0, onItem.offsetTop - sd.offsetTop - 120); }
  if (filter) {
    filter.addEventListener("input", function () {
      var s = filter.value.trim().toLowerCase();
      document.querySelectorAll(".side details").forEach(function (d) {
        var any = false;
        d.querySelectorAll("a").forEach(function (a) { var ok = !s || a.textContent.toLowerCase().indexOf(s) >= 0; a.hidden = !ok; any = any || ok; });
        d.hidden = !any; if (s) d.open = any;
      });
      document.querySelectorAll(".side h4.shf").forEach(function (h) {
        var n = h.nextElementSibling, any = false;
        while (n && n.tagName === "DETAILS") { any = any || !n.hidden; n = n.nextElementSibling; }
        h.hidden = !any;
      });
    });
  }
  if (document.querySelector(".pn")) {
    document.addEventListener("keydown", function (ev) {
      if (typing(ev)) return;
      var l = document.querySelector(ev.key === "ArrowLeft" ? "a[rel=prev]" : ev.key === "ArrowRight" ? "a[rel=next]" : "x");
      if (l) location.href = l.href;
    });
  }
})();
