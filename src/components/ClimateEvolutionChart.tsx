import React, { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CloudRain, Sun } from 'lucide-react';

interface ClimateEvolutionChartProps {
  temperature: number;
  humidity: number;
  onChangeTemperature: (val: number) => void;
  onChangeHumidity: (val: number) => void;
}

interface ClimatePoint {
  xLabel: string;
  xValue: number;
  evaporation: number;
  precipitation: number;
}

function computeEvaporation(tempC: number, humPct: number): number {
  const tempNorm = Math.max(0, Math.min(1, (tempC - 5) / 35));
  const raw =
    (0.9 + Math.pow(tempNorm, 1.45) * 9.6) * (1.18 - 0.55 * (humPct / 100));
  return Math.round(Math.max(0.4, raw) * 10) / 10;
}

function computePrecipitation(tempC: number, humPct: number): number {
  if (humPct < 42) return 0.1;
  const humNorm = (humPct - 42) / 58;
  const tempFactor = 0.72 + 0.48 * Math.max(0, Math.min(1, (tempC - 5) / 35));
  const raw = Math.pow(humNorm, 1.75) * 14 * tempFactor;
  return Math.round(raw * 10) / 10;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: ClimatePoint }>;
  axisMode: 'temperature' | 'humidity';
}

const ClimateTooltip: React.FC<CustomTooltipProps> = ({
  active,
  payload,
  axisMode,
}) => {
  if (!active || !payload || payload.length === 0) return null;
  const pt = payload[0].payload;

  return (
    <div className="rounded-lg border border-slate-200 bg-white/98 p-2.5 shadow-lg text-xs">
      <div className="font-mono font-bold tabular-nums text-slate-900">
        {axisMode === 'temperature'
          ? `Température : ${pt.xLabel}`
          : `Humidité : ${pt.xLabel}`}
      </div>
      <div className="mt-1.5 space-y-1">
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 text-amber-700 font-medium">
            <span className="h-2 w-2 rounded-full bg-amber-500" aria-hidden="true" />
            Évaporation
          </span>
          <span className="font-mono font-semibold tabular-nums text-slate-900">
            {pt.evaporation.toFixed(1)} mm/j
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.5 text-sky-700 font-medium">
            <span className="h-2 w-2 rounded-full bg-sky-600" aria-hidden="true" />
            Précipitations
          </span>
          <span className="font-mono font-semibold tabular-nums text-slate-900">
            {pt.precipitation.toFixed(1)} mm/j
          </span>
        </div>
      </div>
    </div>
  );
};

