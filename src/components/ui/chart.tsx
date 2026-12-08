import * as React from 'react';
import * as RechartsPrimitive from 'recharts';
import type { LegendPayload, TooltipPayload, TooltipPayloadEntry } from 'recharts';

import { useLocale } from '~/components/ui/locale';
import { cn } from '~/lib/utils';

/** Per series key: its label for tooltip and legend, and its color, exposed as `--color-<key>`. */
export type ChartConfig = Record<string, { label?: React.ReactNode; color?: string }>;

const ChartContext = React.createContext<ChartConfig | null>(null);

function useChartConfig() {
  const config = React.use(ChartContext);
  if (!config) throw new Error('ChartTooltipContent and ChartLegendContent need a <ChartContainer />');
  return config;
}

/** Recharts in our type; `config` names each series and sets `--color-<key>` for its fill or stroke. */
function ChartContainer({
  className,
  style,
  children,
  config,
  ...props
}: React.ComponentProps<'div'> & {
  config: ChartConfig;
  children: React.ComponentProps<typeof RechartsPrimitive.ResponsiveContainer>['children'];
}) {
  const colors = Object.fromEntries(
    Object.entries(config).flatMap(([key, { color }]) => (color ? [[`--color-${key}`, color]] : [])),
  );
  return (
    <ChartContext value={config}>
      <div
        data-slot='chart'
        style={{ ...colors, ...style }}
        className={cn(
          "flex aspect-video justify-center text-caption [&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-hidden [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border [&_.recharts-sector]:outline-hidden [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-surface]:outline-hidden",
          className,
        )}
        {...props}>
        <RechartsPrimitive.ResponsiveContainer>{children}</RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext>
  );
}

const ChartTooltip = RechartsPrimitive.Tooltip;

/**
 * The hovered point: its label, then one row per series with its color, name and value. Recharts passes `active`,
 * `payload` and `label`; `locale` formats the values (BCP 47, default `en-US`).
 */
function ChartTooltipContent({
  active,
  payload,
  label,
  locale: localeProp,
  className,
}: {
  active?: boolean;
  payload?: TooltipPayload;
  label?: string | number;
  locale?: string;
  className?: string;
}) {
  const locale = localeProp ?? useLocale().locale;
  const config = useChartConfig();
  if (!active || !payload?.length) return null;

  const title = typeof label === 'string' ? (config[label]?.label ?? label) : label;
  return (
    <div
      className={cn(
        'grid min-w-32 items-start gap-(--chart-tooltip-pad-y) rounded-tooltip bg-popover px-(--chart-tooltip-pad-x) py-(--chart-tooltip-pad-y) text-caption text-popover-foreground shadow-popup',
        className,
      )}>
      {title !== undefined && title !== '' && <div className='font-medium'>{title}</div>}
      <div className='grid gap-(--chart-tooltip-pad-y)'>
        {payload
          .filter((item) => item.type !== 'none')
          .map((item, index) => {
            const series = seriesConfig(config, item, `${item.name ?? item.dataKey ?? 'value'}`);
            const color: unknown = item.payload?.fill ?? item.color;
            return (
              <div key={index} className='flex w-full items-center gap-related'>
                <div
                  className='size-2 shrink-0 rounded-full bg-(--color-bg)'
                  style={{ '--color-bg': color } as React.CSSProperties}
                />
                <div className='flex flex-1 items-center justify-between gap-section leading-none'>
                  <span className='text-muted-foreground'>{series?.label ?? item.name}</span>
                  {item.value != null && (
                    <span className='font-mono font-medium text-foreground tabular-nums'>
                      {typeof item.value === 'number' ? item.value.toLocaleString(locale) : String(item.value)}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}

/** Recharts' legend, in series order: Recharts sorts it by name unless `itemSorter` is `null`. */
function ChartLegend({ itemSorter = null, ...props }: React.ComponentProps<typeof RechartsPrimitive.Legend>) {
  return <RechartsPrimitive.Legend itemSorter={itemSorter} {...props} />;
}

/** One color square and label per series. Recharts passes `payload` and `verticalAlign`. */
function ChartLegendContent({
  payload,
  verticalAlign = 'bottom',
  className,
}: {
  payload?: ReadonlyArray<LegendPayload>;
  verticalAlign?: 'top' | 'middle' | 'bottom';
  className?: string;
}) {
  const config = useChartConfig();
  if (!payload?.length) return null;

  return (
    <div
      className={cn(
        'flex flex-wrap items-center justify-center gap-x-section gap-y-related',
        verticalAlign === 'top' ? 'pb-section' : 'pt-section',
        className,
      )}>
      {payload
        .filter((item) => item.type !== 'none')
        .map((item, index) => (
          <div key={index} className='flex items-center gap-control-gap'>
            <div className='size-2 shrink-0 rounded-full' style={{ backgroundColor: item.color }} />
            {
              seriesConfig(config, item, `${typeof item.dataKey === 'function' ? 'value' : (item.dataKey ?? 'value')}`)
                ?.label
            }
          </div>
        ))}
    </div>
  );
}

/** The series config for a tooltip or legend item: by the string at `key` on the item or its datum, else by `key`. */
function seriesConfig(config: ChartConfig, item: TooltipPayloadEntry | LegendPayload, key: string) {
  const datum: unknown = item.payload;
  const named = stringAt(item, key) ?? (typeof datum === 'object' && datum !== null ? stringAt(datum, key) : undefined);
  return named !== undefined && named in config ? config[named] : config[key];
}

function stringAt(object: object, key: string): string | undefined {
  const value: unknown = Reflect.get(object, key);
  return typeof value === 'string' ? value : undefined;
}

export { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent };
