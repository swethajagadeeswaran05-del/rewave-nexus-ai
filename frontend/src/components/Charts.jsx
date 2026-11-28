import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'

const weeklyData = [
  { day: 'Mon', pieces: 12, kg: 8 }, { day: 'Tue', pieces: 18, kg: 12 },
  { day: 'Wed', pieces: 15, kg: 10 }, { day: 'Thu', pieces: 23, kg: 16 },
  { day: 'Fri', pieces: 19, kg: 13 }, { day: 'Sat', pieces: 28, kg: 20 },
  { day: 'Sun', pieces: 21, kg: 15 },
]

const impactData = [
  { month: 'Jan', reused: 26, target: 34 }, { month: 'Feb', reused: 35, target: 40 },
  { month: 'Mar', reused: 31, target: 43 }, { month: 'Apr', reused: 48, target: 49 },
  { month: 'May', reused: 44, target: 55 }, { month: 'Jun', reused: 61, target: 60 },
]

const materialData = [
  { name: 'Cotton', value: 42, color: '#4e775e' },
  { name: 'Denim', value: 26, color: '#829a75' },
  { name: 'Mixed', value: 19, color: '#d3a875' },
  { name: 'Other', value: 13, color: '#dce4d5' },
]

export function ActivityChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={weeklyData} margin={{ left: -20, right: 4, top: 10 }}>
        <defs>
          <linearGradient id="piecesGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#557b60" stopOpacity={0.2} />
            <stop offset="95%" stopColor="#557b60" stopOpacity={0.01} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="#e9eee7" vertical={false} />
        <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: '#8b988f', fontSize: 11 }} />
        <YAxis tickLine={false} axisLine={false} tick={{ fill: '#8b988f', fontSize: 10 }} />
        <Tooltip />
        <Area type="monotone" dataKey="pieces" name="Pieces made (sample)" stroke="#527b5f" strokeWidth={2.5} fill="url(#piecesGradient)" />
        <Area type="monotone" dataKey="kg" name="Materials prepared (sample kg)" stroke="#d0a16b" strokeWidth={2} fill="transparent" />
      </AreaChart>
    </ResponsiveContainer>
  )
}

export function ImpactBarChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={impactData} margin={{ left: -16, right: 0, top: 14 }}>
        <CartesianGrid stroke="#e9eee7" vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#8b988f', fontSize: 11 }} />
        <YAxis tickLine={false} axisLine={false} tick={{ fill: '#8b988f', fontSize: 10 }} />
        <Tooltip />
        <Bar dataKey="reused" name="Reused material (sample kg)" fill="#557b60" radius={[4, 4, 0, 0]} />
        <Bar dataKey="target" name="Illustrative guide (sample kg)" fill="#d9e3d5" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function MaterialPieChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={materialData} dataKey="value" nameKey="name" innerRadius={64} outerRadius={88} paddingAngle={4} stroke="none">
          {materialData.map((item) => <Cell key={item.name} fill={item.color} />)}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  )
}
