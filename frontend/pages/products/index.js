import { useState } from 'react';
import Layout from '../../components/Layout';
import ProductCard from '../../components/ProductCard';
import { apiGet } from '../../lib/api';
import styles from '../../styles/Products.module.css';

export default function ProductsPage({ products, vendors }) {
  const [search, setSearch] = useState('');
  const [selectedVendor, setSelectedVendor] = useState('');
  const [sortBy, setSortBy] = useState('title');
  const [viewMode, setViewMode] = useState('grid');

  // Filter and sort products
  const filteredProducts = products
    .filter(product => {
      const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());
      const matchesVendor = !selectedVendor || product.vendor_id === parseInt(selectedVendor);
      return matchesSearch && matchesVendor;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'title-desc':
          return b.title.localeCompare(a.title);
        case 'newest':
          return new Date(b.created_at) - new Date(a.created_at);
        default:
          return 0;
      }
    });

  return (
    <Layout 
      title="Products"
      description="Browse our complete collection of authentic Indian ethnic wear, jewelry, and handicrafts. Filter by vendor, sort by name or newest arrivals."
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

          {/* Filters Bar */}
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
              <label htmlFor="vendor-filter" className="visually-hidden">Filter by vendor</label>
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
                onClick={() => {
                  setSearch('');
                  setSelectedVendor('');
                }}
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

