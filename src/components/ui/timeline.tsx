import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { cva } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '~/lib/utils';

type TimelineOrientation = 'horizontal' | 'vertical';

interface TimelineContextValue {
  /** The last reached step; it and the steps before it are completed. */
  readonly value: number;
  readonly orientation: TimelineOrientation;
}

const TimelineContext = React.createContext<TimelineContextValue>({ value: 0, orientation: 'vertical' });

const timelineVariants = cva('flex', {
  variants: {
    orientation: {
      horizontal: 'w-full flex-row overflow-x-auto',
      vertical: 'flex-col',
    },
  },
});

const timelineItemVariants = cva('group/timeline-item grid flex-1', {
  variants: {
    orientation: {
      horizontal: 'min-w-40 grid-rows-[var(--timeline-marker-size)_auto] gap-y-section',
      vertical: 'grid-cols-[var(--timeline-marker-size)_1fr] gap-x-section',
    },
  },
});

const timelineTrackVariants = cva('flex items-center', {
  variants: {
    orientation: {
      horizontal: 'flex-row',
      vertical: 'flex-col',
    },
  },
});

const timelineSeparatorVariants = cva(
  'flex-1 bg-primary-subtle group-last/timeline-item:hidden data-completed:bg-primary-solid',
  {
    variants: {
      orientation: {
        horizontal: 'mx-0.5 h-0.5',
        vertical: 'my-0.5 w-0.5',
      },
    },
  },
);

const timelineBodyVariants = cva('flex min-w-0 flex-col gap-tight', {
  variants: {
    orientation: {
      horizontal: 'group-not-last/timeline-item:pe-(--timeline-step-x)',
      vertical: 'group-not-last/timeline-item:pb-(--timeline-step)',
    },
  },
});

const timelineDateVariants = cva('block text-caption text-muted-foreground', {
  variants: {
    orientation: {
      horizontal: '',
      vertical: 'max-sm:h-(--text-caption--line-height)',
    },
  },
});

interface TimelineProps extends React.ComponentProps<'div'> {
  /** The last reached step, 1-based. */
  value?: number;
  orientation?: TimelineOrientation;
}

function Timeline({ value = 1, orientation = 'vertical', className, ...props }: TimelineProps) {
  return (
    <TimelineContext value={{ value, orientation }}>
      <div
        data-slot='timeline'
        className={cn(timelineVariants({ orientation }), className)}
        data-orientation={orientation}
        {...props}
      />
    </TimelineContext>
  );
}

interface TimelineItemProps extends React.ComponentProps<'div'> {
  step: number;
}

/**
 * An event: its marker and the line to the next event, then the children (`TimelineDate`, `TimelineTitle`,
 * `TimelineContent`: a date above a title in `body`, the content muted under it). A reached event takes the brand edge;
 * the line turns brand once the next one is reached. The marker and its line form a track (a column, or a row in a
 * horizontal timeline) `--spacing-section` from the content; the line stops 2px short of each marker. A horizontal
 * timeline scrolls when its events are narrower than `min-w-40` apiece.
 */
function TimelineItem({ step, className, children, ...props }: TimelineItemProps) {
  const { value: reachedStep, orientation } = React.use(TimelineContext);

  return (
    <div
      data-slot='timeline-item'
      className={cn(timelineItemVariants({ orientation }), className)}
      data-completed={step <= reachedStep || undefined}
      {...props}>
      <div className={timelineTrackVariants({ orientation })}>
        <div
          data-slot='timeline-indicator'
          aria-hidden='true'
          className='size-(--timeline-marker-size) shrink-0 rounded-full border-2 border-primary-border group-data-completed/timeline-item:border-primary-solid'
        />
        <div
          data-slot='timeline-separator'
          aria-hidden='true'
          data-completed={step < reachedStep || undefined}
          className={timelineSeparatorVariants({ orientation })}
        />
      </div>
      <div className={timelineBodyVariants({ orientation })}>{children}</div>
    </div>
  );
}

function TimelineDate({ className, render, ...props }: useRender.ComponentProps<'time'>) {
  const { orientation } = React.use(TimelineContext);

  return useRender({
    defaultTagName: 'time',
    render,
    state: { slot: 'timeline-date' },
    props: mergeProps<'time'>({ className: cn(timelineDateVariants({ orientation }), className) }, props),
  });
}

function TimelineTitle({ className, ...props }: React.ComponentProps<'h3'>) {
  return (
    <h3 data-slot='timeline-title' className={cn('text-body font-medium text-foreground', className)} {...props} />
  );
}

function TimelineContent({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot='timeline-content' className={cn('text-body text-muted-foreground', className)} {...props} />;
}

export { Timeline, TimelineContent, TimelineDate, TimelineItem, TimelineTitle };
