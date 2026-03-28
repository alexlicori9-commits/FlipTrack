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
import { ExpenseCategory, Expense } from "@/components/flip-track/types";
import { toast } from "sonner";
import { DollarSign, Truck, MapPin, Wrench, Megaphone, MoreHorizontal, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";

interface AddExpenseSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddExpenseSheet({ open, onOpenChange }: AddExpenseSheetProps) {
  const { addExpense } = useFlipTrackStore();
  
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<ExpenseCategory>("shipping");
  const [description, setDescription] = useState("");

  const categories = [
    { id: "shipping", icon: Truck },
    { id: "travel", icon: MapPin },
    { id: "repairs", icon: Wrench },
    { id: "marketing", icon: Megaphone },
    { id: "fees", icon: ShoppingCart },
    { id: "other", icon: MoreHorizontal },
  ] as const;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || !description) {
      toast.error("Please fill in all fields");
      return;
    }

    const newExpense: Expense = {
      id: Math.random().toString(36).substring(7),
      amount: parseFloat(amount),
      category,
      date: new Date(),
      description,
    };

    addExpense(newExpense);
    toast.success("Expense added");
    onOpenChange(false);
    setAmount("");
    setDescription("");
  };

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="bg-[#1C1C1E] border-[#38383A] text-white">
        <DrawerHeader className="border-b border-[#38383A] px-4 py-3">
          <div className="flex items-center justify-between">
            <DrawerClose asChild>
              <button className="text-[#0A84FF] text-lg">Cancel</button>
            </DrawerClose>
            <DrawerTitle className="text-lg font-bold">New Expense</DrawerTitle>
            <button 
              onClick={handleSubmit}
              className="text-[#0A84FF] text-lg font-bold"
            >
              Add
            </button>
          </div>
        </DrawerHeader>

        <form onSubmit={handleSubmit} className="p-4 space-y-6">
          <div className="space-y-3">
            <Label className="text-[#8E8E93] uppercase text-xs font-semibold ml-1">Category</Label>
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
            <div className="flex items-center justify-between">
              <Label htmlFor="amount" className="flex items-center gap-2">
                <DollarSign size={18} className="text-[#FF453A]" />
                Amount
              </Label>
              <Input 
                id="amount" 
                type="number"
                placeholder="0.00" 
                className="bg-transparent border-none p-0 h-auto focus-visible:ring-0 text-right w-24 text-xl font-bold text-[#FF453A]"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
            <div className="h-[1px] bg-[#38383A]" />
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input 
                id="description" 
                placeholder="What was this for?" 
                className="bg-transparent border-none p-0 h-auto focus-visible:ring-0 text-lg placeholder:text-[#48484A]"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </div>

          <Button 
            className="w-full bg-[#0A84FF] hover:bg-[#0A84FF]/90 text-white rounded-xl h-12 text-lg font-bold"
            type="submit"
          >
            Log Expense
          </Button>
          
          <div className="h-10" />
        </form>
      </DrawerContent>
    </Drawer>
  );
}
