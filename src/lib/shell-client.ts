import {
  evenBoundaries,
  growthLinePaths,
  labelLetters,
  locate,
  magnify,
  ribGeometry,
  shellSpecs,
  widen,
  type Orientation,
} from './shell';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const advancesIn = (element: SVGElement) => (element.dataset.advances ?? '').split(' ').map(Number);

function setUpShell(svg: SVGSVGElement) {
  const spec = shellSpecs[svg.dataset.orientation as Orientation];
  const ribs = [...svg.querySelectorAll<SVGGElement>('[data-rib]')].map((element) => ({
    element,
    advances: advancesIn(element),
    lit: element.querySelector<SVGPathElement>('.lit')!,
    shade: element.querySelector<SVGPathElement>('.shade')!,
    word: element.querySelector<SVGGElement>('.word')!,
    letters: [...element.querySelectorAll<SVGGElement>('.word > *')],
  }));
  const lines = [...svg.querySelectorAll<SVGPathElement>('[data-growth-line]')];
  const groups = [...svg.querySelectorAll<SVGGElement>('[data-group]')].map((element) => ({
    letters: [...element.children],
    advances: advancesIn(element),
    first: Number(element.dataset.first),
    last: Number(element.dataset.last),
  }));

  const rest = evenBoundaries(ribs.length);
  const strength = ribs.length > 8 ? 3.2 : 0.7;
  let current = rest;
  let target = rest;
  let frame = 0;
  let previousTime = 0;

  const draw = () => {
    ribs.forEach((rib, index) => {
      const geometry = ribGeometry(spec, rib.advances, current[index]!, current[index + 1]!);
      rib.lit.setAttribute('d', geometry.lit);
      rib.shade.setAttribute('d', geometry.shade);
      rib.word.setAttribute('transform', geometry.word);
      rib.letters.forEach((letter, position) =>
        letter.setAttribute('transform', geometry.letters[position]!),
      );
    });
    growthLinePaths(spec, current).forEach((path, index) => lines[index]?.setAttribute('d', path));
    groups.forEach(({ letters, advances, first, last }) => {
      const transforms = labelLetters(spec, advances, current[first]!, current[last + 1]!);
      letters.forEach((letter, position) => letter.setAttribute('transform', transforms[position]!));
    });
  };

  const tick = (time: number) => {
    const elapsed = Math.min(time - previousTime, 50);
    const ease = 1 - Math.exp(-elapsed / 90);
    let moving = false;

    previousTime = time;
    current = current.map((value, index) => {
      const distance = target[index]! - value;
      if (Math.abs(distance) < 0.0002) return target[index]!;
      moving = true;
      return value + distance * ease;
    });
    draw();
    frame = moving ? requestAnimationFrame(tick) : 0;
  };

  const moveTo = (boundaries: number[]) => {
    target = boundaries;

    if (reducedMotion.matches) {
      current = target;
      draw();
    } else if (!frame) {
      previousTime = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  const activate = (isActive: (index: number) => boolean) =>
    ribs.forEach(({ element }, index) => element.classList.toggle('is-active', isActive(index)));

  const close = () => {
    activate(() => false);
    moveTo(rest);
  };

  const followPointer = (event: PointerEvent) => {
    const matrix = svg.getScreenCTM();
    if (!matrix) return;

    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    const position = locate(spec, point.x, point.y);
    if (!position) {
      close();
      return;
    }

    const rib = target.findIndex((boundary) => boundary > position.boundary) - 1;
    const group = groups.find(({ first, last }) => rib >= first && rib <= last);
    if (group && position.onLabels) {
      activate((index) => index >= group.first && index <= group.last);
      moveTo(widen(ribs.length, group.first, group.last, 4));
      return;
    }

    const boundaries = magnify(rest, position.boundary, strength);
    const active = boundaries.findIndex((boundary) => boundary > position.boundary) - 1;
    activate((index) => index === active);
    moveTo(boundaries);
  };

  svg.addEventListener('pointermove', followPointer);
  svg.addEventListener('pointerdown', followPointer);
  svg.addEventListener('pointerleave', (event) => {
    // A tap keeps the rib open until the next tap.
    if (event.pointerType === 'mouse') close();
  });

  ribs.forEach(({ element }, index) => {
    if (!element.closest('a')) return;
    element.closest('a')!.addEventListener('focus', (event) => {
      if (!(event.currentTarget as Element).matches(':focus-visible')) return;
      activate((other) => other === index);
      moveTo(widen(ribs.length, index, index, 1.7));
    });
    element.closest('a')!.addEventListener('blur', close);
  });

  // The shell opens when it comes into view.
  const open = () => {
    svg.classList.add('is-ready');
    moveTo(rest);
  };

  if (reducedMotion.matches) {
    open();
    return;
  }

  current = rest.map((value) => 0.5 + (value - 0.5) * 0.1);
  draw();
  new IntersectionObserver(
    (entries, observer) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      open();
    },
    { threshold: 0.25 },
  ).observe(svg);
}

document.querySelectorAll<SVGSVGElement>('svg[data-shell]').forEach(setUpShell);
