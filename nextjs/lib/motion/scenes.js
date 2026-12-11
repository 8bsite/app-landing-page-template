// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:listen
  motionKit.scene('listen', () => {
    const root = document.getElementById('listen');
    const voice = root.querySelector('.listen__panel--voice');
    const read = root.querySelector('.listen__panel--read');
    const voiceTrack = root.querySelector('.listen__track--voice');
    const rows = [...root.querySelectorAll('.listen__track--read > .listen__row')];
    const wide = matchMedia('(min-width: 48rem)');
    const pairs = rows.map((row, index) => {
      const clone = row.cloneNode(true);
      clone.classList.add('listen__row--voice');
      const text = clone.querySelector('.m-caption__text');
      const words = text.textContent.trim().split(/\s+/);
      text.textContent = '';
      words.forEach((word, i) => {
        const span = document.createElement('span');
        span.className = 'listen__word';
        span.style.setProperty('--h', (0.45 + 0.55 * Math.abs(Math.sin(i * 1.7 + word.length))).toFixed(2));
        span.textContent = word;
        text.append(span, i < words.length - 1 ? ' ' : '');
      });
      motionKit.set(clone, { '--i': index, '--n': rows.length });
      voiceTrack.append(clone);
      return [row, clone];
    });
    root.querySelectorAll('.listen__wave > i').forEach((bar, index) => motionKit.set(bar, { '--listen-k': index }));
    motionKit.measure(() => pairs.forEach(([row, clone]) => {
      const shift = wide.matches
        ? { '--listen-dx': `${-(row.offsetLeft - read.offsetWidth + row.offsetWidth + 32)}px`, '--listen-dy': '0px' }
        : { '--listen-dx': '0px', '--listen-dy': `${voice.offsetHeight}px` };
      motionKit.set(row, shift);
      motionKit.set(clone, shift);
    }));
  });

  // scene-script:calls
  motionKit.scene('calls', () => {
    const root = document.getElementById('calls');
    const list = root.querySelector('.calls__list');
    const items = [...list.children];
    const first = items[0], last = items[items.length - 1];
    motionKit.measure(() => {
      const at = motionKit.box(list), top = motionKit.box(first), end = motionKit.box(last);
      motionKit.set(root, { '--calls-top': `${top.y - at.y}px`, '--calls-span': `${end.y + end.h - top.y}px` });
    });
  });

  // scene-script:tune
  motionKit.scene('tune', () => {
    const root = document.getElementById('tune');
    const stage = root.querySelector('.tune__stage');
    const thumbs = [...root.querySelectorAll('.tune__slider > .tune__thumb')];
    const offset = (element, stop) => {
      let x = 0, y = 0;
      for (let node = element; node && node !== stop; node = node.offsetParent) { x += node.offsetLeft; y += node.offsetTop; }
      return { x, y };
    };
    const order = [...document.querySelectorAll('[data-8b-section]')].filter(section => section.getAttribute('data-8b-section') !== 'navigation');
    const calls = order[order.indexOf(root) - 1]?.id === 'calls' ? order[order.indexOf(root) - 1] : null;
    const aside = calls?.querySelector('.calls__aside');
    const sticky = calls?.querySelector('.calls__sticky');
    const screen = calls?.querySelector('.phone__screen');
    const handoff = aside && sticky && screen;
    motionKit.measure(() => {
      thumbs.forEach(thumb => motionKit.set(thumb, { '--tune-track': `${thumb.parentElement.offsetWidth}px` }));
      if (!handoff) return;
      const startScroll = offset(root).y - innerHeight;
      const asideAt = offset(aside);
      const style = getComputedStyle(sticky);
      const released = asideAt.y + aside.offsetHeight - sticky.offsetHeight - startScroll;
      const fromBottom = style.top === 'auto' && style.bottom !== 'auto';
      const stickyY = fromBottom
        ? Math.min(released, innerHeight - (parseFloat(style.bottom) || 0) - sticky.offsetHeight)
        : Math.min(Math.max(asideAt.y - startScroll, parseFloat(style.top) || 0), released);
      const inner = offset(screen, sticky);
      const stageAt = offset(stage);
      motionKit.set(stage, {
        '--tune-x': `${asideAt.x + inner.x + screen.offsetWidth / 2 - (stageAt.x + stage.offsetWidth / 2)}px`,
        '--tune-y': `${stickyY + inner.y + screen.offsetHeight / 2 - (stageAt.y - startScroll + stage.offsetHeight / 2)}px`,
        '--tune-s': innerWidth < 768 ? 0.12 : Math.max(0.16, screen.offsetWidth / stage.offsetWidth)
      });
    });
    if (handoff) root.setAttribute('data-handoff', '');
  });

  // scene-script:rooms
  motionKit.scene('rooms', () => {
    const root = document.getElementById('rooms');
    const track = root.querySelector('.rooms__track');
    const places = [...track.querySelectorAll('.rooms__place')];
    const wide = matchMedia('(min-width: 48rem)');
    places.forEach(place => {
      const talk = [...place.querySelectorAll('.rooms__talk > *')];
      talk.forEach((line, j) => motionKit.set(line, { '--rooms-j': j }));
      motionKit.set(place, { '--rooms-span': 0.5 + 0.3 * Math.max(0, talk.length - 1) });
    });
    motionKit.measure(() => {
      const width = track.scrollWidth;
      const travel = Math.max(0, width - innerWidth);
      motionKit.set(root, { '--rooms-travel': `${travel}px`, '--rooms-dash': 1 - Math.min(0.9, (innerWidth * 0.6) / width) });
      const end = wide.matches ? 0.66 : 0.4;
      places.forEach(place => {
        const left = motionKit.box(place).x;
        const a = (left - innerWidth) / (travel || 1), b = (left - innerWidth * end) / (travel || 1);
        motionKit.set(place, { '--rooms-a': a, '--rooms-k': 1 / (b - a) });
      });
    });
  });

  // scene-script:setup
  motionKit.scene('setup', () => {
    const steps = document.getElementById('setup').querySelector('.setup__steps');
    const cards = [...steps.children];
    motionKit.measure(() => {
      const gap = parseFloat(getComputedStyle(steps).rowGap) || 0;
      let natural = 0;
      cards.slice(0, -1).forEach((card, index) => {
        natural += card.offsetHeight + gap;
        const stuck = parseFloat(getComputedStyle(cards[index + 1]).top) || 0;
        motionKit.set(card, { '--setup-from': `${natural}px`, '--setup-to': `${natural - stuck}px` });
      });
    });
  });
}
