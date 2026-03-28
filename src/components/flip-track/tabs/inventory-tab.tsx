import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, Plus, Grid2X2, List as ListIcon } from "lucide-react";
import { useFlipTrackStore } from "@/components/flip-track/store";
import { ProductCard } from "@/components/flip-track/components/product-card";
import { ProductListRow } from "@/components/flip-track/components/product-list-row";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { AddProductSheet } from "@/components/flip-track/sheets/add-product-sheet";
import { cn } from "@/lib/utils";
import { ProductCategory } from "@/components/flip-track/types";

export function InventoryTab() {
  const { products } = useFlipTrackStore();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<ProductCategory | "all">("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isAddSheetOpen, setIsAddSheetOpen] = useState(false);

  const categories: (ProductCategory | "all")[] = ["all", "iphone", "ipad", "macbook", "watch", "airpods", "other"];

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                           p.variants.some(v => v.color.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = category === "all" || p.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [products, search, category]);

  return (
    <div className="flex flex-col min-h-screen pt-12 px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col space-y-4 mb-6 sticky top-0 bg-black/80 backdrop-blur-md pt-4 pb-2 z-10">
        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-bold tracking-tight">Inventory</h1>
          <Button 
            size="icon" 
            className="rounded-full bg-[#0A84FF] hover:bg-[#0A84FF]/90 text-white"
            onClick={() => setIsAddSheetOpen(true)}
          >
            <Plus size={24} />
          </Button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8E8E93]" size={18} />
          <Input
            placeholder="Search models, colors..."
            className="pl-10 bg-[#1C1C1E] border-none text-white h-10 rounded-xl focus-visible:ring-1 focus-visible:ring-[#0A84FF]"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex items-center space-x-2 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap capitalize",
                category === cat 
                  ? "bg-[#0A84FF] text-white" 
                  : "bg-[#1C1C1E] text-[#8E8E93]"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 bg-[#1C1C1E] p-1 rounded-lg">
            <button
              onClick={() => setViewMode("grid")}
              className={cn(
                "p-1.5 rounded-md transition-colors",
                viewMode === "grid" ? "bg-[#2C2C2E] text-white shadow-sm" : "text-[#8E8E93]"
              )}
            >
              <Grid2X2 size={18} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={cn(
                "p-1.5 rounded-md transition-colors",
                viewMode === "list" ? "bg-[#2C2C2E] text-white shadow-sm" : "text-[#8E8E93]"
              )}
            >
              <ListIcon size={18} />
            </button>
          </div>
          
          <div className="flex items-center text-[#8E8E93] text-sm font-medium">
            <SlidersHorizontal size={16} className="mr-1.5" />
            Sort: Date Added
          </div>
        </div>
      </header>

      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <div className="w-20 h-20 bg-[#1C1C1E] rounded-3xl flex items-center justify-center text-[#8E8E93]">
            <Plus size={40} />
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-semibold">No devices yet</h3>
            <p className="text-[#8E8E93]">Start building your inventory!</p>
          </div>
          <Button 
            className="bg-[#0A84FF] text-white rounded-xl"
            onClick={() => setIsAddSheetOpen(true)}
          >
            Add First Product
          </Button>
        </div>
      ) : (
        <div className={cn(
          "pb-10",
          viewMode === "grid" ? "grid grid-cols-2 gap-4" : "flex flex-col space-y-3"
        )}>
          {filteredProducts.map((product) => (
            viewMode === "grid" ? (
              <ProductCard key={product.id} product={product} />
            ) : (
              <ProductListRow key={product.id} product={product} />
            )
          ))}
        </div>
      )}

      <AddProductSheet open={isAddSheetOpen} onOpenChange={setIsAddSheetOpen} />
    </div>
  );
}
