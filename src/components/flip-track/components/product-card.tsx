import { Product } from "@/components/flip-track/types";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Smartphone, Laptop, Tablet, Watch, Headphones, MoreHorizontal, Battery } from "lucide-react";
import { useState } from "react";
import { ProductDetailSheet } from "@/components/flip-track/sheets/product-detail-sheet";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const getIcon = () => {
    switch (product.category) {
      case "iphone": return <Smartphone size={32} />;
      case "macbook": return <Laptop size={32} />;
      case "ipad": return <Tablet size={32} />;
      case "watch": return <Watch size={32} />;
      case "airpods": return <Headphones size={32} />;
      default: return <MoreHorizontal size={32} />;
    }
  };

  const getGradient = () => {
    switch (product.category) {
      case "iphone": return "from-blue-500/20 to-blue-600/20";
      case "macbook": return "from-purple-500/20 to-purple-600/20";
      case "ipad": return "from-indigo-500/20 to-indigo-600/20";
      case "watch": return "from-orange-500/20 to-orange-600/20";
      case "airpods": return "from-green-500/20 to-green-600/20";
      default: return "from-gray-500/20 to-gray-600/20";
    }
  };

  const potentialProfit = product.targetSellPrice - product.purchasePrice;

  return (
    <>
      <Card 
        className="bg-[#1C1C1E] border-none overflow-hidden rounded-2xl transition-transform active:scale-[0.98] cursor-pointer"
        onClick={() => setIsDetailOpen(true)}
      >
        <div className={cn(
          "h-32 flex items-center justify-center bg-gradient-to-br",
          getGradient()
        )}>
          <div className="text-[#0A84FF]">
            {getIcon()}
          </div>
        </div>
        
        <div className="p-3 space-y-2">
          <div className="flex items-start justify-between gap-1">
            <h3 className="font-bold text-sm leading-tight line-clamp-2">{product.name}</h3>
            <Badge variant="outline" className={cn(
              "text-[9px] px-1.5 py-0 border-none",
              product.status === "available" ? "bg-[#30D158]/20 text-[#30D158]" : 
              product.status === "listed" ? "bg-[#0A84FF]/20 text-[#0A84FF]" : 
              "bg-[#8E8E93]/20 text-[#8E8E93]"
            )}>
              {product.status.toUpperCase()}
            </Badge>
          </div>
          
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {product.variants.map((v, i) => (
              <span key={i} className="text-[10px] text-[#8E8E93] bg-[#2C2C2E] px-1.5 py-0.5 rounded whitespace-nowrap">
                {v.storage} {v.color}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between pt-1">
            <div className="flex flex-col">
              <span className="text-[10px] text-[#8E8E93]">Target Profit</span>
              <span className="text-sm font-bold text-[#30D158]">
                +${potentialProfit}
              </span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-[#8E8E93]">Sell for</span>
              <p className="text-sm font-bold">${product.targetSellPrice}</p>
            </div>
          </div>

          {(product.condition.includes("Used") || product.condition === "Open Box") && product.batteryHealth && (
            <div className="flex items-center gap-1 text-[10px] text-[#8E8E93]">
              <Battery size={10} className={cn(
                product.batteryHealth > 90 ? "text-[#30D158]" : 
                product.batteryHealth > 80 ? "text-[#FFD60A]" : "text-[#FF453A]"
              )} />
              {product.batteryHealth}% Health
            </div>
          )}
        </div>
      </Card>
      
      <ProductDetailSheet 
        product={product} 
        open={isDetailOpen} 
        onOpenChange={setIsDetailOpen} 
      />
    </>
  );
}
