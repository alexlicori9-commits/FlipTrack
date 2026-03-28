import { useFlipTrackStore } from "@/components/flip-track/store";
import { 
  Globe, Shield, Database, Download, FileText, 
  MessageCircle, Star, Info, ChevronRight, LogOut 
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export function SettingsTab() {
  const { currency, setCurrency } = useFlipTrackStore();

  const handleExport = (type: string) => {
    toast.success(`Exporting ${type} data...`);
  };

  return (
    <div className="flex flex-col min-h-screen pt-12 pb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="px-4 mb-6">
        <h1 className="text-4xl font-bold tracking-tight">Settings</h1>
      </header>

      <div className="space-y-8">
        <section>
          <h3 className="text-[#8E8E93] text-xs font-semibold uppercase ml-5 mb-2">Preferences</h3>
          <div className="bg-[#1C1C1E] mx-4 rounded-2xl overflow-hidden divide-y divide-[#2C2C2E]">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-500 flex items-center justify-center">
                  <Globe size={18} />
                </div>
                <span className="font-medium">Currency</span>
              </div>
              <Select value={currency} onValueChange={setCurrency}>
                <SelectTrigger className="w-[100px] bg-transparent border-none text-[#8E8E93] font-medium justify-end p-0 h-auto focus:ring-0">
                  <SelectValue placeholder="USD" />
                </SelectTrigger>
                <SelectContent className="bg-[#2C2C2E] border-[#38383A] text-white">
                  <SelectItem value="USD">USD ($)</SelectItem>
                  <SelectItem value="EUR">EUR (€)</SelectItem>
                  <SelectItem value="GBP">GBP (£)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-500 flex items-center justify-center">
                  <Database size={18} />
                </div>
                <span className="font-medium">iCloud Sync</span>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-[#8E8E93] text-xs font-semibold uppercase ml-5 mb-2">Data Management</h3>
          <div className="bg-[#1C1C1E] mx-4 rounded-2xl overflow-hidden divide-y divide-[#2C2C2E]">
            <button 
              onClick={() => handleExport("Inventory")}
              className="w-full flex items-center justify-between p-4 active:bg-[#2C2C2E] transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-500/20 text-green-500 flex items-center justify-center">
                  <Download size={18} />
                </div>
                <span className="font-medium">Export Inventory (CSV)</span>
              </div>
              <ChevronRight size={16} className="text-[#38383A]" />
            </button>
            <button 
              onClick={() => handleExport("Sales")}
              className="w-full flex items-center justify-between p-4 active:bg-[#2C2C2E] transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-500 flex items-center justify-center">
                  <FileText size={18} />
                </div>
                <span className="font-medium">Export Sales (CSV)</span>
              </div>
              <ChevronRight size={16} className="text-[#38383A]" />
            </button>
          </div>
        </section>

        <section>
          <h3 className="text-[#8E8E93] text-xs font-semibold uppercase ml-5 mb-2">Support</h3>
          <div className="bg-[#1C1C1E] mx-4 rounded-2xl overflow-hidden divide-y divide-[#2C2C2E]">
            <div className="flex items-center justify-between p-4 cursor-pointer active:bg-[#2C2C2E]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-500 flex items-center justify-center">
                  <Star size={18} />
                </div>
                <span className="font-medium">Rate FlipTrack</span>
              </div>
              <ChevronRight size={16} className="text-[#38383A]" />
            </div>
            <div className="flex items-center justify-between p-4 cursor-pointer active:bg-[#2C2C2E]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-400/20 text-blue-400 flex items-center justify-center">
                  <MessageCircle size={18} />
                </div>
                <span className="font-medium">Contact Support</span>
              </div>
              <ChevronRight size={16} className="text-[#38383A]" />
            </div>
            <div className="flex items-center justify-between p-4 cursor-pointer active:bg-[#2C2C2E]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gray-500/20 text-gray-500 flex items-center justify-center">
                  <Info size={18} />
                </div>
                <span className="font-medium">About FlipTrack</span>
              </div>
              <div className="flex items-center gap-1 text-[#8E8E93] text-sm">
                v1.0.4
                <ChevronRight size={16} className="text-[#38383A]" />
              </div>
            </div>
          </div>
        </section>

        <section className="px-4">
          <button className="w-full bg-[#1C1C1E] text-[#FF453A] font-bold p-4 rounded-2xl flex items-center justify-center gap-2 active:bg-[#2C2C2E] transition-colors">
            <LogOut size={18} />
            Reset All Data
          </button>
          <p className="text-center text-[#8E8E93] text-[10px] mt-4 px-10">
            FlipTrack version 1.0.4 (2024.03.20)
            <br />
            Designed for Apple device resellers.
          </p>
        </section>
      </div>
    </div>
  );
}
