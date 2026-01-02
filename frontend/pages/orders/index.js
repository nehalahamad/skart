import Link from 'next/link';
import Layout from '../../components/Layout';
import { apiGet, formatPrice, formatRelativeTime } from '../../lib/api';
import styles from '../../styles/Orders.module.css';

const statusConfig = {
  draft: { color: 'muted', label: 'Draft', icon: 'edit' },
  pending_payment: { color: 'warning', label: 'Pending Payment', icon: 'clock' },
  paid: { color: 'info', label: 'Paid', icon: 'check' },
  completed: { color: 'success', label: 'Completed', icon: 'check-circle' },
  cancelled: { color: 'error', label: 'Cancelled', icon: 'x-circle' },
};

export default function OrdersPage({ orders }) {
  return (
    <Layout title="Orders">
      <div className={styles.page}>
        <div className="container">
          <div className={styles.header}>
            <h1>My Orders</h1>
            <p>Track and manage your orders</p>
          </div>

          {orders.length === 0 ? (
            <div className={styles.emptyState}>
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="3" width="22" height="18" rx="2" ry="2"/>
                <line x1="1" y1="9" x2="23" y2="9"/>
              </svg>
              <h3>No orders yet</h3>
              <p>When you place an order, it will appear here.</p>
              <Link href="/products" className="btn btn-primary btn-lg">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className={styles.ordersList}>
              {orders.map((order, index) => {
                const config = statusConfig[order.status] || statusConfig.draft;
                return (
                  <Link 
                    key={order.id} 
                    href={`/orders/${order.id}`}
                    className={styles.orderCard}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className={styles.orderHeader}>
                      <div className={styles.orderId}>
                        <span className={styles.orderLabel}>Order</span>
                        <span className={styles.orderNumber}>#{order.id}</span>
                      </div>
                      <span className={`${styles.statusBadge} ${styles[config.color]}`}>
                        {config.label}
                      </span>
                    </div>

                    <div className={styles.orderBody}>
                      <div className={styles.orderInfo}>
                        <div className={styles.infoItem}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10"/>
                            <polyline points="12 6 12 12 16 14"/>
                          </svg>
                          <span>{formatRelativeTime(order.created_at)}</span>
                        </div>
                        <div className={styles.infoItem}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="12" y1="1" x2="12" y2="23"/>
                            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                          </svg>
                          <span>{formatPrice(order.payable_total_paise)}</span>
                        </div>
                      </div>
                    </div>

                    <div className={styles.orderFooter}>
                      <span className={styles.viewDetails}>
                        View Details
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14"/>
                          <path d="m12 5 7 7-7 7"/>
                        </svg>
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

export async function getServerSideProps() {
  let orders = [];

  try {
    orders = await apiGet('/api/orders/');
  } catch (error) {
    console.error('Failed to fetch orders:', error);
  }

  return {
    props: {
      orders,
    },
  };
}

