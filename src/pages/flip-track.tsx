import { useEffect } from "react";
import { useFlipTrackStore } from "@/components/flip-track/store";
import { TabBar } from "@/components/flip-track/components/tab-bar";
import { InventoryTab } from "@/components/flip-track/tabs/inventory-tab";
import { SalesTab } from "@/components/flip-track/tabs/sales-tab";
import { ExpensesTab } from "@/components/flip-track/tabs/expenses-tab";
import { AnalyticsTab } from "@/components/flip-track/tabs/analytics-tab";
import { SettingsTab } from "@/components/flip-track/tabs/settings-tab";
import { Toaster } from "@/components/ui/sonner";

export default function FlipTrackPage() {
  const activeTab = useFlipTrackStore((state) => state.activeTab);

  // Set dark mode and specific colors for the app
  useEffect(() => {
    document.documentElement.classList.add("dark");
    // iOS feels best with black background
    document.body.style.backgroundColor = "#000000";
    return () => {
      document.body.style.backgroundColor = "";
    };
  }, []);

  const renderTab = () => {
    switch (activeTab) {
      case "inventory":
        return <InventoryTab />;
      case "sales":
        return <SalesTab />;
      case "expenses":
        return <ExpensesTab />;
      case "analytics":
        return <AnalyticsTab />;
      case "settings":
        return <SettingsTab />;
      default:
        return <InventoryTab />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-black text-white font-sans pb-[83px]">
      <main className="flex-1 overflow-y-auto">
        {renderTab()}
      </main>
      
      <TabBar />
      <Toaster position="top-center" theme="dark" />
    </div>
  );
}
