import * as React from 'react';

import { animateTo, cascadeRows, findCascadeRows, springEasing } from '~/lib/animate';

/** What the shell shows: the tabs, the "More" panel, or a docked `ActionBar`. */
type View = 'tabs' | 'panel' | 'dock';

type ShellLayers = { readonly tabs: HTMLElement; readonly panel: HTMLElement; readonly dock: HTMLElement };

type ShellState = {
  readonly view: View;
  readonly bar: string | null;
  readonly page: string | null;
  readonly depth: number;
};

type Morph = {
  readonly shell: HTMLElement;
  readonly layers: ShellLayers;
  readonly from: ShellState;
  readonly to: ShellState;
  readonly labels: boolean;
  readonly morphing: React.RefObject<boolean>;
  readonly refit: React.RefObject<() => void>;
  readonly track: <T extends { stop: () => void }>(animation: T) => T;
  readonly isCancelled: () => boolean;
  readonly stop: () => void;
};

// The morph, after Danny Williams's morphing menu: the shell squeezes for 70ms, then springs to the size of what it
// shows next (the dock, close in size to the tabs, skips the squeeze). The old content shrinks to 80% and blurs out as
// it squeezes; the new content cascades in, rising and sharpening, as the shell opens. The shell springs, so a quick
// open-close turns around from where it is.
// A tab bar is tapped all day: the whole morph settles in under 400ms.
const squeeze = { duration: 70, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' } as const;
const opening = { duration: 290 } as const;
const closing = { duration: 300 } as const;
const leave = { opacity: '0', transform: 'scale(0.8)', filter: 'blur(8px)' } as const;
const rest = { opacity: '1', transform: 'none', filter: 'blur(0px)' } as const;
const leaveTransition = { duration: 100, easing: 'ease-out' } as const;
const fade = { duration: 150, easing: 'ease-out' } as const;
const returnTransition = { duration: 180, delay: 50, easing: 'ease-out' } as const;
/**
 * How each layer's items cascade in (ms). The panel's rows wait for the squeeze and rise, with a little overshoot,
 * into a shell growing several rows tall. The dock swaps with the tabs at the same height and about the same width: no
 * squeeze, and its buttons start with the shell, rising a little on `ease-enter`. A docked bar that replaces another
 * cascades in the same way.
 */
const cascade = {
  panel: {
    from: { transform: 'translateY(24px)', filter: 'blur(2px)' },
    delay: 90,
    step: 15,
    duration: 260,
    easing: 'cubic-bezier(0.34, 1.3, 0.64, 1)',
  },
  dock: {
    from: { transform: 'translateY(8px)', filter: 'blur(2px)' },
    delay: 0,
    step: 15,
    duration: 250,
    easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
  },
} as const;
/**
 * Between the panel's pages (a `BottomNavMoreGroup` opened, Back), as a `DrawerStack`: the rows that leave blur out
 * toward the side they go, the next page's cascade in from the other, and the shell springs to its height
 * (`useFitShell`'s `resizing`). Deeper comes from the right.
 */
const pageLeave = { x: 16, blur: 2, duration: 120, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' } as const;
const pageEnter = (side: 1 | -1) =>
  ({
    from: { transform: `translateX(${24 * side}px)`, filter: 'blur(4px)' },
    delay: 40,
    step: 20,
    duration: 300,
    easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
  }) as const;
/** The tabs coming back from the dock: at once, as the shell springs. */
const dockReturnTransition = { duration: 200, easing: 'ease-out' } as const;

/** The page of the panel that shows. */
function findActivePage(panel: HTMLElement) {
  return panel.querySelector<HTMLElement>(':scope > [data-slot=bottom-nav-panel-page][data-active]');
}

function findPanelPage(panel: HTMLElement, page: string) {
  return panel.querySelector<HTMLElement>(`:scope > [data-page="${CSS.escape(page)}"]`);
}

function shownLayer({ layers, to }: Morph) {
  return layers[to.view];
}

function hiddenLayers({ layers, to }: Morph) {
  return (Object.keys(layers) as View[]).filter((view) => view !== to.view).map((view) => layers[view]);
}

/**
 * The layer's items rise in one after another, blurred, as the shell opens: the panel's rows, or the docked toolbar's
 * row (not one on its way out). When one ends the item is simply its own style again; inline styles would set off a
 * `Button`'s own transitions.
 */
function cascadeLayer(morph: Morph, view: 'panel' | 'dock') {
  const layer = morph.layers[view];
  const container =
    view === 'panel'
      ? findActivePage(layer)
      : layer.querySelector(
          '[data-slot=action-bar]:not([data-exiting]) [data-slot=action-bar-content]:not([data-exiting])',
        );
  morph.track(cascadeRows(findCascadeRows(container), cascade[view]));
}

/** Hidden by now: shown again, out of the flow, until its rows are gone. */
function leavePage(page: HTMLElement, side: 1 | -1) {
  Object.assign(page.style, { display: 'flex', position: 'absolute', inset: '0 0 auto 0' });
  page.inert = true;
  const { x, blur, duration, easing } = pageLeave;
  const out = findCascadeRows(page).map((row) =>
    row.animate(
      [
        { opacity: 1, transform: 'none', filter: 'none' },
        { opacity: 0, transform: `translateX(${-x * side}px)`, filter: `blur(${blur}px)` },
      ],
      { duration, easing, fill: 'forwards' },
    ),
  );
  const reset = () => {
    for (const animation of out) animation.cancel();
    Object.assign(page.style, { display: '', position: '', inset: '' });
    page.inert = false;
  };
  const timer = setTimeout(reset, duration);
  return {
    stop: () => {
      clearTimeout(timer);
      reset();
    },
  };
}

/** Another page of the panel: the shell springs to it (`useFitShell`); the old page's rows blur out over it. */
function turnPanelPage(morph: Morph, reduced: boolean) {
  const { layers, from, to } = morph;
  layers.panel.scrollTop = 0;
  const outgoing = from.page === null ? null : findPanelPage(layers.panel, from.page);
  const incoming = findActivePage(layers.panel);
  if (reduced || incoming === null) return;
  const side = to.depth > from.depth ? 1 : -1;
  if (outgoing !== null) morph.track(leavePage(outgoing, side));
  morph.track(cascadeRows(findCascadeRows(incoming), pageEnter(side)));
}

/**
 * Another bar docked in place of the last: its items cascade in, the shell springs to it from where it is (a morph
 * this cut short included).
 */
function swapDockedBar(morph: Morph, reduced: boolean) {
  morph.refit.current();
  if (!reduced) cascadeLayer(morph, 'dock');
}

function holdView(morph: Morph) {
  for (const layer of hiddenLayers(morph)) layer.style.opacity = '0';
  shownLayer(morph).style.opacity = '1';
}

/** No squeeze, no blur, no cascade: the layers fade, the fit jumps. */
function fadeLayers(morph: Morph) {
  for (const layer of hiddenLayers(morph)) morph.track(animateTo(layer, { opacity: '0' }, fade));
  morph.track(animateTo(shownLayer(morph), { opacity: '1' }, fade));
}

function morphLayers(morph: Morph) {
  const { shell, layers, from, to, labels, morphing, refit } = morph;
  const shown = shownLayer(morph);
  // The layer whose size the shell takes: with labels a docked bar fills the tabs' box, so the shell sizes to them.
  const sizedBy = to.view === 'dock' && labels ? layers.tabs : shown;
  morphing.current = true;
  // Rows rising from below would make the panel scrollable mid-morph; it scrolls once they land.
  layers.panel.style.overflowY = 'hidden';
  const start = { width: shell.offsetWidth, height: shell.offsetHeight };
  Object.assign(shell.style, { width: `${start.width}px`, height: `${start.height}px` });

  const docking = from.view === 'dock' || to.view === 'dock';
  const easing = springEasing();
  const spring = () => {
    const target = {
      width: [`${shell.offsetWidth}px`, `${sizedBy.offsetWidth}px`],
      height: [`${shell.offsetHeight}px`, `${sizedBy.offsetHeight}px`],
    };
    void morph
      .track(animateTo(shell, target, { ...(to.view === 'tabs' ? closing : opening), easing }))
      .finished.then(() => {
        if (morph.isCancelled()) return;
        morphing.current = false;
        layers.panel.style.overflowY = '';
        // The layer may have changed size during the morph.
        refit.current();
      });
  };
  if (docking) spring();
  else {
    const squeezed = { width: Math.min(start.width * 0.75, 200), height: 32 };
    const size = (box: { width: number; height: number }) => ({ width: `${box.width}px`, height: `${box.height}px` });
    void morph.track(animateTo(shell, [size(start), size(squeezed)], squeeze)).finished.then(() => {
      if (!morph.isCancelled()) spring();
    });
  }

  for (const layer of hiddenLayers(morph)) morph.track(animateTo(layer, leave, leaveTransition));
  if (to.view === 'tabs') morph.track(animateTo(shown, rest, docking ? dockReturnTransition : returnTransition));
  else {
    // The layer shows at once; its items cascade in.
    Object.assign(shown.style, rest);
    cascadeLayer(morph, to.view);
  }
}

function startMorph(morph: Omit<Morph, 'track' | 'isCancelled' | 'stop'>): Morph {
  let cancelled = false;
  const running: Array<{ stop: () => void }> = [];
  return {
    ...morph,
    track: (animation) => (running.push(animation), animation),
    isCancelled: () => cancelled,
    stop: () => {
      cancelled = true;
      morph.morphing.current = false;
      morph.layers.panel.style.overflowY = '';
      for (const animation of running) animation.stop();
    },
  };
}

function runMorph(morph: Morph, reduced: boolean) {
  const { from, to } = morph;
  if (from.view !== to.view) return reduced ? fadeLayers(morph) : morphLayers(morph);
  if (to.view === 'panel' && from.page !== to.page) return turnPanelPage(morph, reduced);
  if (to.view === 'dock' && from.bar !== to.bar) return swapDockedBar(morph, reduced);
  holdView(morph);
}

function useShellMorph({
  shell,
  tabs,
  panel,
  dock,
  view,
  bar,
  page,
  depth,
  labels,
  reduced,
}: {
  shell: React.RefObject<HTMLElement | null>;
  tabs: HTMLElement | null;
  panel: HTMLElement | null;
  dock: HTMLElement | null;
  view: View;
  bar: string | null;
  page: string | null;
  depth: number;
  labels: boolean;
  reduced: boolean;
}) {
  const previous = React.useRef<ShellState>({ view: 'tabs', bar: null, page: null, depth: 0 });
  const morphing = React.useRef(false);
  const refit = React.useRef<() => void>(() => {});

  React.useLayoutEffect(() => {
    const element = shell.current;
    if (element === null || tabs === null || panel === null || dock === null) return;
    const from = previous.current;
    const to = { view, bar, page, depth };
    previous.current = to;
    const morph = startMorph({ shell: element, layers: { tabs, panel, dock }, from, to, labels, morphing, refit });
    runMorph(morph, reduced);
    return morph.stop;
  }, [shell, view, bar, page, depth, labels, reduced, tabs, panel, dock]);

  return { morphing, refit };
}

export { findActivePage, useShellMorph, type View };
