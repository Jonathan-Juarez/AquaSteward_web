import { AreaChart, Area, ResponsiveContainer, YAxis, XAxis, Tooltip, CartesianGrid } from "recharts";

export interface AreaChartFormatProps<T> {
  color?: string;
  data: T[];
  dataKey: string;
  xAxisKey?: string;
  unit?: string;
  xLabel?: string;
  xFormatter?: (val: string | number) => string;
  isAnimationActive?: boolean;
  height?: number | `${number}%`;
}

// Gráfico de área con cuadrícula horizontal punteada y leyendas de eje limpias
export function AreaChartFormat<T>({ color = "#4A90E2", data, dataKey, xAxisKey = "hour", unit = "%", xLabel = "Horas", xFormatter, isAnimationActive = true, height = 270 }: AreaChartFormatProps<T>) {
  const gradientId = `gradient-${color.replace("#", "")}`;

  return (
    <ResponsiveContainer width="100%" height={height} minHeight={height === "100%" ? 160 : 270}>
      <AreaChart data={data} margin={{ top: 20, right: 14, left: -16, bottom: 20 }}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.65} />
            <stop offset="100%" stopColor={color} stopOpacity={0.0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
        <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} label={{ value: unit, position: "top", offset: 10, fontSize: 11, fill: "#94A3B8" }} />
        <XAxis dataKey={xAxisKey} stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} minTickGap={22} tickFormatter={xFormatter} label={{ value: xLabel, position: "insideBottom", offset: -14, fontSize: 11, fill: "#94A3B8" }} />
        <Tooltip formatter={(value) => [`${value ?? 0} ${unit}`, ""]} labelFormatter={(label) => (xFormatter && (typeof label === "string" || typeof label === "number") ? xFormatter(label) : String(label ?? ""))} wrapperClassName="chart-tooltip" />
        <Area dataKey={dataKey} type="monotone" stroke={color} strokeWidth={2} fill={`url(#${gradientId})`} isAnimationActive={isAnimationActive} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export default AreaChartFormat;
