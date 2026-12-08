import { IconCheck } from '@tabler/icons-react';
import { cva } from 'class-variance-authority';
import * as React from 'react';

import { Spinner } from '~/components/ui/spinner';

import { cn } from '~/lib/utils';

type StepState = 'active' | 'completed' | 'inactive';
type StepperOrientation = 'horizontal' | 'vertical';

interface StepperContextValue {
  /** The active step; steps before it are done. */
  readonly value: number;
  readonly isLoading: boolean;
  readonly orientation: StepperOrientation;
}

const StepperContext = React.createContext<StepperContextValue>({
  value: 0,
  isLoading: false,
  orientation: 'horizontal',
});

const stepperVariants = cva('flex', {
  variants: {
    orientation: {
      horizontal: 'w-full flex-row items-center',
      vertical: 'flex-col',
    },
  },
});

const stepperItemVariants = cva('group/step flex gap-related', {
  variants: {
    orientation: {
      horizontal: 'items-center not-last:flex-1',
      vertical: 'items-stretch',
    },
  },
});

const stepperContentVariants = cva('flex min-w-0 flex-col gap-tight', {
  variants: {
    orientation: {
      horizontal: '',
      vertical: 'flex-1 group-not-last/step:pb-section',
    },
  },
});

const stepperSeparatorVariants = cva(
  'shrink-0 rounded-full bg-border transition-colors duration-feedback group-last/step:hidden group-data-[state=completed]/step:bg-primary-solid',
  {
    variants: {
      orientation: {
        horizontal: 'mx-related h-px flex-1',
        vertical: 'my-1 w-px flex-1',
      },
    },
  },
);

interface StepperProps extends React.ComponentProps<'div'> {
  /** The active step, 1-based; past the last step every step is done. */
  value: number;
  /** The active step is working: its indicator spins. */
  isLoading?: boolean;
  orientation?: StepperOrientation;
}

function Stepper({ value, isLoading = false, orientation = 'horizontal', className, ...props }: StepperProps) {
  return (
    <StepperContext value={{ value, isLoading, orientation }}>
      <div
        role='list'
        className={cn(stepperVariants({ orientation }), className)}
        data-orientation={orientation}
        data-slot='stepper'
        {...props}
      />
    </StepperContext>
  );
}

interface StepperItemProps extends React.ComponentProps<'div'> {
  step: number;
}

/**
 * A step: its numbered indicator, the children (a `StepperTitle`, and in a vertical stepper a `StepperDescription` and
 * the step's content), and the connector to the next step. Horizontal: one row; an item that is not the last grows to
 * fill it. Vertical: the indicator column on the left, the children beside it.
 */
function StepperItem({ step, className, children, ...props }: StepperItemProps) {
  const { value, isLoading: stepperLoading, orientation } = React.use(StepperContext);
  const state: StepState = step < value ? 'completed' : step === value ? 'active' : 'inactive';
  const isLoading = stepperLoading && state === 'active';

  return (
    <div
      role='listitem'
      aria-current={state === 'active' ? 'step' : undefined}
      className={cn(stepperItemVariants({ orientation }), className)}
      data-slot='stepper-item'
      data-state={state}
      data-loading={isLoading || undefined}
      {...props}>
      {orientation === 'vertical' ? (
        <div className='flex flex-col items-center'>
          <StepperIndicator step={step} loading={isLoading} />
          <StepperSeparator orientation={orientation} />
        </div>
      ) : (
        <StepperIndicator step={step} loading={isLoading} />
      )}
      <div data-slot='stepper-content' className={stepperContentVariants({ orientation })}>
        {children}
      </div>
      {orientation === 'horizontal' && <StepperSeparator orientation={orientation} />}
    </div>
  );
}

/**
 * `--stepper-indicator-size` (20px), so its centre sits on the first line of a `text-body` title (20px) without an
 * offset. Fills only, no rim:
 * todo `muted`, active `primary-subtle`, done `primary-solid`. A ring on a 20px circle antialiases unevenly in Safari
 * (see `RadioGroupItem`).
 */
function StepperIndicator({ step, loading }: { step: number; loading: boolean }) {
  return (
    <span
      className={cn(
        'relative flex size-(--stepper-indicator-size) shrink-0 items-center justify-center rounded-full text-caption font-medium tabular-nums transition-[background-color,color] duration-feedback',
        'bg-muted text-muted-foreground',
        'group-data-[state=active]/step:bg-primary-subtle group-data-[state=active]/step:text-primary-subtle-foreground',
        'group-data-[state=completed]/step:bg-primary-solid group-data-[state=completed]/step:text-primary-solid-foreground',
      )}
      data-slot='stepper-indicator'>
      <span className='transition-[opacity,scale] duration-feedback group-data-loading/step:scale-0 group-data-loading/step:opacity-0 group-data-[state=completed]/step:scale-0 group-data-[state=completed]/step:opacity-0'>
        {step}
      </span>
      <IconCheck
        aria-hidden='true'
        className='absolute size-icon-xs scale-0 opacity-0 transition-[opacity,scale] duration-feedback group-data-[state=completed]/step:scale-100 group-data-[state=completed]/step:opacity-100'
      />
      {loading && <Spinner className='absolute size-icon-xs' />}
    </span>
  );
}

/** Connects the step to the next one; brand once the step is done. Hidden on the last step. */
function StepperSeparator({ orientation }: { orientation: StepperOrientation }) {
  return <div aria-hidden='true' className={stepperSeparatorVariants({ orientation })} data-slot='stepper-separator' />;
}

function StepperTitle({ className, ...props }: React.ComponentProps<'h3'>) {
  return (
    <h3
      className={cn(
        'text-body font-medium text-foreground group-data-[state=inactive]/step:text-muted-foreground',
        className,
      )}
      data-slot='stepper-title'
      {...props}
    />
  );
}

function StepperDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return <p className={cn('text-body text-muted-foreground', className)} data-slot='stepper-description' {...props} />;
}

export { Stepper, StepperDescription, StepperItem, StepperTitle };
