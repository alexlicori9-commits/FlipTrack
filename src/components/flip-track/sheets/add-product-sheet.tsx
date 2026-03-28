import { useState } from "react";
import { 
  Drawer, 
  DrawerContent, 
  DrawerHeader, 
  DrawerTitle, 
  DrawerFooter,
  DrawerClose
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useFlipTrackStore } from "@/components/flip-track/store";
import { ProductCategory, Condition, Product } from "@/components/flip-track/types";
import { toast } from "sonner";
import { Smartphone, Laptop, Tablet, Watch, Headphones, MoreHorizontal, X, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface AddProductSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddProductSheet({ open, onOpenChange }: AddProductSheetProps) {
  const { addProduct } = useFlipTrackStore();
  
  const [category, setCategory] = useState<ProductCategory>("iphone");
  const [name, setName] = useState("");
  const [condition, setCondition] = useState<Condition>("Sealed");
  const [purchasePrice, setPurchasePrice] = useState("");
  const [targetSellPrice, setTargetSellPrice] = useState("");
  const [source, setSource] = useState("");
  const [storage, setStorage] = useState("");
  const [color, setColor] = useState("");

  const categories = [
    { id: "iphone", icon: Smartphone },
    { id: "ipad", icon: Tablet },
    { id: "macbook", icon: Laptop },
    { id: "watch", icon: Watch },
    { id: "airpods", icon: Headphones },
    { id: "other", icon: MoreHorizontal },
  ] as const;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !purchasePrice || !targetSellPrice) {
      toast.error("Please fill in all required fields");
      return;
    }

    const newProduct: Product = {
      id: Math.random().toString(36).substring(7),
      name,
      brand: "Apple",
      category,
      condition,
      purchasePrice: parseFloat(purchasePrice),
      targetSellPrice: parseFloat(targetSellPrice),
      purchaseSource: source || "Unknown",
      dateAcquired: new Date(),
      status: "available",
      notes: "",
      originalBox: true,
      accessories: [],
      variants: [
        {
          id: Math.random().toString(36).substring(7),
          storage: storage || "N/A",
          color: color || "N/A",
          quantity: 1,
        }
      ],
    };

    addProduct(newProduct);
    toast.success("Product added to inventory");
    onOpenChange(false);
    resetForm();
  };

  const resetForm = () => {
    setName("");
    setPurchasePrice("");
    setTargetSellPrice("");
    setSource("");
    setStorage("");
    setColor("");
  };

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="bg-[#1C1C1E] border-[#38383A] text-white max-h-[90vh]">
        <DrawerHeader className="border-b border-[#38383A] px-4 py-3">
          <div className="flex items-center justify-between">
            <DrawerClose asChild>
              <button className="text-[#0A84FF] text-lg">Cancel</button>
            </DrawerClose>
            <DrawerTitle className="text-lg font-bold">New Product</DrawerTitle>
            <button 
              onClick={handleSubmit}
              className="text-[#0A84FF] text-lg font-bold"
            >
              Add
            </button>
          </div>
        </DrawerHeader>

        <form onSubmit={handleSubmit} className="p-4 space-y-6 overflow-y-auto">
          <div className="space-y-3">
            <Label className="text-[#8E8E93] uppercase text-xs font-semibold ml-1">Device Category</Label>
            <div className="grid grid-cols-3 gap-2">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isActive = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={cn(
                      "flex flex-col items-center justify-center p-3 rounded-xl border transition-all",
                      isActive 
                        ? "bg-[#0A84FF]/10 border-[#0A84FF] text-[#0A84FF]" 
                        : "bg-[#2C2C2E] border-transparent text-[#8E8E93]"
                    )}
                  >
                    <Icon size={24} />
                    <span className="text-[10px] mt-1 capitalize">{cat.id}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-4 bg-[#2C2C2E] rounded-xl p-4">
            <div className="space-y-2">
              <Label htmlFor="name">Model Name</Label>
              <Input 
                id="name" 
                placeholder="iPhone 15 Pro Max" 
                className="bg-transparent border-none p-0 h-auto focus-visible:ring-0 text-lg placeholder:text-[#48484A]"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="h-[1px] bg-[#38383A]" />
            <div className="flex items-center justify-between">
              <Label>Condition</Label>
              <Select value={condition} onValueChange={(val: Condition) => setCondition(val)}>
                <SelectTrigger className="w-[180px] bg-transparent border-none text-[#0A84FF] font-medium justify-end p-0 h-auto focus:ring-0">
                  <SelectValue placeholder="Condition" />
                </SelectTrigger>
                <SelectContent className="bg-[#2C2C2E] border-[#38383A] text-white">
                  <SelectItem value="Sealed">Sealed</SelectItem>
                  <SelectItem value="Open Box">Open Box</SelectItem>
                  <SelectItem value="Used - Like New">Used - Like New</SelectItem>
                  <SelectItem value="Used - Good">Used - Good</SelectItem>
                  <SelectItem value="Used - Fair">Used - Fair</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-4 bg-[#2C2C2E] rounded-xl p-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="purchasePrice">Purchase Price</Label>
              <div className="flex items-center">
                <span className="text-[#8E8E93] mr-1">$</span>
                <Input 
                  id="purchasePrice" 
                  type="number"
                  placeholder="0.00" 
                  className="bg-transparent border-none p-0 h-auto focus-visible:ring-0 text-right w-24 text-[#30D158] font-bold"
                  value={purchasePrice}
                  onChange={(e) => setPurchasePrice(e.target.value)}
                />
              </div>
            </div>
            <div className="h-[1px] bg-[#38383A]" />
            <div className="flex items-center justify-between">
              <Label htmlFor="targetSellPrice">Target Sell Price</Label>
              <div className="flex items-center">
                <span className="text-[#8E8E93] mr-1">$</span>
                <Input 
                  id="targetSellPrice" 
                  type="number"
                  placeholder="0.00" 
                  className="bg-transparent border-none p-0 h-auto focus-visible:ring-0 text-right w-24 text-[#0A84FF] font-bold"
                  value={targetSellPrice}
                  onChange={(e) => setTargetSellPrice(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 bg-[#2C2C2E] rounded-xl p-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="storage">Storage</Label>
              <Input 
                id="storage" 
                placeholder="256GB" 
                className="bg-transparent border-none p-0 h-auto focus-visible:ring-0 text-right w-32"
                value={storage}
                onChange={(e) => setStorage(e.target.value)}
              />
            </div>
            <div className="h-[1px] bg-[#38383A]" />
            <div className="flex items-center justify-between">
              <Label htmlFor="color">Color</Label>
              <Input 
                id="color" 
                placeholder="Space Black" 
                className="bg-transparent border-none p-0 h-auto focus-visible:ring-0 text-right w-32"
                value={color}
                onChange={(e) => setColor(e.target.value)}
              />
            </div>
            <div className="h-[1px] bg-[#38383A]" />
            <div className="flex items-center justify-between">
              <Label htmlFor="source">Source</Label>
              <Input 
                id="source" 
                placeholder="Apple Store" 
                className="bg-transparent border-none p-0 h-auto focus-visible:ring-0 text-right w-32"
                value={source}
                onChange={(e) => setSource(e.target.value)}
              />
            </div>
          </div>
          
          <div className="h-20" /> {/* Spacer for scrolling */}
        </form>
      </DrawerContent>
    </Drawer>
  );
}
