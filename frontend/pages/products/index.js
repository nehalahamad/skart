import { useState, useMemo } from 'react';
import Layout from '../../components/Layout';
import ProductCard from '../../components/ProductCard';
import { apiGet } from '../../lib/api';
import styles from '../../styles/Products.module.css';

// Available colors for filter
const availableColors = [
  { name: 'Red', value: 'red', hex: '#C41E3A' },
  { name: 'Blue', value: 'blue', hex: '#4169E1' },
  { name: 'Green', value: 'green', hex: '#228B22' },
  { name: 'Pink', value: 'pink', hex: '#FF69B4' },
  { name: 'Yellow', value: 'yellow', hex: '#FFD700' },
  { name: 'Orange', value: 'orange', hex: '#FF8C00' },
  { name: 'Purple', value: 'purple', hex: '#800080' },
  { name: 'Maroon', value: 'maroon', hex: '#800020' },
  { name: 'Gold', value: 'gold', hex: '#DAA520' },
  { name: 'White', value: 'white', hex: '#FFFFFF' },
  { name: 'Black', value: 'black', hex: '#1a1a1a' },
];

// Price ranges for filter
const priceRanges = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under ₹500', min: 0, max: 50000 },
  { label: '₹500 - ₹1,000', min: 50000, max: 100000 },
  { label: '₹1,000 - ₹2,500', min: 100000, max: 250000 },
  { label: '₹2,500 - ₹5,000', min: 250000, max: 500000 },
  { label: '₹5,000 - ₹10,000', min: 500000, max: 1000000 },
  { label: 'Above ₹10,000', min: 1000000, max: Infinity },
];

