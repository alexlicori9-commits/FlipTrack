import { useMemo } from "react";
import { useFlipTrackStore } from "@/components/flip-track/store";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from "recharts";
import { TrendingUp, ArrowUpRight, CreditCard, Sparkles, AlertCircle } from "lucide-react";

export function AnalyticsTab() {
  const { sales, expenses, products } = useFlipTrackStore();

  const stats = useMemo(() => {
    const totalRevenue = sales.reduce((acc, sale) => acc + sale.salePrice, 0);
    const totalProfit = sales.reduce((acc, sale) => acc + sale.netProfit, 0);
    const totalExpenses = expenses.reduce((acc, exp) => acc + exp.amount, 0);
    const netEarnings = totalProfit - totalExpenses;
    const itemsSold = sales.length;
    
    return { totalRevenue, totalProfit, totalExpenses, netEarnings, itemsSold };
  }, [sales, expenses]);

  const chartData = useMemo(() => {
    // Group sales by date
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return d.toISOString().split('T')[0];
    }).reverse();

    return last7Days.map(date => {
      const daySales = sales.filter(s => s.saleDate.toISOString().split('T')[0] === date);
      return {
        name: date.split('-').slice(1).join('/'),
        revenue: daySales.reduce((acc, s) => acc + s.salePrice, 0),
        profit: daySales.reduce((acc, s) => acc + s.netProfit, 0),
      };
    });
  }, [sales]);

  const platformData = useMemo(() => {
    const platforms: Record<string, number> = {};
    sales.forEach(s => {
      platforms[s.platformSold] = (platforms[s.platformSold] || 0) + s.salePrice;
    });
    return Object.entries(platforms).map(([name, value]) => ({ name, value }));
  }, [sales]);

  const slowMovers = products.filter(p => {
    const daysHeld = (new Date().getTime() - p.dateAcquired.getTime()) / (1000 * 3600 * 24);
    return daysHeld > 30 && p.status !== "sold";
  });

  return (
    <div className="flex flex-col min-h-screen pt-12 px-4 pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="mb-6">
        <h1 className="text-4xl font-bold tracking-tight">Analytics</h1>
      </header>

      <div className="flex overflow-x-auto pb-4 gap-3 no-scrollbar">
        <div className="bg-[#1C1C1E] p-4 rounded-2xl min-w-[140px]">
          <div className="text-[#8E8E93] text-[10px] font-semibold uppercase mb-1">Revenue</div>
          <div className="text-xl font-bold">${stats.totalRevenue.toLocaleString()}</div>
          <div className="text-[10px] text-[#30D158] flex items-center mt-1">
            <ArrowUpRight size={10} className="mr-0.5" /> +12.4%
          </div>
        </div>
        <div className="bg-[#1C1C1E] p-4 rounded-2xl min-w-[140px]">
          <div className="text-[#8E8E93] text-[10px] font-semibold uppercase mb-1">Profit</div>
          <div className="text-xl font-bold text-[#30D158]">${stats.totalProfit.toLocaleString()}</div>
          <div className="text-[10px] text-[#30D158] flex items-center mt-1">
            <ArrowUpRight size={10} className="mr-0.5" /> +8.2%
          </div>
        </div>
        <div className="bg-[#1C1C1E] p-4 rounded-2xl min-w-[140px]">
          <div className="text-[#8E8E93] text-[10px] font-semibold uppercase mb-1">Items Sold</div>
          <div className="text-xl font-bold">{stats.itemsSold}</div>
          <div className="text-[10px] text-[#30D158] flex items-center mt-1">
            <ArrowUpRight size={10} className="mr-0.5" /> +2 this week
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <section>
          <h3 className="text-[#8E8E93] text-xs font-semibold uppercase ml-1 mb-3">Revenue & Profit</h3>
          <div className="bg-[#1C1C1E] p-4 rounded-2xl h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#2C2C2E" />
                <XAxis dataKey="name" stroke="#8E8E93" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#8E8E93" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1C1C1E', border: 'none', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Line type="monotone" dataKey="revenue" stroke="#0A84FF" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="profit" stroke="#30D158" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6">
          <div className="bg-[#1C1C1E] p-4 rounded-2xl">
            <h3 className="text-[#8E8E93] text-xs font-semibold uppercase mb-4">Sales by Platform</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={platformData} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" stroke="#8E8E93" fontSize={10} width={80} tickLine={false} axisLine={false} />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ backgroundColor: '#1C1C1E', border: 'none', borderRadius: '8px', color: '#fff' }}
                  />
                  <Bar dataKey="value" fill="#0A84FF" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section>
          <div className="bg-[#1C1C1E] p-4 rounded-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={18} className="text-[#FFD60A]" />
              <h3 className="text-sm font-bold">Smart Insights</h3>
            </div>
            <div className="space-y-3">
              <div className="bg-[#2C2C2E] p-3 rounded-xl flex gap-3">
                <TrendingUp size={18} className="text-[#30D158] shrink-0" />
                <p className="text-xs text-[#E5E5EA]">Your iPhone sales generate 73% of profit. Consider expanding Mac inventory for diversification.</p>
              </div>
              <div className="bg-[#2C2C2E] p-3 rounded-xl flex gap-3">
                <CreditCard size={18} className="text-[#0A84FF] shrink-0" />
                <p className="text-xs text-[#E5E5EA]">eBay fees consumed $234 this month. Facebook Marketplace sales have 0% fees.</p>
              </div>
            </div>
          </div>
        </section>

        {slowMovers.length > 0 && (
          <section>
            <div className="bg-[#FF453A]/10 border border-[#FF453A]/20 p-4 rounded-2xl">
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle size={18} className="text-[#FF453A]" />
                <h3 className="text-sm font-bold text-[#FF453A]">Slow Movers</h3>
              </div>
              <div className="space-y-2">
                {slowMovers.map(p => (
                  <div key={p.id} className="flex items-center justify-between text-xs">
                    <span className="text-[#E5E5EA]">{p.name}</span>
                    <span className="text-[#8E8E93]">{Math.floor((new Date().getTime() - p.dateAcquired.getTime()) / (1000 * 3600 * 24))} days held</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
