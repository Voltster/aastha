/* The scrapbook cover keeps the original scene id so existing links and replays still work. */
(function (BDAY) {
  'use strict';
  var el = BDAY.util.el, svg = BDAY.util.svg;
  var open, page, clock, stopCount, veil, cordWrap, cordBtn, cordPull, cordHint, pulled = false, hintTimer = 0;

  var BEAD = '<svg viewBox="0 0 44 60" width="44" height="60" aria-hidden="true" focusable="false"><defs>' +
    '<radialGradient id="dc-halo"><stop offset="0" stop-color="#FFD89B" stop-opacity=".5"/><stop offset=".55" stop-color="#F5C78E" stop-opacity=".14"/><stop offset="1" stop-color="#F5C78E" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="dc-brass" cx=".34" cy=".28" r=".78"><stop offset="0" stop-color="#FFF4DD"/><stop offset=".3" stop-color="#DFB87E"/><stop offset=".75" stop-color="#8A6136"/><stop offset="1" stop-color="#472E1A"/></radialGradient></defs>' +
    '<circle cx="22" cy="30" r="22" fill="url(#dc-halo)"/>' +
    '<path d="M22 18c4.4 0 7.6 4.8 7.6 11.8 0 7-3.4 11.2-7.6 11.2s-7.6-4.2-7.6-11.2C14.4 22.8 17.6 18 22 18z" fill="url(#dc-brass)"/>' +
    '<ellipse cx="22" cy="18.8" rx="2.1" ry=".8" fill="#472E1A"/>' +
    '<path d="M18.6 24.5c.6-2 1.5-3 2.6-3.5" stroke="#FFF4DD" stroke-opacity=".75" stroke-width="1.2" stroke-linecap="round" fill="none"/></svg>';

  function icon(kind, path, view) {
    return svg('svg', { class: kind, viewBox: view || '0 0 24 24', 'aria-hidden': 'true', fill: 'none',
      stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
      svg('path', { d: path }));
  }

  function print(photo, side, note) {
    if (!photo) return null;
    var image = el('img', { alt: '', fetchpriority: 'high' });
    var card = el('figure', { class: 'album-print album-print--' + side }, image,
      el('figcaption', {}, note, icon('ink-heart', 'M11 21C6 14-2 6 4 3c4-2 7 4 7 7 4-8 10-10 11-5 2 5-6 11-11 16Z')));
    image.onerror = function () { card.hidden = true; };
    image.src = photo.src;
    return card;
  }

  function openAlbum(ctx) {
    if (ctx.phase() !== 'ready') return;
    BDAY.audio.unlock({ force: true });
    BDAY.util.vibrate(12);
    ctx.phase('lighting');
    open.setAttribute('aria-disabled', 'true');
    BDAY.room.cue('warm');
    BDAY.room.festoon.flickerOn();
    ctx.after(ctx.reduced ? 0 : 540, function () { ctx.next(); });
  }

  function cancelHint() {
    if (hintTimer) { clearTimeout(hintTimer); hintTimer = 0; }
  }
  function pullLights(ctx) {
    if (pulled || ctx.phase() !== 'blank') return;
    pulled = true;
    cancelHint();
    BDAY.audio.unlock({ force: true });
    BDAY.sfx.play('click');
    BDAY.util.vibrate(14);
    if (cordBtn) cordBtn.setAttribute('aria-disabled', 'true');
    if (cordWrap) cordWrap.classList.add('is-pulled');
    if (cordHint) cordHint.classList.remove('is-on');
    /* Light expands warmly from the cord bead, dissolving the pitch-black screen */
    if (veil) veil.classList.add('is-lit');
    ctx.after(ctx.reduced ? 80 : 280, function () {
      reveal(ctx);
      if (cordWrap) cordWrap.classList.add('is-gone');
    });
    ctx.after(ctx.reduced ? 180 : 900, function () {
      if (veil) veil.hidden = true;
    });
  }
  function showBlank(ctx) {
    pulled = false;
    cancelHint();
    ctx.phase('blank');
    page.hidden = true;
    clock.hidden = true;
    if (veil) { veil.hidden = false; veil.classList.remove('is-lit'); }
    if (cordWrap) {
      cordWrap.hidden = false;
      cordWrap.classList.remove('is-pulled', 'is-gone', 'is-held');
      if (cordPull) cordPull.style.transform = '';
    }
    if (cordBtn) cordBtn.removeAttribute('aria-disabled');
    if (cordHint) cordHint.classList.remove('is-on');
    hintTimer = setTimeout(function () {
      if (!pulled && cordHint) cordHint.classList.add('is-on');
    }, 3200);
    if (ctx.entry.trigger && cordBtn) BDAY.ui.show(cordBtn, { focus: true });
  }
  function reveal(ctx) {
    ctx.phase('ready');
    page.hidden = false;
    clock.hidden = true;
    open.removeAttribute('aria-disabled');
    BDAY.ui.say(page.querySelector('h1').textContent);
    BDAY.ui.show(open, { focus: true });
  }

  function cancelTimer() {
    if (stopCount) stopCount();
    stopCount = null;
  }

  BDAY.scene('dark', {
    phases: ['blank', 'ready', 'locked', 'lighting'],
    entry: { action: 'replay', label: 'curtain.replay', via: 'dip' },
    mount: function (root, ctx) {
      var t = BDAY.t, name = ctx.cfg.name;
      var photos = ctx.cfg.photos;
      var prints = el('div', { class: 'album-prints' },
        print(photos[2] || photos[0], 'left', t('dark.leftNote')),
        print(photos[5] || photos[1], 'right', t('dark.rightNote')));
      var signature = name === 'Aastha' ?
        el('img', { class: 'album-signature', src: 'assets/art/aastha.svg', alt: '', width: 504, height: 188 }) :
        el('span', { class: 'album-name', text: name });
      var title = el('h1', {}, t('dark.greeting'), ' ',
        name === 'Aastha' && el('span', { class: 'sr-only', text: name }), signature);
      open = el('button', { type: 'button', class: 'album-open', 'data-action': 'play-record' },
        icon('album-envelope','M2 6q0-1 1-1h18q1 0 1 1v12q0 1-1 1H3q-1 0-1-1Z M2 6l10 7L22 6M2 18l7-7m6 0 7 7'),
        t('dark.playRecord'));
      var cue = el('p', { class: 'album-audio' },
        icon('album-headphones','M3 15v-3a9 9 0 1 1 18 0v3 M3 15q0-2 2-2h2v8H5q-2 0-2-2Z M21 15q0-2-2-2h-2v8h2q2 0 2-2Z'),
        t('dark.soundHint'));
      page = el('div', { class: 'album-page' },
        el('p', { class: 'album-date', text: t('dark.slug') }), title, prints,
        el('p', { class: 'album-note', text: t('dark.line') }), open, ctx.cfg.music.src && cue);
      var timer = el('p', { class: 'album-time', role: 'timer', 'aria-label': t('countdown.timerLabel') });
      clock = el('div', { class: 'album-clock', hidden: true },
        el('h1', { text: t('countdown.lead') }), el('p', { text: t('countdown.line') }), timer,
        el('p', { text: t('countdown.hint') }));
      var decor = el('div', { class: 'album-decoration', 'aria-hidden': 'true' });
      ['bouquet', 'sprig'].forEach(function (key) {
        decor.appendChild(el('img', { class: 'album-' + key, src: 'assets/art/' + key + '.webp', alt: '' }));
      });
      for (var i = 0; i < 6; i++) decor.appendChild(el('i', { class: 'album-glint' }));
      for (var j = 0; j < 16; j++) decor.appendChild(el('b', { style: {
        '--angle': j * 22.5 + 'deg', '--distance': 23 + j % 4 * 9 + 'vmin', '--delay': j % 3 * 30 + 'ms'
      } }));
      root.appendChild(decor);
      /* Pitch-black blank room with only the dangling pull-cord */
      veil = el('div', { class: 'dark-veil', 'aria-hidden': 'true' });
      var cordLabel = el('span', { class: 'dark-cord__label', text: t('dark.cordLabel') || 'Pull for the lights' });
      var cordBead = el('span', { class: 'dark-cord__bead' });
      cordBead.innerHTML = BEAD;
      cordPull = el('span', { class: 'dark-cord__pull' },
        el('span', { class: 'dark-cord__flag' }, cordLabel),
        cordBead);
      cordBtn = el('button', { type: 'button', class: 'dark-cord__btn', 'data-action': 'pull-lights',
        'aria-label': t('dark.cordAria') || 'Pull the cord to turn on the lights' }, cordPull);
      cordWrap = el('div', { class: 'dark-cord' },
        el('span', { class: 'dark-cord__string', 'aria-hidden': 'true' }),
        cordBtn);
      cordHint = el('p', { class: 'dark-cord__hint', text: t('dark.cordHint') || '(A tap works too.)' });
      ctx.ui.appendChild(page);
      ctx.ui.appendChild(clock);
      ctx.ui.appendChild(veil);
      ctx.ui.appendChild(cordWrap);
      ctx.ui.appendChild(cordHint);
      ctx.action('pull-lights', function () { pullLights(ctx); });
      ctx.action('play-record', function () { openAlbum(ctx); });
      /* Optional real downward drag on the cord */
      BDAY.ui.drag(cordBtn, {
        onMove: function (dx, dy) {
          if (pulled || ctx.phase() !== 'blank') return;
          cordWrap.classList.add('is-held');
          var y = dy >= 0 ? 84 * (1 - Math.exp(-dy / 84)) : 0;
          cordPull.style.transform = y ? 'translateY(' + y.toFixed(1) + 'px)' : '';
        },
        onEnd: function (dx, dy) {
          cordWrap.classList.remove('is-held');
          if (dy >= 40 && !pulled && ctx.phase() === 'blank') {
            pullLights(ctx);
          } else if (cordPull) {
            cordPull.style.transform = '';
          }
        }
      });
    },
    enter: function (ctx) {
      BDAY.ui.chrome.mode('off');
      if (!BDAY.countdown.locked()) return showBlank(ctx);
      if (veil) veil.hidden = true;
      if (cordWrap) cordWrap.hidden = true;
      if (cordHint) cordHint.classList.remove('is-on');
      ctx.phase('locked');
      page.hidden = true;
      clock.hidden = false;
      stopCount = BDAY.countdown.run({
        onTick: function (txt) { clock.querySelector('.album-time').textContent = txt; },
        onZero: function () { cancelTimer(); showBlank(ctx); }
      });
    },
    exit: function () { cancelTimer(); cancelHint(); },
    reset: function () {
      cancelTimer();
      cancelHint();
      pulled = false;
      if (veil) { veil.hidden = false; veil.classList.remove('is-lit'); }
      if (cordWrap) { cordWrap.hidden = false; cordWrap.classList.remove('is-pulled', 'is-gone', 'is-held'); }
      if (cordPull) cordPull.style.transform = '';
      if (cordBtn) cordBtn.removeAttribute('aria-disabled');
      if (cordHint) cordHint.classList.remove('is-on');
    },
    prepare: function () { BDAY.room.cue('warm', { ms: 0 }); }
  });
})(window.BDAY = window.BDAY || {});
