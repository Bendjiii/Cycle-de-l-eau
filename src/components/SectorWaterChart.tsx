import React, { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  SECTOR_USAGE_DATASETS,
  SectorChartEntry,
  SectorRegionKey,
} from '../data/waterCycleData';

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: SectorChartEntry }>;
}

const SectorTooltip: React.FC<CustomTooltipProps> = ({ active, payload }) => {
  if (!active || !payload || payload.length === 0) return null;
  const entry = payload[0].payload;

  return (
    <div className="max-w-[215px] rounded-lg border border-slate-200 bg-white/98 p-2.5 shadow-lg text-xs">
      <div className="flex items-center justify-between gap-2">
        <span className="font-bold text-slate-900">{entry.name}</span>
        <span
          className="font-mono font-bold tabular-nums shrink-0"
          style={{ color: entry.color }}
        >
          {entry.percent} %
        </span>
      </div>
      <div className="mt-0.5 font-mono text-[11px] tabular-nums text-slate-500">
        ~ {entry.volumeKm3.toLocaleString('fr-FR')} km³ / an
      </div>
      <p className="mt-1.5 text-[11px] leading-snug text-slate-600">
        {entry.example}
      </p>
    </div>
  );
};

export const SectorWaterChart: React.FC = () => {
  const [region, setRegion] = useState<SectorRegionKey>('world');
  const [chartType, setChartType] = useState<'bar' | 'pie'>('bar');
  const [selectedSectorId, setSelectedSectorId] = useState<
    SectorChartEntry['id']
  >('agriculture');

  const currentDataset = SECTOR_USAGE_DATASETS[region];
  const activeSector =
    currentDataset.data.find((d) => d.id === selectedSectorId) ??
    currentDataset.data[0];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-xs font-semibold text-slate-900">
            Consommation d’eau par secteur
          </h3>
          <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
            {currentDataset.subtitle}
          </p>
        </div>

        {/* Chart Type Segmented Switch */}
        <div
          role="group"
          aria-label="Type de graphique"
          className="flex items-center gap-0.5 rounded-lg bg-slate-100 p-0.5 shrink-0"
        >
          <button
            type="button"
            onClick={() => setChartType('bar')}
            className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              chartType === 'bar'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Barres
          </button>
          <button
            type="button"
            onClick={() => setChartType('pie')}
            className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              chartType === 'pie'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Donut
          </button>
        </div>
      </div>

      {/* Region Filter Switch */}
      <div
        role="group"
        aria-label="Zone géographique"
        className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1"
      >
        {(Object.keys(SECTOR_USAGE_DATASETS) as SectorRegionKey[]).map((key) => {
          const isSelected = region === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setRegion(key)}
              className={`flex-1 rounded-md px-2 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSelected
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {SECTOR_USAGE_DATASETS[key].label}
            </button>
          );
        })}
      </div>

      {/* Recharts Interactive Container */}
      <div className="h-[190px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'bar' ? (
            <BarChart
              data={currentDataset.data}
              margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#E2E8F0"
              />
              <XAxis
                dataKey="shortName"
                tick={{ fontSize: 11, fill: '#475569', fontWeight: 600 }}
                axisLine={{ stroke: '#CBD5E1' }}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                unit="%"
                tick={{ fontSize: 10, fill: '#64748B' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: '#F1F5F9' }}
                content={<SectorTooltip />}
              />
              <Bar
                dataKey="percent"
                radius={[6, 6, 0, 0]}
                maxBarSize={52}
                onClick={(barData) => {
                  const payload = (barData as unknown as { payload?: SectorChartEntry })?.payload;
                  if (payload?.id) setSelectedSectorId(payload.id);
                }}
                className="cursor-pointer"
              >
                {currentDataset.data.map((entry) => (
                  <Cell
                    key={entry.id}
                    fill={entry.color}
                    fillOpacity={entry.id === selectedSectorId ? 1 : 0.72}
                  />
                ))}
              </Bar>
            </BarChart>
          ) : (
            <PieChart>
              <Tooltip content={<SectorTooltip />} />
              <Pie
                data={currentDataset.data}
                dataKey="percent"
                nameKey="shortName"
                cx="50%"
                cy="50%"
                innerRadius={44}
                outerRadius={74}
                paddingAngle={3}
                onClick={(sliceData) => {
                  const id = (sliceData as unknown as { id?: SectorChartEntry['id'] })?.id;
                  if (id) setSelectedSectorId(id);
                }}
                className="cursor-pointer"
              >
                {currentDataset.data.map((entry) => (
                  <Cell
                    key={entry.id}
                    fill={entry.color}
                    stroke="#FFFFFF"
                    strokeWidth={2}
                    fillOpacity={entry.id === selectedSectorId ? 1 : 0.75}
                  />
                ))}
              </Pie>
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Interactive Sector Legend & Detail Readout */}
      <div className="grid grid-cols-3 gap-1.5">
        {currentDataset.data.map((entry) => {
          const isActive = entry.id === selectedSectorId;
          return (
            <button
              key={entry.id}
              type="button"
              onClick={() => setSelectedSectorId(entry.id)}
              className={`rounded-lg border px-2 py-1.5 text-left transition-colors cursor-pointer ${
                isActive
                  ? 'border-slate-300 bg-slate-50 shadow-xs'
                  : 'border-slate-100 bg-white hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: entry.color }}
                  aria-hidden="true"
                />
                <span className="truncate text-[11px] font-semibold text-slate-700">
                  {entry.shortName}
                </span>
              </div>
              <div className="mt-0.5 font-mono text-xs font-bold tabular-nums text-slate-900">
                {entry.percent} %
              </div>
            </button>
          );
        })}
      </div>

      <div className="rounded-lg border border-slate-100 bg-slate-50/80 p-2.5 text-[11px] leading-relaxed text-slate-700">
        <span className="font-semibold text-slate-900">
          {activeSector.name} ({activeSector.percent} %) :{' '}
        </span>
        {activeSector.example}
      </div>
    </div>
  );
};
