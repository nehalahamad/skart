import { useState } from 'react';
import Link from 'next/link';
import Layout from '../../components/Layout';
import { apiGet } from '../../lib/api';
import styles from '../../styles/Vendors.module.css';

export default function VendorsPage({ vendors }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !statusFilter || vendor.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Layout title="Vendors">
      <div className={styles.page}>
        <div className="container">
          {/* Header */}
          <div className={styles.header}>
            <div className={styles.headerText}>
              <h1>Our Vendors</h1>
              <p>Discover trusted sellers on our marketplace</p>
            </div>
            <Link href="/vendors/register" className="btn btn-primary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <line x1="19" y1="8" x2="19" y2="14"/>
                <line x1="22" y1="11" x2="16" y2="11"/>
              </svg>
              Become a Vendor
            </Link>
          </div>

          {/* Filters */}
          <div className={styles.filters}>
            <div className={styles.searchWrapper}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder="Search vendors..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className={styles.statusFilters}>
              <button
                className={`${styles.statusBtn} ${statusFilter === '' ? styles.active : ''}`}
                onClick={() => setStatusFilter('')}
              >
                All
              </button>
              <button
                className={`${styles.statusBtn} ${statusFilter === 'active' ? styles.active : ''}`}
                onClick={() => setStatusFilter('active')}
              >
                <span className="status-dot active"></span>
                Active
              </button>
              <button
                className={`${styles.statusBtn} ${statusFilter === 'pending' ? styles.active : ''}`}
                onClick={() => setStatusFilter('pending')}
              >
                <span className="status-dot pending"></span>
                Pending
              </button>
            </div>
          </div>

          {/* Vendors Grid */}
          {filteredVendors.length === 0 ? (
            <div className={styles.emptyState}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
              <h3>No vendors found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className={styles.grid}>
              {filteredVendors.map((vendor, index) => (
                <Link
                  key={vendor.id}
                  href={`/vendors/${vendor.slug || vendor.id}`}
                  className={styles.card}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={styles.cardHeader}>
                    <div className={styles.avatar}>
                      {vendor.name.charAt(0).toUpperCase()}
                    </div>
                    <div className={styles.statusBadge}>
                      <span className={`status-dot ${vendor.status === 'active' ? 'active' : 'pending'}`}></span>
                      {vendor.status}
                    </div>
                  </div>

                  <div className={styles.cardBody}>
                    <h3>{vendor.name}</h3>
                    {vendor.support_email && (
                      <p className={styles.email}>{vendor.support_email}</p>
                    )}
                  </div>

                  <div className={styles.cardFooter}>
                    <div className={styles.stats}>
                      <div className={styles.stat}>
                        <span className={styles.statValue}>24</span>
                        <span className={styles.statLabel}>Products</span>
                      </div>
                      <div className={styles.stat}>
                        <span className={styles.statValue}>4.8</span>
                        <span className={styles.statLabel}>Rating</span>
                      </div>
                    </div>
                    <div className={styles.viewBtn}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14"/>
                        <path d="m12 5 7 7-7 7"/>
                      </svg>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

export async function getServerSideProps() {
  let vendors = [];

  try {
    vendors = await apiGet('/api/vendors/');
  } catch (error) {
    console.error('Failed to fetch vendors:', error);
  }

  return {
    props: {
      vendors,
    },
  };
}

