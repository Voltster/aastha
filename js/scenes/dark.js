/* The scrapbook cover keeps the original scene id so existing links and replays still work. */
(function (BDAY) {
  'use strict';
  var el = BDAY.util.el, svg = BDAY.util.svg;
  var open, page, clock, stopCount;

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

  function reveal(ctx) {
    ctx.phase('ready');
    page.hidden = false;
    clock.hidden = true;
    open.removeAttribute('aria-disabled');
    BDAY.ui.say(page.querySelector('h1').textContent);
    if (ctx.entry.trigger) BDAY.ui.show(open, { focus: true });
  }

  function cancelTimer() {
    if (stopCount) stopCount();
    stopCount = null;
  }

  BDAY.scene('dark', {
    phases: ['ready', 'locked', 'lighting'],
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
      ctx.ui.appendChild(page);
      ctx.ui.appendChild(clock);
      ctx.action('play-record', function () { openAlbum(ctx); });
    },
    enter: function (ctx) {
      BDAY.ui.chrome.mode('off');
      if (!BDAY.countdown.locked()) return reveal(ctx);
      ctx.phase('locked');
      page.hidden = true;
      clock.hidden = false;
      stopCount = BDAY.countdown.run({
        onTick: function (txt) { clock.querySelector('.album-time').textContent = txt; },
        onZero: function () { cancelTimer(); reveal(ctx); }
      });
    },
    exit: cancelTimer,
    reset: cancelTimer,
    prepare: function () { BDAY.room.cue('warm', { ms: 0 }); }
  });
})(window.BDAY = window.BDAY || {});
