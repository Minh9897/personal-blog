'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';

export interface QuantizationFigureProps {
  caption?: string | null;
  initialBits?: number | string | null;
}

type RoundingMode = 'nearest' | 'stochastic';

const DOMAIN_END = 3;
const SAMPLE_COUNT = 180;
const MAX_DRAWS = 400;
const DRAW_INTERVAL_MS = 90;

const CHART_WIDTH = 720;
const CHART_HEIGHT = 280;
const PAD = { left: 42, right: 16, top: 18, bottom: 28 };
const PLOT_WIDTH = CHART_WIDTH - PAD.left - PAD.right;
const PLOT_HEIGHT = CHART_HEIGHT - PAD.top - PAD.bottom;

function clampBits(value: number | string | null | undefined): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return 3;
  return Math.min(8, Math.max(1, Math.round(parsed)));
}

function signalAt(x: number): number {
  return (
    0.55 * Math.sin(2 * Math.PI * 1.15 * x + 0.4) +
    0.3 * Math.sin(2 * Math.PI * 2.3 * x + 1.2) +
    0.15 * Math.sin(2 * Math.PI * 4.6 * x + 0.9)
  );
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawSample(
  value: number,
  levels: number,
  delta: number,
  mode: RoundingMode,
  rng: () => number,
): number {
  const clamped = Math.max(-1, Math.min(1, value));
  const position = (clamped + 1) / delta;

  if (mode === 'nearest') {
    return -1 + Math.min(levels - 1, Math.max(0, Math.round(position))) * delta;
  }

  const lower = Math.min(levels - 1, Math.max(0, Math.floor(position)));
  const upper = Math.min(levels - 1, lower + 1);
  const fraction = position - lower;
  return -1 + (rng() < fraction ? upper : lower) * delta;
}

function rmse(actual: number[], target: number[]): number {
  let sum = 0;
  for (let i = 0; i < actual.length; i++) {
    const diff = actual[i] - target[i];
    sum += diff * diff;
  }
  return Math.sqrt(sum / actual.length);
}

function toPx(x: number, value: number): [number, number] {
  const px = PAD.left + (x / DOMAIN_END) * PLOT_WIDTH;
  const clamped = Math.max(-1, Math.min(1, value));
  const py = PAD.top + (1 - (clamped + 1) / 2) * PLOT_HEIGHT;
  return [px, py];
}

function linePath(xs: number[], ys: number[]): string {
  return xs
    .map((x, i) => {
      const [px, py] = toPx(x, ys[i]);
      return `${i === 0 ? 'M' : 'L'} ${px.toFixed(2)} ${py.toFixed(2)}`;
    })
    .join(' ');
}

function stepPath(xs: number[], ys: number[]): string {
  let d = '';
  for (let i = 0; i < xs.length; i++) {
    const [px, py] = toPx(xs[i], ys[i]);
    if (i === 0) {
      d += `M ${px.toFixed(2)} ${py.toFixed(2)}`;
    } else {
      const [, prevPy] = toPx(xs[i - 1], ys[i - 1]);
      d += ` L ${px.toFixed(2)} ${prevPy.toFixed(2)} L ${px.toFixed(2)} ${py.toFixed(2)}`;
    }
  }
  return d;
}

export function QuantizationFigure({ caption, initialBits }: QuantizationFigureProps) {
  const [bits, setBits] = useState(() => clampBits(initialBits));
  const [mode, setMode] = useState<RoundingMode>('nearest');
  const [showAverage, setShowAverage] = useState(false);

  const xs = useMemo(
    () => Array.from({ length: SAMPLE_COUNT }, (_, i) => (i / (SAMPLE_COUNT - 1)) * DOMAIN_END),
    [],
  );
  const signalValues = useMemo(() => xs.map(signalAt), [xs]);

  const levels = 2 ** bits;
  const delta = 2 / (levels - 1);
  const grid = useMemo(
    () => Array.from({ length: levels }, (_, i) => -1 + i * delta),
    [levels, delta],
  );

  const key = `${bits}:${mode}`;

  const singleDraw = useMemo(() => {
    const seed = (bits * 2654435761 + (mode === 'stochastic' ? 97 : 13)) >>> 0;
    const rng = mulberry32(seed);
    return signalValues.map((value) => drawSample(value, levels, delta, mode, rng));
  }, [bits, mode, levels, delta, signalValues]);

  const [average, setAverage] = useState<{ key: string; sum: number[]; count: number }>({
    key: '',
    sum: [],
    count: 0,
  });
  const current = average.key === key ? average : { key, sum: singleDraw, count: 1 };
  const averageValues =
    current.count > 0 ? current.sum.map((value) => value / current.count) : singleDraw;

  const rngRef = useRef<{ key: string; rng: () => number }>({
    key: '',
    rng: mulberry32(1),
  });

  useEffect(() => {
    if (!showAverage) return;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      const rng = mulberry32((bits * 2654435761 + (mode === 'stochastic' ? 97 : 13)) >>> 0);
      const sum = singleDraw.slice();
      for (let draw = 1; draw < 40; draw++) {
        for (let i = 0; i < signalValues.length; i++) {
          sum[i] += drawSample(signalValues[i], levels, delta, mode, rng);
        }
      }
      setAverage({ key, sum, count: 40 });
      return;
    }

    if (rngRef.current.key !== key) {
      rngRef.current = {
        key,
        rng: mulberry32((bits * 2246822519 + (mode === 'stochastic' ? 0x9e37 : 0x51ed)) >>> 0),
      };
    }

    const id = window.setInterval(() => {
      setAverage((prev) => {
        const base = prev.key === key ? prev : { key, sum: singleDraw, count: 1 };
        if (base.count >= MAX_DRAWS) return base;
        const rng = rngRef.current.rng;
        const sum = base.sum.map(
          (value, i) => value + drawSample(signalValues[i], levels, delta, mode, rng),
        );
        return { key, sum, count: base.count + 1 };
      });
    }, DRAW_INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [showAverage, key, bits, mode, levels, delta, singleDraw, signalValues]);

  const rmseOne = useMemo(() => rmse(singleDraw, signalValues), [singleDraw, signalValues]);
  const rmseAverage = useMemo(
    () => rmse(averageValues, signalValues),
    [averageValues, signalValues],
  );

  const signalLine = useMemo(() => linePath(xs, signalValues), [xs, signalValues]);
  const singleLine = useMemo(() => stepPath(xs, singleDraw), [xs, singleDraw]);
  const averageLine = useMemo(
    () => (showAverage ? linePath(xs, averageValues) : ''),
    [showAverage, xs, averageValues],
  );
  const showLevelLines = levels <= 16;
  const strokeWidth = showAverage ? 1.4 : 2;

  return (
    <figure className='quant-figure not-prose my-10 border-[3px] border-cream bg-panel p-4 text-cream shadow-[6px_6px_0_0_var(--color-cyan)] sm:p-5'>
      <div className='flex flex-wrap items-center gap-x-6 gap-y-3 font-pixel text-[10px] leading-[1.6] text-cream'>
        <label className='flex items-center gap-3'>
          <span>
            Bits <span className='text-gold'>{bits}</span>
          </span>
          <input
            type='range'
            min={1}
            max={8}
            step={1}
            value={bits}
            onChange={(event) => setBits(Number(event.target.value))}
            aria-label='Bit width'
            className='h-2 w-32 cursor-pointer accent-[var(--color-gold)]'
          />
        </label>

        <div role='group' aria-label='Rounding mode' className='flex overflow-hidden border-[3px] border-cream/40'>
          {(
            [
              ['nearest', 'Round to nearest'],
              ['stochastic', 'Stochastic'],
            ] as const
          ).map(([value, label]) => {
            const active = mode === value;
            return (
              <button
                key={value}
                type='button'
                aria-pressed={active}
                onClick={() => setMode(value)}
                className={`px-3 py-1.5 font-pixel text-[9px] leading-[1.6] transition-colors duration-100 ${
                  active ? 'bg-gold text-night' : 'bg-night text-cream/70 hover:bg-gold/20'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <label className='flex cursor-pointer items-center gap-2'>
          <input
            type='checkbox'
            checked={showAverage}
            onChange={(event) => setShowAverage(event.target.checked)}
            className='h-4 w-4 accent-[var(--color-gold)]'
          />
          Show time-average
        </label>
      </div>

      <svg
        viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
        role='img'
        aria-label={`Signal quantised to ${levels} levels in ${mode} rounding mode`}
        className='mt-4 block h-auto w-full'
      >
        {showLevelLines &&
          grid.map((level, i) => {
            const [, py] = toPx(0, level);
            return (
              <line
                key={i}
                x1={PAD.left}
                x2={CHART_WIDTH - PAD.right}
                y1={py}
                y2={py}
                stroke='var(--color-cream)'
                strokeOpacity={0.18}
                strokeWidth={1}
                strokeDasharray={i === 0 || i === levels - 1 ? undefined : '2 4'}
              />
            );
          })}

        {[-1, 0, 1].map((tick) => {
          const [, py] = toPx(0, tick);
          return (
            <text
              key={tick}
              x={PAD.left - 8}
              y={py + 4}
              textAnchor='end'
              fontSize={11}
              fill='var(--color-cream)'
              opacity={0.65}
            >
              {tick}
            </text>
          );
        })}

        <path
          d={signalLine}
          fill='none'
          stroke='var(--color-cyan)'
          strokeWidth={2}
          strokeLinecap='round'
          strokeLinejoin='round'
          opacity={0.9}
        />

        <path
          d={singleLine}
          fill='none'
          stroke='var(--color-cream)'
          strokeWidth={strokeWidth}
          strokeLinejoin='round'
          opacity={showAverage ? 0.55 : 1}
        />

        {showAverage && (
          <path
            d={averageLine}
            fill='none'
            stroke='var(--color-pink)'
            strokeWidth={2}
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        )}
      </svg>

      <div className='mt-1 flex flex-wrap items-center justify-between gap-x-6 gap-y-2'>
        <dl className='flex flex-wrap items-center gap-x-6 gap-y-2 font-pixel text-[9px] uppercase leading-[1.6] text-cream/65'>
          <div className='flex items-center gap-2'>
            <dt>levels</dt>
            <dd className='text-cream'>{levels}</dd>
          </div>
          <div className='flex items-center gap-2'>
            <dt>RMSE, one draw</dt>
            <dd className='tabular-nums text-cream'>{rmseOne.toFixed(3)}</dd>
          </div>
          <div className='flex items-center gap-2'>
            <dt>RMSE, average</dt>
            <dd className='tabular-nums text-cream'>
              {showAverage ? `${rmseAverage.toFixed(3)} (${current.count} draws)` : '—'}
            </dd>
          </div>
        </dl>

        <ul className='flex flex-wrap items-center gap-x-4 gap-y-1 font-pixel text-[9px] uppercase leading-[1.6] text-cream/65'>
          <li className='flex items-center gap-1.5'>
            <span className='inline-block h-0.5 w-4 bg-cyan' />
            signal
          </li>
          <li className='flex items-center gap-1.5'>
            <span className='inline-block h-0.5 w-4 bg-cream' />
            one draw
          </li>
          {showAverage && (
            <li className='flex items-center gap-1.5'>
              <span className='inline-block h-0.5 w-4 bg-pink' />
              average of draws
            </li>
          )}
        </ul>
      </div>

      {caption && (
        <figcaption className='mt-4 border-t-2 border-cream/15 pt-3 text-[1.1rem] leading-snug text-cream/60'>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
