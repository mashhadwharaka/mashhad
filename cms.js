/* cms.js — بيقرا content.json ويحدّث نص الصفحة من غير ما يلمس التصميم */
(function () {
  'use strict';

  function get(obj, path) {
    var parts = path.split('.'), cur = obj, i;
    for (i = 0; i < parts.length; i++) {
      if (cur == null) return null;
      cur = cur[parts[i]];
    }
    return cur == null ? null : cur;
  }
  function qa(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function txt(sel, v) { if (v == null || v === '') return; qa(sel).forEach(function (el) { el.textContent = String(v); }); }
  function txtAt(sel, i, v) { if (v == null || v === '') return; var el = qa(sel)[i]; if (el) el.textContent = String(v); }
  function href(sel, v) { if (!v) return; qa(sel).forEach(function (el) { el.setAttribute('href', v); }); }

  function rebuildSteps(root, items) {
    if (!root || !items || !items.length) return;
    var ol = root.querySelector('ol.steps');
    if (!ol) return;
    ol.textContent = '';
    items.forEach(function (it, idx) {
      var li = document.createElement('li');
      var b = document.createElement('b'); b.textContent = String(idx + 1);
      var div = document.createElement('div');
      var h3 = document.createElement('h3'); h3.textContent = it.title || '';
      var p = document.createElement('p'); p.textContent = it.text || '';
      div.appendChild(h3); div.appendChild(p);
      li.appendChild(b); li.appendChild(div);
      ol.appendChild(li);
    });
  }

  function rebuildFaq(root, items) {
    if (!root || !items || !items.length) return;
    qa('#faq details').forEach(function (d) { d.parentNode.removeChild(d); });
    items.forEach(function (it) {
      var d = document.createElement('details');
      var s = document.createElement('summary'); s.textContent = it.q || '';
      var p = document.createElement('p'); p.textContent = it.a || '';
      d.appendChild(s); d.appendChild(p);
      root.appendChild(d);
    });
  }

  function applyPlan(el, d) {
    if (!el || !d) return;
    var h = el.querySelector('h3'), pr = el.querySelector('.price strong'),
        old = el.querySelector('.old s'), inc = el.querySelector('.inc'),
        btn = el.querySelector('a.btn');
    if (h && d.name) h.textContent = d.name;
    if (pr && d.price != null && d.price !== '') pr.textContent = String(d.price);
    if (old && d.old) old.textContent = d.old;
    if (inc && d.inc) inc.textContent = d.inc;
    if (btn && d.btn) btn.textContent = d.btn;
  }

  function applyPay(el, num) {
    if (!el || !num) return;
    var code = el.querySelector('code'), btn = el.querySelector('.copy');
    if (code) code.textContent = num;
    if (btn) btn.setAttribute('data-copy', num);
  }

  function apply(c) {
    if (!c) return;
    var L = c.links || {};
    if (L.order) href('a.btn[href*="t.me"]', L.order);
    if (L.channel) href('a.chan', L.channel);
    if (L.video) {
      var v = document.querySelector('#compare video');
      if (v) { v.setAttribute('src', L.video); try { v.load(); } catch (e) {} }
    }

    txt('header.top a.btn', get(c, 'header.btn'));

    txt('.hero .eyebrow', get(c, 'hero.eyebrow'));
    var t1 = get(c, 'hero.title_1'), t2 = get(c, 'hero.title_2');
    var h1 = document.querySelector('.hero h1');
    if (h1 && (t1 || t2)) {
      h1.textContent = '';
      h1.appendChild(document.createTextNode(t1 || ''));
      h1.appendChild(document.createElement('br'));
      var em = document.createElement('em'); em.textContent = t2 || '';
      h1.appendChild(em);
    }
    txt('.hero .lead', get(c, 'hero.lead'));
    txt('.hero a.btn', get(c, 'hero.btn'));
    txt('.hero .note', get(c, 'hero.note'));

    (c.stats || []).forEach(function (st, i) {
      txtAt('#inside .stats strong', i, st.num);
      txtAt('#inside .stats span', i, st.label);
    });

    txt('#inside > h2', get(c, 'inside.title'));
    var subs = qa('#inside > p.sub');
    if (subs[0] && get(c, 'inside.sub')) subs[0].textContent = get(c, 'inside.sub');
    if (subs[1] && get(c, 'inside.sub2')) subs[1].textContent = get(c, 'inside.sub2');
    txt('#inside h3.blk', get(c, 'inside.packs_title'));
    var cards = qa('#inside .grid.two .card h3');
    if (cards[0] && get(c, 'inside.card1_title')) cards[0].textContent = get(c, 'inside.card1_title');
    if (cards[1] && get(c, 'inside.card2_title')) cards[1].textContent = get(c, 'inside.card2_title');

    txt('#styles > h2', get(c, 'styles.title'));
    txt('#styles > p.sub', get(c, 'styles.sub'));

    txt('#compare > h2', get(c, 'compare.title'));
    txt('#compare > p.sub', get(c, 'compare.sub'));
    txt('#compare .chan', get(c, 'compare.channel_text'));

    txt('#usage > h2', get(c, 'usage.title'));
    rebuildSteps(document.getElementById('usage'), get(c, 'usage.steps'));

    txt('#pricing > h2', get(c, 'pricing.title'));
    txt('#pricing > p.sub', get(c, 'pricing.sub'));
    applyPlan(document.querySelector('#pricing .plan:not(.hot)'), get(c, 'pricing.v1'));
    applyPlan(document.querySelector('#pricing .plan.hot'), get(c, 'pricing.v2'));

    txt('#how > h2', get(c, 'how.title'));
    rebuildSteps(document.getElementById('how'), get(c, 'how.steps'));

    txt('#pay > h2', get(c, 'pay.title'));
    var pms = qa('#pay .pm');
    applyPay(pms[0], get(c, 'pay.instapay'));
    applyPay(pms[1], get(c, 'pay.orange'));
    txt('#pay > a.btn', get(c, 'pay.btn'));

    txt('#faq > h2', get(c, 'faq.title'));
    rebuildFaq(document.getElementById('faq'), get(c, 'faq.items'));

    txt('footer a.btn', get(c, 'footer.btn'));
    txt('footer .chan', get(c, 'footer.channel_text'));
  }

  function run() {
    try {
      fetch('content.json?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (c) { apply(c); })
        .catch(function () { /* لو الملف مش موجود، الصفحة تفضل زي ما هي */ });
    } catch (e) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