export const ClimateEvolutionChart: React.FC<ClimateEvolutionChartProps> = ({
  temperature,
  humidity,
  onChangeTemperature,
  onChangeHumidity,
}) => {
  const [axisMode, setAxisMode] = useState<'temperature' | 'humidity'>('temperature');

  const data = useMemo<ClimatePoint[]>(() => {
    if (axisMode === 'temperature') {
      const temps = [5, 10, 15, 20, 25, 30, 35, 40];
      return temps.map((t) => ({
        xValue: t,
        xLabel: `${t} °C`,
        evaporation: computeEvaporation(t, humidity),
        precipitation: computePrecipitation(t, humidity),
      }));
    }
    const hums = [15, 25, 40, 55, 70, 85, 100];
    return hums.map((h) => ({
      xValue: h,
      xLabel: `${h} %`,
      evaporation: computeEvaporation(temperature, h),
      precipitation: computePrecipitation(temperature, h),
    }));
  }, [axisMode, temperature, humidity]);

  const currentEvap = computeEvaporation(temperature, humidity);
  const currentPrecip = computePrecipitation(temperature, humidity);
  const balance = Math.round((currentPrecip - currentEvap) * 10) / 10;

  // Closest snapped tick label for ReferenceLine on category axis
  const activeReferenceLabel = useMemo(() => {
    const target = axisMode === 'temperature' ? temperature : humidity;
    let closest = data[0];
    let minDiff = Math.abs(data[0].xValue - target);
    for (const pt of data) {
      const diff = Math.abs(pt.xValue - target);
      if (diff < minDiff) {
        minDiff = diff;
        closest = pt;
      }
    }
    return closest.xLabel;
  }, [axisMode, data, temperature, humidity]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-xs font-semibold text-slate-900">
            Évaporation vs Précipitations
          </h3>
          <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
            Évolution simulée (mm/jour) selon tes curseurs météo
          </p>
        </div>

        <div
          role="group"
          aria-label="Axe du graphique climatique"
          className="flex items-center gap-0.5 rounded-lg bg-slate-100 p-0.5 shrink-0"
        >
          <button
            type="button"
            onClick={() => setAxisMode('temperature')}
            className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              axisMode === 'temperature'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Par °C
          </button>
          <button
            type="button"
            onClick={() => setAxisMode('humidity')}
            className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              axisMode === 'humidity'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Par %
          </button>
        </div>
      </div>

      {/* Synced Live Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 rounded-lg bg-slate-50/90 border border-slate-100 p-2.5">
        <label className="space-y-1 text-[11px]">
          <span className="flex items-center justify-between font-medium text-slate-700">
            <span className="inline-flex items-center gap-1">
              <Sun className="h-3 w-3 text-amber-600" aria-hidden="true" />
              Température
            </span>
            <span className="font-mono font-semibold tabular-nums text-slate-900">
              {temperature} °C
            </span>
          </span>
          <input
            type="range"
            min={5}
            max={40}
            step={1}
            value={temperature}
            onChange={(e) => onChangeTemperature(Number(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </label>

        <label className="space-y-1 text-[11px]">
          <span className="flex items-center justify-between font-medium text-slate-700">
            <span className="inline-flex items-center gap-1">
              <CloudRain className="h-3 w-3 text-sky-600" aria-hidden="true" />
              Humidité
            </span>
            <span className="font-mono font-semibold tabular-nums text-slate-900">
              {humidity} %
            </span>
          </span>
          <input
            type="range"
            min={15}
            max={100}
            step={1}
            value={humidity}
            onChange={(e) => onChangeHumidity(Number(e.target.value))}
            className="w-full accent-sky-600 cursor-pointer"
          />
        </label>
      </div>

      {/* Recharts AreaChart */}
      <div className="h-[190px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
          >
            <defs>
              <linearGradient id="evapFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="precipFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0284C7" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#0284C7" stopOpacity={0.03} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#E2E8F0"
            />
            <XAxis
              dataKey="xLabel"
              tick={{ fontSize: 10, fill: '#475569', fontWeight: 500 }}
              axisLine={{ stroke: '#CBD5E1' }}
              tickLine={false}
            />
            <YAxis
              domain={[0, 16]}
              tick={{ fontSize: 10, fill: '#64748B' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              content={<ClimateTooltip axisMode={axisMode} />}
            />
            <ReferenceLine
              x={activeReferenceLabel}
              stroke="#0F172A"
              strokeDasharray="4 3"
              strokeWidth={1.5}
            />
            <Area
              type="monotone"
              dataKey="evaporation"
              name="Évaporation"
              stroke="#D97706"
              strokeWidth={2.2}
              fill="url(#evapFill)"
              activeDot={{ r: 4.5, fill: '#D97706' }}
            />
            <Area
              type="monotone"
              dataKey="precipitation"
              name="Précipitations"
              stroke="#0284C7"
              strokeWidth={2.2}
              fill="url(#precipFill)"
              activeDot={{ r: 4.5, fill: '#0284C7' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Live Values & Hydrological Balance */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-[11px]">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 font-medium text-slate-700">
            <span className="h-2 w-2 rounded-full bg-amber-500" aria-hidden="true" />
            Évap. :{' '}
            <strong className="font-mono tabular-nums text-slate-900">
              {currentEvap.toFixed(1)} mm/j
            </strong>
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-slate-700">
            <span className="h-2 w-2 rounded-full bg-sky-600" aria-hidden="true" />
            Précip. :{' '}
            <strong className="font-mono tabular-nums text-slate-900">
              {currentPrecip.toFixed(1)} mm/j
            </strong>
          </span>
        </div>
        <span
          className={`font-mono font-semibold tabular-nums ${
            balance >= 0 ? 'text-sky-700' : 'text-amber-700'
          }`}
        >
          {balance >= 0 ? `+${balance.toFixed(1)}` : balance.toFixed(1)} mm/j{' '}
          {balance >= 0 ? '(Excédent)' : '(Déficit)'}
        </span>
      </div>
    </div>
  );
};
