import { useState } from 'react';
import Link from 'next/link';
import Layout from '../../components/Layout';
import { apiGet } from '../../lib/api';
import styles from '../../styles/Account.module.css';

export default function AccountPage({ user, orders }) {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: 'user' },
    { id: 'orders', label: 'Orders', icon: 'package' },
    { id: 'addresses', label: 'Addresses', icon: 'map-pin' },
    { id: 'settings', label: 'Settings', icon: 'settings' },
  ];

  return (
    <Layout title="My Account">
      <div className={styles.page}>
        <div className="container">
          <div className={styles.content}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
              <div className={styles.userCard}>
                <div className={styles.avatar}>
                  {user?.username?.charAt(0)?.toUpperCase() || 'G'}
                </div>
                <div className={styles.userInfo}>
                  <h2>{user?.username || 'Guest User'}</h2>
                  <p>{user?.authenticated ? 'Logged in' : 'Not logged in'}</p>
                </div>
              </div>

              <nav className={styles.nav}>
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    className={`${styles.navItem} ${activeTab === tab.id ? styles.active : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.id === 'user' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                      </svg>
                    )}
                    {tab.id === 'profile' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                      </svg>
                    )}
                    {tab.id === 'orders' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16.5 9.4 7.55 4.24"/>
                        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                        <polyline points="3.29 7 12 12 20.71 7"/>
                        <line x1="12" y1="22" x2="12" y2="12"/>
                      </svg>
                    )}
                    {tab.id === 'addresses' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                        <circle cx="12" cy="10" r="3"/>
                      </svg>
                    )}
                    {tab.id === 'settings' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                    )}
                    {tab.label}
                  </button>
                ))}
              </nav>

              {!user?.authenticated && (
                <div className={styles.loginCta}>
                  <p>Sign in to access your account</p>
                  <Link href="/login" className="btn btn-primary">
                    Sign In
                  </Link>
                </div>
              )}
            </aside>

            {/* Main Content */}
            <main className={styles.main}>
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div className={styles.section}>
                  <h2>Profile Information</h2>
                  <form className={styles.form}>
                    <div className={styles.formGrid}>
                      <div className={styles.formGroup}>
                        <label>First Name</label>
                        <input type="text" placeholder="John" />
                      </div>
                      <div className={styles.formGroup}>
                        <label>Last Name</label>
                        <input type="text" placeholder="Doe" />
                      </div>
                      <div className={styles.formGroup}>
                        <label>Email</label>
                        <input type="email" placeholder="john@example.com" />
                      </div>
                      <div className={styles.formGroup}>
                        <label>Phone</label>
                        <input type="tel" placeholder="+91 98765 43210" />
                      </div>
                    </div>
                    <button type="submit" className="btn btn-primary">
                      Save Changes
                    </button>
                  </form>
                </div>
              )}

              {/* Orders Tab */}
              {activeTab === 'orders' && (
                <div className={styles.section}>
                  <h2>Recent Orders</h2>
                  {orders.length === 0 ? (
                    <div className={styles.emptyState}>
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="1" y="3" width="22" height="18" rx="2" ry="2"/>
                        <line x1="1" y1="9" x2="23" y2="9"/>
                      </svg>
                      <p>No orders yet</p>
                      <Link href="/products" className="btn btn-secondary">
                        Start Shopping
                      </Link>
                    </div>
                  ) : (
                    <div className={styles.ordersList}>
                      {orders.slice(0, 5).map(order => (
                        <Link key={order.id} href={`/orders/${order.id}`} className={styles.orderItem}>
                          <div className={styles.orderMeta}>
                            <span className={styles.orderId}>Order #{order.id}</span>
                            <span className={`${styles.orderStatus} ${styles[order.status.replace('_', '')]}`}>
                              {order.status.replace('_', ' ')}
                            </span>
                          </div>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m9 18 6-6-6-6"/>
                          </svg>
                        </Link>
                      ))}
                    </div>
                  )}
                  <Link href="/orders" className={styles.viewAll}>
                    View All Orders →
                  </Link>
                </div>
              )}

              {/* Addresses Tab */}
              {activeTab === 'addresses' && (
                <div className={styles.section}>
                  <div className={styles.sectionHeader}>
                    <h2>Saved Addresses</h2>
                    <button className="btn btn-secondary btn-sm">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19"/>
                        <line x1="5" y1="12" x2="19" y2="12"/>
                      </svg>
                      Add Address
                    </button>
                  </div>
                  <div className={styles.addressGrid}>
                    <div className={styles.addressCard}>
                      <div className={styles.addressHeader}>
                        <span className={styles.addressLabel}>Home</span>
                        <span className={styles.defaultBadge}>Default</span>
                      </div>
                      <p>123 Main Street, Apartment 4B</p>
                      <p>Mumbai, Maharashtra 400001</p>
                      <p>India</p>
                      <div className={styles.addressActions}>
                        <button>Edit</button>
                        <button>Delete</button>
                      </div>
                    </div>
                    <div className={styles.addressCard}>
                      <div className={styles.addressHeader}>
                        <span className={styles.addressLabel}>Office</span>
                      </div>
                      <p>456 Business Park, Tower C, Floor 5</p>
                      <p>Bangalore, Karnataka 560001</p>
                      <p>India</p>
                      <div className={styles.addressActions}>
                        <button>Edit</button>
                        <button>Delete</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === 'settings' && (
                <div className={styles.section}>
                  <h2>Account Settings</h2>
                  <div className={styles.settingsList}>
                    <div className={styles.settingItem}>
                      <div className={styles.settingInfo}>
                        <h3>Email Notifications</h3>
                        <p>Receive updates about your orders and promotions</p>
                      </div>
                      <label className={styles.toggle}>
                        <input type="checkbox" defaultChecked />
                        <span></span>
                      </label>
                    </div>
                    <div className={styles.settingItem}>
                      <div className={styles.settingInfo}>
                        <h3>SMS Notifications</h3>
                        <p>Get order updates via SMS</p>
                      </div>
                      <label className={styles.toggle}>
                        <input type="checkbox" />
                        <span></span>
                      </label>
                    </div>
                    <div className={styles.settingItem}>
                      <div className={styles.settingInfo}>
                        <h3>Two-Factor Authentication</h3>
                        <p>Add an extra layer of security to your account</p>
                      </div>
                      <button className="btn btn-secondary btn-sm">Enable</button>
                    </div>
                  </div>

                  <div className={styles.dangerZone}>
                    <h3>Danger Zone</h3>
                    <button className={`btn ${styles.deleteBtn}`}>
                      Delete Account
                    </button>
                  </div>
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export async function getServerSideProps() {
  let user = { authenticated: false, username: null };
  let orders = [];

  try {
    user = await apiGet('/api/accounts/me/');
    orders = await apiGet('/api/orders/');
  } catch (error) {
    console.error('Failed to fetch account data:', error);
  }

  return {
    props: {
      user,
      orders,
    },
  };
}

