import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { TICKET_PRIORITY_LABELS } from '@/global/constants/ticketEnums';

interface Props {
  data: Record<string, number>;
}

const COLORS: Record<string, string> = {
  LOW: '#9ca3af', MEDIUM: '#3366ff', HIGH: '#f59e0b', CRITICAL: '#ef4444',
};

export function PriorityChart({ data }: Props) {
  const chartData = Object.entries(data)
    .filter(([, value]) => value > 0)
    .map(([key, value]) => ({
      name:  TICKET_PRIORITY_LABELS[key as keyof typeof TICKET_PRIORITY_LABELS] ?? key,
      value,
      key,
    }));

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <h3 className="text-sm font-semibold text-gray-900 mb-4">
        Tickets by Priority
      </h3>
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={3}
          >
            {chartData.map((entry, i) => (
              <Cell key={i} fill={COLORS[entry.key] ?? '#9ca3af'} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ borderRadius: 12, border: '1px solid #f3f4f6',
                            fontSize: 13 }}
          />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}