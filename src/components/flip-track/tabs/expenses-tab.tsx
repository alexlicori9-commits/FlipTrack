import { useState, useMemo } from "react";
import { useFlipTrackStore } from "@/components/flip-track/store";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { CreditCard, Plus, Truck, MapPin, Wrench, Megaphone, MoreHorizontal, ShoppingCart } from "lucide-react";
import { AddExpenseSheet } from "@/components/flip-track/sheets/add-expense-sheet";
import { ExpenseCategory } from "@/components/flip-track/types";
import { cn } from "@/lib/utils";

export function ExpensesTab() {
  const { expenses } = useFlipTrackStore();
  const [isAddSheetOpen, setIsAddSheetOpen] = useState(false);

  const totalExpenses = useMemo(() => 
    expenses.reduce((acc, exp) => acc + exp.amount, 0), 
  [expenses]);

  const getCategoryIcon = (category: ExpenseCategory) => {
    switch (category) {
      case "shipping": return <Truck size={18} />;
      case "travel": return <MapPin size={18} />;
      case "repairs": return <Wrench size={18} />;
      case "marketing": return <Megaphone size={18} />;
      case "fees": return <ShoppingCart size={18} />;
      default: return <MoreHorizontal size={18} />;
    }
  };

  const getCategoryColor = (category: ExpenseCategory) => {
    switch (category) {
      case "shipping": return "bg-blue-500/20 text-blue-500";
      case "travel": return "bg-orange-500/20 text-orange-500";
      case "repairs": return "bg-red-500/20 text-red-500";
      case "marketing": return "bg-purple-500/20 text-purple-500";
      case "fees": return "bg-green-500/20 text-green-500";
      default: return "bg-gray-500/20 text-gray-500";
    }
  };

  return (
    <div className="flex flex-col min-h-screen pt-12 px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col space-y-4 mb-6 sticky top-0 bg-black/80 backdrop-blur-md pt-4 pb-2 z-10">
        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-bold tracking-tight">Expenses</h1>
          <Button 
            size="icon" 
            className="rounded-full bg-[#0A84FF] hover:bg-[#0A84FF]/90 text-white"
            onClick={() => setIsAddSheetOpen(true)}
          >
            <Plus size={24} />
          </Button>
        </div>
        
        <div className="bg-[#1C1C1E] p-4 rounded-2xl">
          <div className="flex items-center gap-2 text-[#8E8E93] text-[10px] font-semibold uppercase mb-1">
            <CreditCard size={12} />
            Total Expenses
          </div>
          <div className="text-2xl font-bold text-[#FF453A]">${totalExpenses.toLocaleString()}</div>
        </div>
      </header>

      {expenses.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <div className="w-20 h-20 bg-[#1C1C1E] rounded-3xl flex items-center justify-center text-[#8E8E93]">
            <Plus size={40} />
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-semibold">No expenses yet</h3>
            <p className="text-[#8E8E93]">Keep tabs on your costs!</p>
          </div>
          <Button 
            className="bg-[#0A84FF] text-white rounded-xl"
            onClick={() => setIsAddSheetOpen(true)}
          >
            Add First Expense
          </Button>
        </div>
      ) : (
        <div className="flex flex-col space-y-3 pb-10">
          {expenses.map((expense) => (
            <div key={expense.id} className="bg-[#1C1C1E] p-4 rounded-2xl flex items-center gap-4">
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                getCategoryColor(expense.category)
              )}>
                {getCategoryIcon(expense.category)}
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm truncate">{expense.description}</h3>
                <p className="text-[12px] text-[#8E8E93]">
                  {format(expense.date, "MMM d, yyyy")} • <span className="capitalize">{expense.category}</span>
                </p>
              </div>
              
              <div className="text-right">
                <span className="font-bold text-[#FF453A]">-${expense.amount.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <AddExpenseSheet open={isAddSheetOpen} onOpenChange={setIsAddSheetOpen} />
    </div>
  );
}
