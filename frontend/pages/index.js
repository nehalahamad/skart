import Link from 'next/link';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { apiGet } from '../lib/api';
import styles from '../styles/Home.module.css';

export default function Home({ products, vendors, connected }) {
  return (
    <Layout 
      title="Home"
      description="Shop authentic Indian ethnic wear, jewelry, and handicrafts from trusted vendors. Discover sarees, kurtas, lehengas, and more at SKart marketplace."
    >
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <span className={styles.heroTag}>
              <span className={styles.heroDot}></span>
              Multi-Vendor Marketplace
            </span>
            <h1 className={styles.heroTitle}>
              Discover Products from
              <span className={styles.heroAccent}> Trusted Vendors</span>
            </h1>
            <p className={styles.heroDescription}>
              Shop from a curated selection of products across multiple vendors. 
              Quality guaranteed, delivered to your doorstep.
            </p>
            <div className={styles.heroActions}>
              <Link href="/products" className="btn btn-primary btn-lg">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="m21 21-4.35-4.35"/>
                </svg>
                Browse Products
              </Link>
              <Link href="/vendors" className="btn btn-secondary btn-lg">
                View Vendors
              </Link>
            </div>
          </div>
          
          <div className={styles.heroVisual}>
            <div className={styles.heroGrid}>
              <div className={styles.heroCard} style={{ '--delay': '0.1s' }}>
                <div className={styles.heroCardIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m7.5 4.27 9 5.15"/>
                    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
                    <path d="m3.3 7 8.7 5 8.7-5"/>
                    <path d="M12 22V12"/>
                  </svg>
                </div>
                <span>Fast Shipping</span>
              </div>
              <div className={styles.heroCard} style={{ '--delay': '0.2s' }}>
                <div className={styles.heroCardIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
                    <path d="m9 12 2 2 4-4"/>
                  </svg>
                </div>
                <span>Secure Payments</span>
              </div>
              <div className={styles.heroCard} style={{ '--delay': '0.3s' }}>
                <div className={styles.heroCardIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/>
                    <path d="m9.2 22 3-7"/>
                    <path d="m15.2 22-3-7"/>
                  </svg>
                </div>
                <span>Easy Returns</span>
              </div>
              <div className={styles.heroCard} style={{ '--delay': '0.4s' }}>
                <div className={styles.heroCardIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </div>
                <span>Trusted Vendors</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className={styles.heroBackground}>
          <div className={styles.heroOrb1}></div>
          <div className={styles.heroOrb2}></div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.stats}>
        <div className="container">
          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{products.length}+</span>
              <span className={styles.statLabel}>Products</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{vendors.length}+</span>
              <span className={styles.statLabel}>Vendors</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>24/7</span>
              <span className={styles.statLabel}>Support</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>100%</span>
              <span className={styles.statLabel}>Secure</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>Featured Products</h2>
              <p className={styles.sectionDescription}>
                Explore our handpicked selection of top products
              </p>
            </div>
            <Link href="/products" className="btn btn-ghost">
              View All
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14"/>
                <path d="m12 5 7 7-7 7"/>
              </svg>
            </Link>
          </div>
          
          {products.length === 0 ? (
            <div className={styles.emptyState}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="8" cy="21" r="1"/>
                <circle cx="19" cy="21" r="1"/>
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
              </svg>
              <h3>No products available</h3>
              <p>Check back soon for new arrivals!</p>
            </div>
          ) : (
            <div className={styles.productGrid}>
              {products.slice(0, 8).map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Vendors Section */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>Our Vendors</h2>
              <p className={styles.sectionDescription}>
                Meet the trusted sellers on our platform
              </p>
            </div>
            <Link href="/vendors" className="btn btn-ghost">
              View All
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14"/>
                <path d="m12 5 7 7-7 7"/>
              </svg>
            </Link>
          </div>
          
          {vendors.length === 0 ? (
            <div className={styles.emptyState}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
              <h3>No vendors yet</h3>
              <p>Vendors will appear here once they join</p>
            </div>
          ) : (
            <div className={styles.vendorGrid}>
              {vendors.slice(0, 4).map((vendor, index) => (
                <Link 
                  key={vendor.id} 
                  href={`/vendors/${vendor.slug || vendor.id}`}
                  className={styles.vendorCard}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={styles.vendorAvatar}>
                    {vendor.name.charAt(0).toUpperCase()}
                  </div>
                  <div className={styles.vendorInfo}>
                    <h3>{vendor.name}</h3>
                    <div className={styles.vendorStatus}>
                      <span className={`status-dot ${vendor.status === 'active' ? 'active' : 'pending'}`}></span>
                      {vendor.status}
                    </div>
                  </div>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14"/>
                    <path d="m12 5 7 7-7 7"/>
                  </svg>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaContent}>
            <h2>Ready to Start Selling?</h2>
            <p>Join our marketplace and reach thousands of customers</p>
            <Link href="/vendors/register" className="btn btn-primary btn-lg">
              Become a Vendor
            </Link>
          </div>
        </div>
      </section>

      {/* Connection Status (dev mode) */}
      {!connected && (
        <div className={styles.connectionWarning}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
            <path d="M12 9v4"/>
            <path d="M12 17h.01"/>
          </svg>
          Backend not connected. Make sure the API is running.
        </div>
      )}
    </Layout>
  );
}

export async function getServerSideProps() {
  let products = [];
  let vendors = [];
  let connected = false;

  try {
    const [productsData, vendorsData] = await Promise.all([
      apiGet('/api/catalog/products/'),
      apiGet('/api/vendors/'),
    ]);
    products = productsData || [];
    vendors = vendorsData || [];
    connected = true;
  } catch (error) {
    console.error('Failed to fetch data:', error);
  }

  return {
    props: {
      products,
      vendors,
      connected,
    },
  };
}
