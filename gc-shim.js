// Sends the site's usage events to GoatCounter; app.js reports each one with metrics.track(name, 1, "count", dims).
(function () {
  var q = [];
  var send = function (name, dims) {
    var d = dims || {}, what = d.theme || d.collection || "";
    window.goatcounter.count({ path: "event/" + name + (what ? "/" + what : ""), title: name, event: true });
  };
  var flush = function () {
    if (!(window.goatcounter && window.goatcounter.count)) return false;
    while (q.length) { var x = q.shift(); try { send(x[0], x[1]); } catch (e) {} }
    return true;
  };
  var tries = 0, wait = function () { if (!flush() && ++tries < 40) setTimeout(wait, 250); };
  window.harmony = { metrics: { track: function (name, n, unit, dims) { q.push([name, dims]); wait(); } } };
})();
