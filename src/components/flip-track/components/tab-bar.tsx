import { Package, DollarSign, CreditCard, BarChart3, Settings } from "lucide-react";
import { useFlipTrackStore } from "@/components/flip-track/store";
import { cn } from "@/lib/utils";

export function TabBar() {
  const { activeTab, setActiveTab } = useFlipTrackStore();

  const tabs = [
    { id: "inventory", label: "Inventory", icon: Package },
    { id: "sales", label: "Sales", icon: DollarSign },
    { id: "expenses", label: "Expenses", icon: CreditCard },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ] as const;

  return (
    <div className="fixed bottom-0 left-0 right-0 h-[83px] bg-[#1C1C1E]/80 backdrop-blur-xl border-t border-[#38383A] flex items-start justify-around px-2 pt-2 z-50">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="flex flex-col items-center justify-center w-full pt-1 transition-all duration-200"
          >
            <div className={cn(
              "p-1.5 rounded-full",
              isActive ? "text-[#0A84FF]" : "text-[#8E8E93]"
            )}>
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className={cn(
              "text-[10px] mt-0.5 font-medium",
              isActive ? "text-[#0A84FF]" : "text-[#8E8E93]"
            )}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
