/** `--ease-spring` for Web Animations, which take no `var()`; `ease-out` before the theme loads. */
export const springEasing = () =>
  getComputedStyle(document.documentElement).getPropertyValue('--ease-spring').trim() || 'ease-out';

const timingKeys = new Set(['offset', 'computedOffset', 'easing', 'composite']);

const animatedProperties = (keyframes: Keyframe[] | PropertyIndexedKeyframes) => [
  ...new Set(
    (Array.isArray(keyframes) ? keyframes.flatMap(Object.keys) : Object.keys(keyframes))
      .filter((key) => !timingKeys.has(key))
      .map((key) => key.replace(/[A-Z]/g, '-$&').toLowerCase()),
  ),
];

const holdAnimation = (element: HTMLElement, animation: Animation, properties: readonly string[]) => {
  const computed = getComputedStyle(element);
  const reached = properties.map((property) => [property, computed.getPropertyValue(property)] as const);
  for (const [property, value] of reached) element.style.setProperty(property, value);
  animation.cancel();
};

/**
 * A Web Animation that ends in inline styles: finished or stopped, the element keeps the values it reached, so the
 * next animation starts from there. `finished` resolves either way.
 */
export function animateTo(
  element: HTMLElement,
  keyframes: Keyframe[] | PropertyIndexedKeyframes,
  options: KeyframeAnimationOptions,
) {
  const properties = animatedProperties(keyframes);
  const animation = element.animate(keyframes, { ...options, fill: 'both' });
  const settle = () => {
    if (animation.playState !== 'idle') holdAnimation(element, animation, properties);
  };
  return { finished: animation.finished.then(settle, () => {}), stop: settle };
}

export function findCascadeRows(container: Element | null) {
  const rows = container?.querySelectorAll(':scope > :not([data-row-group]), :scope > [data-row-group] > *') ?? [];
  return [...rows].filter((row): row is HTMLElement => row instanceof HTMLElement);
}

type CascadePreset = {
  readonly from: Keyframe;
  readonly delay: number;
  readonly step: number;
  readonly duration: number;
  readonly easing: string;
};

const cascadedProperties = ['opacity', 'transform', 'filter'] as const;

export function cascadeRows(rows: readonly HTMLElement[], preset: CascadePreset) {
  const { from, delay, step, duration, easing } = preset;
  const animations = rows.map((row, index) => {
    for (const property of cascadedProperties) row.style.removeProperty(property);
    const animation = row.animate(
      [
        { opacity: 0, ...from },
        { opacity: 1, transform: 'none', filter: 'none' },
      ],
      {
        duration,
        easing,
        delay: delay + index * step,
        fill: 'backwards',
      },
    );
    return { row, animation };
  });
  return {
    stop: () => {
      for (const { animation } of animations) animation.cancel();
    },
    hold: () => {
      for (const { row, animation } of animations)
        if (animation.playState === 'running') holdAnimation(row, animation, cascadedProperties);
    },
  };
}
