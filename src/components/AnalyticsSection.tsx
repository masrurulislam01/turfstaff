import React, { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { 
  Download, 
  TrendingUp, 
  Calendar, 
  DollarSign, 
  Users, 
  Building2, 
  CheckCircle2 
} from 'lucide-react';

const monthlyData = [
  { time: 'May', bookings: 820, revenue: 24500, commission: 3675 },
  { time: 'Jun', bookings: 950, revenue: 28900, commission: 4335 },
  { time: 'Jul', bookings: 1120, revenue: 34100, commission: 5115 },
  { time: 'Aug', bookings: 1280, revenue: 38200, commission: 5730 },
  { time: 'Sep', bookings: 1390, revenue: 41000, commission: 6150 },
  { time: 'Oct', bookings: 1482, revenue: 42910, commission: 6436 },
];

const weeklyData = [
  { time: 'Week 1', bookings: 310, revenue: 9200, commission: 1380 },
  { time: 'Week 2', bookings: 345, revenue: 10400, commission: 1560 },
  { time: 'Week 3', bookings: 380, revenue: 11100, commission: 1665 },
  { time: 'Week 4', bookings: 447, revenue: 12210, commission: 1831 },
];

const dailyData = [
  { time: 'Mon', bookings: 140, revenue: 4200, commission: 630 },
  { time: 'Tue', bookings: 165, revenue: 4950, commission: 742 },
  { time: 'Wed', bookings: 180, revenue: 5400, commission: 810 },
  { time: 'Thu', bookings: 210, revenue: 6300, commission: 945 },
  { time: 'Fri', bookings: 290, revenue: 8700, commission: 1305 },
  { time: 'Sat', bookings: 320, revenue: 9600, commission: 1440 },
  { time: 'Sun', bookings: 270, revenue: 8100, commission: 1215 },
];

export const AnalyticsSection: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'daily' | 'weekly' | 'monthly'>('monthly');
  const [exported, setExported] = useState(false);

  const activeChartData = timeframe === 'monthly' ? monthlyData : timeframe === 'weekly' ? weeklyData : dailyData;

  const handleDownloadCSV = () => {
    const headers = ['Timeframe,Bookings,Gross Revenue ($),Commission Earned ($)\n'];
    const rows = activeChartData.map(d => `${d.time},${d.bookings},${d.revenue},${d.commission}`).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Kinetic_Meadow_Analytics_Report_${timeframe}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);

    setExported(true);
    setTimeout(() => setExported(false), 3000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-[#1b1c1c]">Reports & Platform Analytics</h2>
          <p className="text-sm text-[#414941] mt-1">
            Financial breakdown, booking density, and downloadable audit performance reports.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Timeframe Switcher */}
          <div className="flex items-center bg-[#f0eded] p-1 rounded-xl">
            {(['daily', 'weekly', 'monthly'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTimeframe(t)}
                className={`px-3 py-1.5 text-xs font-bold capitalize rounded-lg transition-all cursor-pointer ${
                  timeframe === t 
                    ? 'bg-white text-[#336942] shadow-xs' 
                    : 'text-[#414941] hover:text-[#1b1c1c]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <button
            onClick={handleDownloadCSV}
            className="px-4 py-2 bg-[#336942] hover:bg-[#275333] text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer"
          >
            {exported ? (
              <>
                <CheckCircle2 size={15} /> CSV Exported!
              </>
            ) : (
              <>
                <Download size={15} /> Export Report CSV
              </>
            )}
          </button>
        </div>
      </div>

      {/* Analytics Chart Container */}
      <div className="bg-white rounded-2xl p-6 border border-[#e4e2e1] shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#e4e2e1] pb-4">
          <div>
            <h3 className="font-serif text-lg font-bold text-[#1b1c1c]">
              Platform Revenue & Match Booking Density ({timeframe.toUpperCase()})
            </h3>
            <p className="text-xs text-[#414941]">Gross booking dollar volume vs net commission earned.</p>
          </div>
          
          <div className="flex items-center gap-4 text-xs font-bold">
            <span className="flex items-center gap-1.5 text-[#336942]">
              <span className="w-3 h-3 rounded-full bg-[#336942]"></span> Gross Revenue
            </span>
            <span className="flex items-center gap-1.5 text-[#296483]">
              <span className="w-3 h-3 rounded-full bg-[#296483]"></span> Commission Earned
            </span>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={activeChartData}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#336942" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#336942" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorComm" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#296483" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#296483" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4e2e1" vertical={false} />
              <XAxis dataKey="time" stroke="#414941" fontSize={11} tickLine={false} />
              <YAxis stroke="#414941" fontSize={11} tickLine={false} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  borderColor: '#e4e2e1',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  fontSize: '12px'
                }} 
              />
              <Area type="monotone" dataKey="revenue" stroke="#336942" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              <Area type="monotone" dataKey="commission" stroke="#296483" strokeWidth={2} fillOpacity={1} fill="url(#colorComm)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Secondary Bar Chart */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-[#e4e2e1] shadow-sm">
          <h3 className="font-serif text-lg font-bold text-[#1b1c1c] mb-1">
            Total Completed Bookings
          </h3>
          <p className="text-xs text-[#414941] mb-4">Volume of matches played across registered turfs.</p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activeChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e2e1" vertical={false} />
                <XAxis dataKey="time" stroke="#414941" fontSize={11} />
                <YAxis stroke="#414941" fontSize={11} />
                <Tooltip />
                <Bar dataKey="bookings" fill="#336942" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Breakdown Panel */}
        <div className="bg-white rounded-2xl p-6 border border-[#e4e2e1] shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-serif text-lg font-bold text-[#1b1c1c] mb-1">
              Top Performing Sport Categories
            </h3>
            <p className="text-xs text-[#414941] mb-4">Distribution of total marketplace venue bookings.</p>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-[#1b1c1c]">Football (5-a-side / 7-a-side)</span>
                  <span className="text-[#336942]">62% ($26.6k)</span>
                </div>
                <div className="w-full bg-[#f0eded] h-2 rounded-full overflow-hidden">
                  <div className="bg-[#336942] h-full w-[62%] rounded-full"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-[#1b1c1c]">Cricket (Indoor Nets)</span>
                  <span className="text-[#296483]">18% ($7.7k)</span>
                </div>
                <div className="w-full bg-[#f0eded] h-2 rounded-full overflow-hidden">
                  <div className="bg-[#296483] h-full w-[18%] rounded-full"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-[#1b1c1c]">Tennis & Padel Courts</span>
                  <span className="text-[#9e4225]">12% ($5.1k)</span>
                </div>
                <div className="w-full bg-[#f0eded] h-2 rounded-full overflow-hidden">
                  <div className="bg-[#9e4225] h-full w-[12%] rounded-full"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-[#1b1c1c]">Basketball</span>
                  <span className="text-[#c5a059]">8% ($3.4k)</span>
                </div>
                <div className="w-full bg-[#f0eded] h-2 rounded-full overflow-hidden">
                  <div className="bg-[#c5a059] h-full w-[8%] rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#e4e2e1] text-[11px] text-[#414941] flex items-center justify-between">
            <span>Audit log ID: #RPT-2023-KM</span>
            <span className="font-bold text-[#336942]">System Auto-Generated</span>
          </div>
        </div>
      </div>

    </div>
  );
};
