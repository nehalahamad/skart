import Link from 'next/link';
import Layout from '../../components/Layout';
import ProductCard from '../../components/ProductCard';
import { apiGet } from '../../lib/api';
import styles from '../../styles/VendorDetail.module.css';

export default function VendorDetailPage({ vendor, products }) {
  if (!vendor) {
    return (
      <Layout title="Vendor Not Found">
        <div className={styles.page}>
          <div className="container">
            <div className={styles.notFound}>
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <line x1="17" y1="11" x2="22" y2="11"/>
              </svg>
              <h1>Vendor Not Found</h1>
              <p>The vendor you're looking for doesn't exist or has been removed.</p>
              <Link href="/vendors" className="btn btn-primary">
                Browse Vendors
              </Link>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  const vendorProducts = products.filter(p => p.vendor_id === vendor.id);

  return (
    <Layout title={vendor.name}>
      <div className={styles.page}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className="container">
            <nav className={styles.breadcrumb}>
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/vendors">Vendors</Link>
              <span>/</span>
              <span>{vendor.name}</span>
            </nav>

            <div className={styles.heroContent}>
              <div className={styles.avatar}>
                {vendor.name.charAt(0).toUpperCase()}
              </div>

              <div className={styles.info}>
                <div className={styles.titleRow}>
                  <h1>{vendor.name}</h1>
                  <span className={styles.statusBadge}>
                    <span className={`status-dot ${vendor.status === 'active' ? 'active' : 'pending'}`}></span>
                    {vendor.status}
                  </span>
                </div>

                <div className={styles.meta}>
                  {vendor.support_email && (
                    <div className={styles.metaItem}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                      {vendor.support_email}
                    </div>
                  )}
                  {vendor.support_phone && (
                    <div className={styles.metaItem}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                      </svg>
                      {vendor.support_phone}
                    </div>
                  )}
                </div>

                <div className={styles.stats}>
                  <div className={styles.stat}>
                    <span className={styles.statValue}>{vendorProducts.length}</span>
                    <span className={styles.statLabel}>Products</span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.statValue}>4.8</span>
                    <span className={styles.statLabel}>Rating</span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.statValue}>98%</span>
                    <span className={styles.statLabel}>Positive Reviews</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section className={styles.products}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <h2>Products by {vendor.name}</h2>
              <span>{vendorProducts.length} products</span>
            </div>

            {vendorProducts.length === 0 ? (
              <div className={styles.emptyProducts}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="8" cy="21" r="1"/>
                  <circle cx="19" cy="21" r="1"/>
                  <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
                </svg>
                <h3>No products yet</h3>
                <p>This vendor hasn't added any products yet.</p>
              </div>
            ) : (
              <div className={styles.productGrid}>
                {vendorProducts.map((product, index) => (
                  <ProductCard 
                    key={product.id} 
                    product={{ ...product, vendor_name: vendor.name }} 
                    index={index} 
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </Layout>
  );
}

export async function getServerSideProps({ params }) {
  let vendor = null;
  let products = [];

  try {
    const [vendorsData, productsData] = await Promise.all([
      apiGet('/api/vendors/'),
      apiGet('/api/catalog/products/'),
    ]);
    
    vendor = vendorsData.find(v => v.slug === params.slug || v.id === parseInt(params.slug));
    products = productsData || [];
  } catch (error) {
    console.error('Failed to fetch vendor:', error);
  }

  return {
    props: {
      vendor,
      products,
    },
  };
}

