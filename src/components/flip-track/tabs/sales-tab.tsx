import { useMemo } from "react";
import { useFlipTrackStore } from "@/components/flip-track/store";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { TrendingUp, ArrowUpRight, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

export function SalesTab() {
  const { sales } = useFlipTrackStore();

  const stats = useMemo(() => {
    const totalRevenue = sales.reduce((acc, sale) => acc + sale.salePrice, 0);
    const totalProfit = sales.reduce((acc, sale) => acc + sale.netProfit, 0);
    const avgMargin = sales.length > 0 
      ? sales.reduce((acc, sale) => acc + sale.marginPercent, 0) / sales.length 
      : 0;
    
    return { totalRevenue, totalProfit, avgMargin };
  }, [sales]);

  return (
    <div className="flex flex-col min-h-screen pt-12 px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col space-y-4 mb-6 sticky top-0 bg-black/80 backdrop-blur-md pt-4 pb-2 z-10">
        <h1 className="text-4xl font-bold tracking-tight">Sales</h1>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#1C1C1E] p-4 rounded-2xl">
            <div className="flex items-center gap-2 text-[#8E8E93] text-[10px] font-semibold uppercase mb-1">
              <TrendingUp size={12} />
              Total Revenue
            </div>
            <div className="text-2xl font-bold">${stats.totalRevenue.toLocaleString()}</div>
          </div>
          <div className="bg-[#1C1C1E] p-4 rounded-2xl">
            <div className="flex items-center gap-2 text-[#8E8E93] text-[10px] font-semibold uppercase mb-1">
              <ArrowUpRight size={12} />
              Total Profit
            </div>
            <div className="text-2xl font-bold text-[#30D158]">${stats.totalProfit.toLocaleString()}</div>
          </div>
        </div>
      </header>

      {sales.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <div className="w-20 h-20 bg-[#1C1C1E] rounded-3xl flex items-center justify-center text-[#8E8E93]">
            <ShoppingBag size={40} />
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-semibold">No sales yet</h3>
            <p className="text-[#8E8E93]">Log your first flip to see it here!</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col space-y-3 pb-10">
          {sales.map((sale) => (
            <div key={sale.id} className="bg-[#1C1C1E] p-4 rounded-2xl space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-lg leading-tight">{sale.productName}</h3>
                  <p className="text-[#8E8E93] text-sm">{sale.variantSold}</p>
                </div>
                <div className="text-right">
                  <span className="text-xl font-bold text-white">${sale.salePrice}</span>
                  <p className="text-[#8E8E93] text-[10px]">{format(sale.saleDate, "MMM d, yyyy")}</p>
                </div>
              </div>
              
              <div className="h-[1px] bg-[#2C2C2E]" />
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={cn(
                    "text-[10px] px-2 py-0 border-none",
                    sale.platformSold === "Swappa" ? "bg-[#0A84FF]/20 text-[#0A84FF]" : 
                    sale.platformSold === "eBay" ? "bg-red-500/20 text-red-500" : 
                    "bg-[#30D158]/20 text-[#30D158]"
                  )}>
                    {sale.platformSold}
                  </Badge>
                  {sale.shippingCost > 0 && (
                    <span className="text-[10px] text-[#8E8E93]">Ship: ${sale.shippingCost}</span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-[#8E8E93]">Profit:</span>
                  <span className={cn(
                    "font-bold",
                    sale.netProfit > 0 ? "text-[#30D158]" : "text-[#FF453A]"
                  )}>
                    +${sale.netProfit.toFixed(2)}
                  </span>
                  <span className={cn(
                    "text-[10px] font-medium px-1.5 py-0.5 rounded",
                    sale.marginPercent > 15 ? "bg-[#30D158]/10 text-[#30D158]" : 
                    sale.marginPercent > 5 ? "bg-[#FFD60A]/10 text-[#FFD60A]" : 
                    "bg-[#FF453A]/10 text-[#FF453A]"
                  )}>
                    {sale.marginPercent.toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
