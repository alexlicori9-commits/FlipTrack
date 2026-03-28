import { useState } from "react";
import { 
  Drawer, 
  DrawerContent, 
  DrawerHeader, 
  DrawerTitle, 
  DrawerClose
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useFlipTrackStore } from "@/components/flip-track/store";
import { Product, Sale } from "@/components/flip-track/types";
import { toast } from "sonner";
import { DollarSign, Percent, Truck } from "lucide-react";

interface LogSaleSheetProps {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

const PLATFORMS = [
  { name: "Swappa", fee: 3 },
  { name: "eBay", fee: 13.25 },
  { name: "Facebook Marketplace", fee: 0 },
  { name: "OfferUp", fee: 0 },
  { name: "Mercari", fee: 10 },
  { name: "Craigslist", fee: 0 },
  { name: "Other", fee: 0 },
];

export function LogSaleSheet({ product, open, onOpenChange, onSuccess }: LogSaleSheetProps) {
  const { logSale } = useFlipTrackStore();
  
  const [salePrice, setSalePrice] = useState(product.targetSellPrice.toString());
  const [platform, setPlatform] = useState("Swappa");
  const [shippingCost, setShippingCost] = useState("0");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!salePrice) {
      toast.error("Please enter sale price");
      return;
    }

    const price = parseFloat(salePrice);
    const shipping = parseFloat(shippingCost);
    const platformFeePercent = PLATFORMS.find(p => p.name === platform)?.fee || 0;
    const platformFee = price * (platformFeePercent / 100);
    
    const netProfit = price - product.purchasePrice - platformFee - shipping;
    const marginPercent = (netProfit / price) * 100;

    const newSale: Sale = {
      id: Math.random().toString(36).substring(7),
      productId: product.id,
      productName: product.name,
      variantSold: `${product.variants[0].storage} ${product.variants[0].color}`,
      salePrice: price,
      platformSold: platform,
      platformFeePercent,
      shippingCost: shipping,
      saleDate: new Date(),
      isPaid: true,
      notes,
      netProfit,
      marginPercent,
      purchasePrice: product.purchasePrice,
    };

    logSale(newSale);
    toast.success("Sale logged successfully!");
    onOpenChange(false);
    onSuccess();
  };

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="bg-[#1C1C1E] border-[#38383A] text-white">
        <DrawerHeader className="border-b border-[#38383A] px-4 py-3">
          <div className="flex items-center justify-between">
            <DrawerClose asChild>
              <button className="text-[#0A84FF] text-lg">Cancel</button>
            </DrawerClose>
            <DrawerTitle className="text-lg font-bold">Log Sale</DrawerTitle>
            <button 
              onClick={handleSubmit}
              className="text-[#0A84FF] text-lg font-bold"
            >
              Done
            </button>
          </div>
        </DrawerHeader>

        <form onSubmit={handleSubmit} className="p-4 space-y-6">
          <div className="space-y-4 bg-[#2C2C2E] rounded-xl p-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="salePrice" className="flex items-center gap-2">
                <DollarSign size={18} className="text-[#30D158]" />
                Sale Price
              </Label>
              <Input 
                id="salePrice" 
                type="number"
                placeholder="0.00" 
                className="bg-transparent border-none p-0 h-auto focus-visible:ring-0 text-right w-24 text-xl font-bold text-[#30D158]"
                value={salePrice}
                onChange={(e) => setSalePrice(e.target.value)}
              />
            </div>
            <div className="h-[1px] bg-[#38383A]" />
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-2">
                <Percent size={18} className="text-[#0A84FF]" />
                Platform
              </Label>
              <Select value={platform} onValueChange={setPlatform}>
                <SelectTrigger className="w-[180px] bg-transparent border-none text-[#0A84FF] font-medium justify-end p-0 h-auto focus:ring-0">
                  <SelectValue placeholder="Platform" />
                </SelectTrigger>
                <SelectContent className="bg-[#2C2C2E] border-[#38383A] text-white">
                  {PLATFORMS.map((p) => (
                    <SelectItem key={p.name} value={p.name}>{p.name} ({p.fee}%)</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="h-[1px] bg-[#38383A]" />
            <div className="flex items-center justify-between">
              <Label htmlFor="shippingCost" className="flex items-center gap-2">
                <Truck size={18} className="text-[#FFD60A]" />
                Shipping Cost
              </Label>
              <Input 
                id="shippingCost" 
                type="number"
                placeholder="0.00" 
                className="bg-transparent border-none p-0 h-auto focus-visible:ring-0 text-right w-24 font-medium"
                value={shippingCost}
                onChange={(e) => setShippingCost(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-4 bg-[#2C2C2E] rounded-xl p-4">
             <Label htmlFor="notes" className="text-xs text-[#8E8E93] uppercase font-semibold">Notes</Label>
             <Input 
                id="notes" 
                placeholder="Any details about the buyer or transaction..." 
                className="bg-transparent border-none p-0 h-auto focus-visible:ring-0 text-sm"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
          </div>

          <div className="bg-[#30D158]/10 p-4 rounded-xl border border-[#30D158]/20">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#30D158]">Estimated Profit</span>
              <span className="text-xl font-bold text-[#30D158]">
                ${(parseFloat(salePrice || "0") - product.purchasePrice - (parseFloat(salePrice || "0") * (PLATFORMS.find(p => p.name === platform)?.fee || 0) / 100) - parseFloat(shippingCost || "0")).toFixed(2)}
              </span>
            </div>
          </div>

          <Button 
            className="w-full bg-[#0A84FF] hover:bg-[#0A84FF]/90 text-white rounded-xl h-12 text-lg font-bold"
            type="submit"
          >
            Log Sale
          </Button>
          
          <div className="h-10" />
        </form>
      </DrawerContent>
    </Drawer>
  );
}