export default function ProductsPage({ products, vendors }) {
  const [search, setSearch] = useState('');
  const [selectedVendor, setSelectedVendor] = useState('');
  const [selectedPriceRange, setSelectedPriceRange] = useState(0);
  const [selectedColors, setSelectedColors] = useState([]);
  const [sortBy, setSortBy] = useState('title');
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);

  // Toggle color selection
  const toggleColor = (colorValue) => {
    setSelectedColors(prev => 
      prev.includes(colorValue)
        ? prev.filter(c => c !== colorValue)
        : [...prev, colorValue]
    );
  };

  // Clear all filters
  const clearAllFilters = () => {
    setSearch('');
    setSelectedVendor('');
    setSelectedPriceRange(0);
    setSelectedColors([]);
  };

  // Check if any filters are active
  const hasActiveFilters = search || selectedVendor || selectedPriceRange > 0 || selectedColors.length > 0;

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    const priceRange = priceRanges[selectedPriceRange];
    
    return products
      .filter(product => {
        // Search filter
        const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());
        
        // Vendor filter
        const matchesVendor = !selectedVendor || product.vendor_id === parseInt(selectedVendor);
        
        // Price filter
        const productPrice = product.skus?.[0]?.price_paise || 0;
        const matchesPrice = productPrice >= priceRange.min && productPrice < priceRange.max;
        
        // Color filter - check if product title or description contains color keywords
        const matchesColor = selectedColors.length === 0 || selectedColors.some(color => {
          const searchText = `${product.title} ${product.description || ''}`.toLowerCase();
          return searchText.includes(color.toLowerCase());
        });
        
        return matchesSearch && matchesVendor && matchesPrice && matchesColor;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case 'title':
            return a.title.localeCompare(b.title);
          case 'title-desc':
            return b.title.localeCompare(a.title);
          case 'price-low':
            return (a.skus?.[0]?.price_paise || 0) - (b.skus?.[0]?.price_paise || 0);
          case 'price-high':
            return (b.skus?.[0]?.price_paise || 0) - (a.skus?.[0]?.price_paise || 0);
          case 'newest':
            return new Date(b.created_at) - new Date(a.created_at);
          default:
            return 0;
        }
      });
  }, [products, search, selectedVendor, selectedPriceRange, selectedColors, sortBy]);

  return (
    <Layout 
      title="Products"
      description="Browse our complete collection of authentic Indian ethnic wear, jewelry, and handicrafts. Filter by vendor, price, color, sort by name or newest arrivals."
    >
      <div className={styles.page}>
        <div className="container">
          {/* Header */}
          <div className={styles.header}>
            <div>
              <h1 className={styles.title}>All Products</h1>
              <p className={styles.subtitle}>
                {filteredProducts.length} products available
              </p>
            </div>
          </div>

          {/* Main Filters Bar */}
          <div className={styles.filters}>
            <div className={styles.searchWrapper}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="search"
                id="product-search"
                className={styles.searchInput}
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search products"
              />
              {search && (
                <button 
                  className={styles.clearBtn}
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              )}
            </div>

            <div className={styles.filterGroup}>
              {/* Filter Toggle Button (Mobile) */}
              <button
                className={`${styles.filterToggleBtn} ${showFilters ? styles.active : ''}`}
                onClick={() => setShowFilters(!showFilters)}
                aria-label="Toggle filters"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
                </svg>
                Filters
                {hasActiveFilters && <span className={styles.filterBadge}>{selectedColors.length + (selectedPriceRange > 0 ? 1 : 0) + (selectedVendor ? 1 : 0)}</span>}
              </button>

              <label htmlFor="sort-by" className="visually-hidden">Sort products</label>
              <select
                id="sort-by"
                className={styles.select}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products by"
              >
                <option value="title">Name A-Z</option>
                <option value="title-desc">Name Z-A</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest First</option>
              </select>

              <div className={styles.viewToggle}>
                <button
                  className={`${styles.viewBtn} ${viewMode === 'grid' ? styles.active : ''}`}
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7"/>
                    <rect x="14" y="3" width="7" height="7"/>
                    <rect x="14" y="14" width="7" height="7"/>
                    <rect x="3" y="14" width="7" height="7"/>
                  </svg>
                </button>
                <button
                  className={`${styles.viewBtn} ${viewMode === 'list' ? styles.active : ''}`}
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="8" y1="6" x2="21" y2="6"/>
                    <line x1="8" y1="12" x2="21" y2="12"/>
                    <line x1="8" y1="18" x2="21" y2="18"/>
                    <line x1="3" y1="6" x2="3.01" y2="6"/>
                    <line x1="3" y1="12" x2="3.01" y2="12"/>
                    <line x1="3" y1="18" x2="3.01" y2="18"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Expanded Filters Panel */}
          <div className={`${styles.filtersPanel} ${showFilters ? styles.show : ''}`}>
            {/* Vendor Filter */}
            <div className={styles.filterSection}>
              <h4 className={styles.filterTitle}>Vendor</h4>
              <select
                id="vendor-filter"
                className={styles.select}
                value={selectedVendor}
                onChange={(e) => setSelectedVendor(e.target.value)}
                aria-label="Filter by vendor"
              >
                <option value="">All Vendors</option>
                {vendors.map(vendor => (
                  <option key={vendor.id} value={vendor.id}>{vendor.name}</option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div className={styles.filterSection}>
              <h4 className={styles.filterTitle}>Price Range</h4>
              <div className={styles.priceRanges}>
                {priceRanges.map((range, index) => (
                  <button
                    key={index}
                    className={`${styles.priceRangeBtn} ${selectedPriceRange === index ? styles.active : ''}`}
                    onClick={() => setSelectedPriceRange(index)}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Filter */}
            <div className={styles.filterSection}>
              <h4 className={styles.filterTitle}>Colors</h4>
              <div className={styles.colorSwatches}>
                {availableColors.map(color => (
                  <button
                    key={color.value}
                    className={`${styles.colorSwatch} ${selectedColors.includes(color.value) ? styles.active : ''}`}
                    onClick={() => toggleColor(color.value)}
                    title={color.name}
                    aria-label={`Filter by ${color.name}`}
                    style={{ '--swatch-color': color.hex }}
                  >
                    {selectedColors.includes(color.value) && (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <button 
                className={styles.clearAllBtn}
                onClick={clearAllFilters}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
                Clear All Filters
              </button>
            )}
          </div>

          {/* Active Filters Tags */}
          {hasActiveFilters && (
            <div className={styles.activeFilters}>
              {selectedPriceRange > 0 && (
                <span className={styles.filterTag}>
                  {priceRanges[selectedPriceRange].label}
                  <button onClick={() => setSelectedPriceRange(0)} aria-label="Remove price filter">×</button>
                </span>
              )}
              {selectedColors.map(color => (
                <span key={color} className={styles.filterTag}>
                  <span 
                    className={styles.filterTagColor} 
                    style={{ backgroundColor: availableColors.find(c => c.value === color)?.hex }}
                  />
                  {availableColors.find(c => c.value === color)?.name}
                  <button onClick={() => toggleColor(color)} aria-label={`Remove ${color} filter`}>×</button>
                </span>
              ))}
              {selectedVendor && (
                <span className={styles.filterTag}>
                  {vendors.find(v => v.id === parseInt(selectedVendor))?.name}
                  <button onClick={() => setSelectedVendor('')} aria-label="Remove vendor filter">×</button>
                </span>
              )}
            </div>
          )}

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className={styles.emptyState}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <h3>No products found</h3>
              <p>Try adjusting your search or filters</p>
              <button 
                className="btn btn-secondary"
                onClick={clearAllFilters}
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className={`${styles.productGrid} ${viewMode === 'list' ? styles.listView : ''}`}>
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

export async function getServerSideProps() {
  let products = [];
  let vendors = [];

  try {
    const [productsData, vendorsData] = await Promise.all([
      apiGet('/api/catalog/products/'),
      apiGet('/api/vendors/'),
    ]);
    products = productsData || [];
    vendors = vendorsData || [];
  } catch (error) {
    console.error('Failed to fetch products:', error);
  }

  return {
    props: {
      products,
      vendors,
    },
  };
}
