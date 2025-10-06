import { X, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';

export interface FilterOptions {
  priceRange: [number, number];
  brands: string[];
  productTypes: string[];
  tags: string[];
}

interface FilterPanelProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterOptions;
  onApplyFilters: (filters: FilterOptions) => void;
  availableBrands: string[];
  availableTags: string[];
}

export function FilterPanel({
  isOpen,
  onClose,
  filters,
  onApplyFilters,
  availableBrands,
  availableTags,
}: FilterPanelProps) {
  const [localFilters, setLocalFilters] = useState<FilterOptions>(filters);

  const handlePriceChange = (index: 0 | 1, value: number) => {
    const newRange: [number, number] = [...localFilters.priceRange] as [number, number];
    newRange[index] = value;
    setLocalFilters({ ...localFilters, priceRange: newRange });
  };

  const toggleBrand = (brand: string) => {
    const brands = localFilters.brands.includes(brand)
      ? localFilters.brands.filter((b) => b !== brand)
      : [...localFilters.brands, brand];
    setLocalFilters({ ...localFilters, brands });
  };

  const toggleTag = (tag: string) => {
    const tags = localFilters.tags.includes(tag)
      ? localFilters.tags.filter((t) => t !== tag)
      : [...localFilters.tags, tag];
    setLocalFilters({ ...localFilters, tags });
  };

  const handleApply = () => {
    onApplyFilters(localFilters);
    onClose();
  };

  const handleReset = () => {
    const resetFilters: FilterOptions = {
      priceRange: [0, 50],
      brands: [],
      productTypes: [],
      tags: [],
    };
    setLocalFilters(resetFilters);
    onApplyFilters(resetFilters);
  };

  if (!isOpen) return null;

  const activeFilterCount =
    localFilters.brands.length +
    localFilters.tags.length +
    (localFilters.priceRange[0] > 0 || localFilters.priceRange[1] < 50 ? 1 : 0);

  return (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
        onClick={onClose}
      />
      <div
        className={`fixed lg:sticky top-0 right-0 h-full lg:h-auto w-80 bg-white shadow-xl z-50 overflow-y-auto transition-transform lg:transform-none ${
          isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="sticky top-0 bg-white border-b z-10 p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-bold text-gray-900">Filtres</h2>
            {activeFilterCount > 0 && (
              <span className="bg-sky-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                {activeFilterCount}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-6">
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Fourchette de prix</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  value={localFilters.priceRange[0]}
                  onChange={(e) => handlePriceChange(0, parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Min"
                  min="0"
                />
                <span className="text-gray-500">-</span>
                <input
                  type="number"
                  value={localFilters.priceRange[1]}
                  onChange={(e) => handlePriceChange(1, parseFloat(e.target.value) || 50)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Max"
                  min="0"
                />
              </div>
              <div className="relative pt-1">
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={localFilters.priceRange[1]}
                  onChange={(e) => handlePriceChange(1, parseFloat(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-500"
                />
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>{localFilters.priceRange[0]}€</span>
                <span>{localFilters.priceRange[1]}€</span>
              </div>
            </div>
          </div>

          {availableBrands.length > 0 && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Marques</h3>
              <div className="space-y-2">
                {availableBrands.map((brand) => (
                  <label
                    key={brand}
                    className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded-lg cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={localFilters.brands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                      className="w-4 h-4 text-green-500 rounded focus:ring-green-500"
                    />
                    <span className="text-sm text-gray-700">{brand}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {availableTags.length > 0 && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Type de produit</h3>
              <div className="space-y-2">
                {availableTags.map((tag) => (
                  <label
                    key={tag}
                    className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded-lg cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={localFilters.tags.includes(tag)}
                      onChange={() => toggleTag(tag)}
                      className="w-4 h-4 text-green-500 rounded focus:ring-green-500"
                    />
                    <span className="text-sm text-gray-700 capitalize">{tag}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="sticky bottom-0 bg-white border-t p-4 space-y-2">
          <button
            onClick={handleApply}
            className="w-full bg-sky-600 hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition-colors"
          >
            Appliquer les filtres
          </button>
          <button
            onClick={handleReset}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold transition-colors"
          >
            Réinitialiser
          </button>
        </div>
      </div>
    </>
  );
}
