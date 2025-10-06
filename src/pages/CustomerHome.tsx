import { useState, useMemo } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { Header } from '../components/Header';
import { CategoryFilter } from '../components/CategoryFilter';
import { ProductCard } from '../components/ProductCard';
import { CartSidebar } from '../components/CartSidebar';
import { FilterPanel, FilterOptions } from '../components/FilterPanel';
import { mockProducts, mockCategories } from '../data/mockData';
import type { Product } from '../types';

interface CustomerHomeProps {
  onCheckout: () => void;
  onProductClick: (product: Product) => void;
}

export function CustomerHome({ onCheckout, onProductClick }: CustomerHomeProps) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({
    priceRange: [0, 50],
    brands: [],
    productTypes: [],
    tags: [],
  });

  const availableBrands = useMemo(() => {
    const brands = new Set<string>();
    mockProducts.forEach((p) => {
      if (p.brand) brands.add(p.brand);
    });
    return Array.from(brands).sort();
  }, []);

  const availableTags = useMemo(() => {
    const tags = new Set<string>();
    mockProducts.forEach((p) => {
      p.tags.forEach((tag) => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, []);

  const filteredProducts = useMemo(() => {
    let products = mockProducts;

    if (selectedCategory) {
      products = products.filter((p) => p.category_id === selectedCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.brand?.toLowerCase().includes(query) ||
          p.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    products = products.filter((p) => {
      if (p.price < filters.priceRange[0] || p.price > filters.priceRange[1]) {
        return false;
      }

      if (filters.brands.length > 0 && !filters.brands.includes(p.brand || '')) {
        return false;
      }

      if (filters.tags.length > 0) {
        const hasTag = p.tags.some((tag) => filters.tags.includes(tag));
        if (!hasTag) return false;
      }

      return true;
    });

    return products;
  }, [selectedCategory, searchQuery, filters]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        onCartClick={() => setIsCartOpen(true)}
        onSearchChange={setSearchQuery}
        showSearch={true}
      />

      <CategoryFilter
        categories={mockCategories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {selectedCategory
                ? mockCategories.find((c) => c.id === selectedCategory)?.name
                : 'Tous les produits'}
            </h2>
            <p className="text-gray-600">
              {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''}{' '}
              disponible{filteredProducts.length > 1 ? 's' : ''}
            </p>
          </div>
          <button
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
          >
            <SlidersHorizontal className="w-5 h-5 text-gray-600" />
            <span className="font-medium text-gray-700">Filtres</span>
            {(filters.brands.length > 0 ||
              filters.tags.length > 0 ||
              filters.priceRange[0] > 0 ||
              filters.priceRange[1] < 50) && (
              <span className="bg-sky-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                {filters.brands.length +
                  filters.tags.length +
                  (filters.priceRange[0] > 0 || filters.priceRange[1] < 50 ? 1 : 0)}
              </span>
            )}
          </button>
        </div>

        <div className="flex gap-6">
          <div className="hidden lg:block flex-shrink-0">
            <FilterPanel
              isOpen={true}
              onClose={() => {}}
              filters={filters}
              onApplyFilters={setFilters}
              availableBrands={availableBrands}
              availableTags={availableTags}
            />
          </div>

          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600">Aucun produit trouvé</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onClick={() => onProductClick(product)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <FilterPanel
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        filters={filters}
        onApplyFilters={setFilters}
        availableBrands={availableBrands}
        availableTags={availableTags}
      />

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={() => {
          setIsCartOpen(false);
          onCheckout();
        }}
      />
    </div>
  );
}
