import { useState } from "react";
import { 
  Drawer, 
  DrawerContent, 
  DrawerHeader, 
  DrawerTitle, 
  DrawerClose
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Product, ProductStatus } from "@/components/flip-track/types";
import { useFlipTrackStore } from "@/components/flip-track/store";
import { Badge } from "@/components/ui/badge";
import { 
  Smartphone, Laptop, Tablet, Watch, Headphones, MoreHorizontal, 
  Calendar, MapPin, Package, Tag, Battery, Box, Check, Trash2, DollarSign
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { LogSaleSheet } from "@/components/flip-track/sheets/log-sale-sheet";
import { toast } from "sonner";

interface ProductDetailSheetProps {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProductDetailSheet({ product, open, onOpenChange }: ProductDetailSheetProps) {
  const { deleteProduct, updateProduct } = useFlipTrackStore();
  const [isLogSaleOpen, setIsLogSaleOpen] = useState(false);

  const getIcon = () => {
    switch (product.category) {
      case "iphone": return <Smartphone size={48} />;
      case "macbook": return <Laptop size={48} />;
      case "ipad": return <Tablet size={48} />;
      case "watch": return <Watch size={48} />;
      case "airpods": return <Headphones size={48} />;
      default: return <MoreHorizontal size={48} />;
    }
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProduct(product.id);
      onOpenChange(false);
      toast.success("Product deleted");
    }
  };

  const toggleStatus = () => {
    const newStatus: ProductStatus = product.status === "available" ? "listed" : "available";
    updateProduct(product.id, { status: newStatus });
    toast.success(`Product marked as ${newStatus}`);
  };

  return (
    <>
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent className="bg-[#000000] border-[#38383A] text-white max-h-[95vh]">
          <DrawerHeader className="border-b border-[#1C1C1E] px-4 py-3">
            <div className="flex items-center justify-between">
              <DrawerClose asChild>
                <button className="text-[#0A84FF] text-lg">Close</button>
              </DrawerClose>
              <DrawerTitle className="text-lg font-bold">Details</DrawerTitle>
              <button onClick={handleDelete} className="text-[#FF453A]">
                <Trash2 size={20} />
              </button>
            </div>
          </DrawerHeader>

          <div className="overflow-y-auto pb-20">
            <div className="flex flex-col items-center py-8 space-y-4">
              <div className="w-24 h-24 rounded-3xl bg-[#1C1C1E] flex items-center justify-center text-[#0A84FF]">
                {getIcon()}
              </div>
              <div className="text-center px-6">
                <h2 className="text-2xl font-bold">{product.name}</h2>
                <div className="flex items-center justify-center mt-1 space-x-2">
                  <Badge variant="outline" className={cn(
                    "text-[10px] px-2 py-0.5 border-none",
                    product.status === "available" ? "bg-[#30D158]/20 text-[#30D158]" : 
                    product.status === "listed" ? "bg-[#0A84FF]/20 text-[#0A84FF]" : 
                    "bg-[#8E8E93]/20 text-[#8E8E93]"
                  )}>
                    {product.status.toUpperCase()}
                  </Badge>
                  <span className="text-[#8E8E93] text-sm">•</span>
                  <span className="text-[#8E8E93] text-sm">{product.condition}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 px-4 mb-8">
              <div className="bg-[#1C1C1E] p-4 rounded-2xl flex flex-col">
                <span className="text-[#8E8E93] text-xs font-semibold uppercase mb-1">Purchase</span>
                <span className="text-xl font-bold text-[#30D158]">${product.purchasePrice}</span>
              </div>
              <div className="bg-[#1C1C1E] p-4 rounded-2xl flex flex-col">
                <span className="text-[#8E8E93] text-xs font-semibold uppercase mb-1">Target Sale</span>
                <span className="text-xl font-bold text-[#0A84FF]">${product.targetSellPrice}</span>
              </div>
            </div>

            <div className="px-4 space-y-1 mb-8">
              <h3 className="text-[#8E8E93] text-xs font-semibold uppercase ml-1 mb-2">Specifications</h3>
              <div className="bg-[#1C1C1E] rounded-2xl overflow-hidden divide-y divide-[#2C2C2E]">
                {product.variants.map((v, i) => (
                  <div key={i} className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      <Package size={18} className="text-[#8E8E93]" />
                      <span className="font-medium">{v.storage} • {v.color}</span>
                    </div>
                    <span className="text-[#8E8E93]">Qty: {v.quantity}</span>
                  </div>
                ))}
                {product.batteryHealth && (
                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      <Battery size={18} className="text-[#30D158]" />
                      <span className="font-medium">Battery Health</span>
                    </div>
                    <span className="font-bold">{product.batteryHealth}%</span>
                  </div>
                )}
                <div className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <Box size={18} className="text-[#8E8E93]" />
                    <span className="font-medium">Original Box</span>
                  </div>
                  <Check size={18} className={product.originalBox ? "text-[#30D158]" : "text-[#8E8E93] opacity-20"} />
                </div>
              </div>
            </div>

            <div className="px-4 space-y-1 mb-8">
              <h3 className="text-[#8E8E93] text-xs font-semibold uppercase ml-1 mb-2">History</h3>
              <div className="bg-[#1C1C1E] rounded-2xl overflow-hidden divide-y divide-[#2C2C2E]">
                <div className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <Calendar size={18} className="text-[#8E8E93]" />
                    <span className="font-medium">Date Acquired</span>
                  </div>
                  <span className="text-[#8E8E93]">{format(product.dateAcquired, "MMM d, yyyy")}</span>
                </div>
                <div className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <MapPin size={18} className="text-[#8E8E93]" />
                    <span className="font-medium">Source</span>
                  </div>
                  <span className="text-[#8E8E93]">{product.purchaseSource}</span>
                </div>
              </div>
            </div>

            <div className="px-4 flex flex-col gap-3">
              {product.status !== "sold" && (
                <>
                  <Button 
                    className="w-full bg-[#0A84FF] hover:bg-[#0A84FF]/90 text-white rounded-xl h-12 text-lg font-bold"
                    onClick={() => setIsLogSaleOpen(true)}
                  >
                    <DollarSign size={20} className="mr-2" />
                    Log Sale
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full border-[#1C1C1E] bg-[#1C1C1E] hover:bg-[#2C2C2E] text-white rounded-xl h-12 text-lg"
                    onClick={toggleStatus}
                  >
                    {product.status === "available" ? "Mark as Listed" : "Mark as Available"}
                  </Button>
                </>
              )}
            </div>
          </div>
        </DrawerContent>
      </Drawer>

      <LogSaleSheet 
        product={product} 
        open={isLogSaleOpen} 
        onOpenChange={setIsLogSaleOpen} 
        onSuccess={() => onOpenChange(false)}
      />
    </>
  );
}
