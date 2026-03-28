import { Product } from "@/components/flip-track/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Smartphone, Laptop, Tablet, Watch, Headphones, MoreHorizontal, ChevronRight } from "lucide-react";
import { useState } from "react";
import { ProductDetailSheet } from "@/components/flip-track/sheets/product-detail-sheet";

interface ProductListRowProps {
  product: Product;
}

export function ProductListRow({ product }: ProductListRowProps) {
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const getIcon = () => {
    switch (product.category) {
      case "iphone": return <Smartphone size={18} />;
      case "macbook": return <Laptop size={18} />;
      case "ipad": return <Tablet size={18} />;
      case "watch": return <Watch size={18} />;
      case "airpods": return <Headphones size={18} />;
      default: return <MoreHorizontal size={18} />;
    }
  };

  const getIconColor = () => {
    switch (product.category) {
      case "iphone": return "text-blue-500";
      case "macbook": return "text-purple-500";
      case "ipad": return "text-indigo-500";
      case "watch": return "text-orange-500";
      case "airpods": return "text-green-500";
      default: return "text-gray-500";
    }
  };

  return (
    <>
      <div 
        className="flex items-center gap-3 bg-[#1C1C1E] p-3 rounded-xl active:bg-[#2C2C2E] transition-colors cursor-pointer"
        onClick={() => setIsDetailOpen(true)}
      >
        <div className={cn(
          "w-10 h-10 rounded-lg bg-black flex items-center justify-center shrink-0",
          getIconColor()
        )}>
          {getIcon()}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-0.5">
            <h3 className="font-semibold text-sm truncate">{product.name}</h3>
            <span className="text-sm font-bold">${product.targetSellPrice}</span>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-[12px] text-[#8E8E93] truncate">
              {product.variants.map(v => `${v.storage} ${v.color}`).join(", ")}
            </p>
            <Badge variant="outline" className={cn(
              "text-[9px] px-1 py-0 border-none h-4",
              product.status === "available" ? "bg-[#30D158]/20 text-[#30D158]" : 
              product.status === "listed" ? "bg-[#0A84FF]/20 text-[#0A84FF]" : 
              "bg-[#8E8E93]/20 text-[#8E8E93]"
            )}>
              {product.status.toUpperCase()}
            </Badge>
          </div>
        </div>
        
        <ChevronRight size={16} className="text-[#38383A]" />
      </div>

      <ProductDetailSheet 
        product={product} 
        open={isDetailOpen} 
        onOpenChange={setIsDetailOpen} 
      />
    </>
  );
}
