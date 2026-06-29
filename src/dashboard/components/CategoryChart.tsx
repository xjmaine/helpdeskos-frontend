import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { TICKET_CATEGORY_LABELS } from '@/global/constants/ticketEnums';

interface Props {
  data: Record<string, number>;
}

const COLORS = ['#3366ff', '#7c3aed', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];

export function CategoryChart({ data }: Props) {
  const chartData = Object.entries(data).map(([key, value]) => ({
    name:  TICKET_CATEGORY_LABELS[key as keyof typeof TICKET_CATEGORY_LABELS] ?? key,
    value,
  }));

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <h3 className="text-sm font-semibold text-gray-900 mb-4">
        Tickets by Category
      </h3>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={chartData}>
          <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6b7280' }} />
          <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} allowDecimals={false} />
          <Tooltip
            contentStyle={{ borderRadius: 12, border: '1px solid #f3f4f6',
                            fontSize: 13 }}
          />
          <Bar dataKey="value" radius={[8, 8, 0, 0]}>
            {chartData.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}