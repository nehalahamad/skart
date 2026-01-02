import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/Layout';
import { apiGet, formatPrice, formatRelativeTime } from '../../lib/api';
import styles from '../../styles/OrderDetail.module.css';

const statusConfig = {
  draft: { color: 'muted', label: 'Draft' },
  pending_payment: { color: 'warning', label: 'Pending Payment' },
  paid: { color: 'info', label: 'Paid' },
  completed: { color: 'success', label: 'Completed' },
  cancelled: { color: 'error', label: 'Cancelled' },
};

const statusSteps = [
  { key: 'pending_payment', label: 'Order Placed', icon: 'check' },
  { key: 'paid', label: 'Payment Confirmed', icon: 'credit-card' },
  { key: 'processing', label: 'Processing', icon: 'package' },
  { key: 'shipped', label: 'Shipped', icon: 'truck' },
  { key: 'completed', label: 'Delivered', icon: 'home' },
];

export default function OrderDetailPage({ order }) {
  if (!order) {
    return (
      <Layout title="Order Not Found">
        <div className={styles.page}>
          <div className="container">
            <div className={styles.notFound}>
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="3" width="22" height="18" rx="2" ry="2"/>
                <line x1="1" y1="9" x2="23" y2="9"/>
              </svg>
              <h1>Order Not Found</h1>
              <p>The order you're looking for doesn't exist or has been removed.</p>
              <Link href="/orders" className="btn btn-primary">
                View All Orders
              </Link>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  const config = statusConfig[order.status] || statusConfig.draft;
  const currentStepIndex = statusSteps.findIndex(s => s.key === order.status);

  return (
    <Layout title={`Order #${order.id}`}>
      <div className={styles.page}>
        <div className="container">
          {/* Breadcrumb */}
          <nav className={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/orders">Orders</Link>
            <span>/</span>
            <span>#{order.id}</span>
          </nav>

          <div className={styles.content}>
            {/* Order Header */}
            <div className={styles.header}>
              <div className={styles.headerMain}>
                <h1>Order #{order.id}</h1>
                <span className={`${styles.statusBadge} ${styles[config.color]}`}>
                  {config.label}
                </span>
              </div>
              <p className={styles.orderDate}>
                Placed {formatRelativeTime(order.created_at)}
              </p>
            </div>

            {/* Order Tracking */}
            <div className={styles.trackingCard}>
              <h2>Order Status</h2>
              <div className={styles.trackingSteps}>
                {statusSteps.map((step, index) => {
                  const isCompleted = index <= currentStepIndex && order.status !== 'cancelled';
                  const isCurrent = index === currentStepIndex;
                  
                  return (
                    <div 
                      key={step.key}
                      className={`${styles.step} ${isCompleted ? styles.completed : ''} ${isCurrent ? styles.current : ''}`}
                    >
                      <div className={styles.stepIcon}>
                        {isCompleted ? (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12"/>
                          </svg>
                        ) : (
                          <span>{index + 1}</span>
                        )}
                      </div>
                      <span className={styles.stepLabel}>{step.label}</span>
                      {index < statusSteps.length - 1 && (
                        <div className={`${styles.stepLine} ${isCompleted && index < currentStepIndex ? styles.completed : ''}`} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className={styles.grid}>
              {/* Order Items (Demo) */}
              <div className={styles.itemsCard}>
                <h2>Order Items</h2>
                <div className={styles.items}>
                  <div className={styles.item}>
                    <div className={styles.itemImage}>
                      <Image 
                        src={`https://picsum.photos/seed/order-${order.id}-1/100/100`} 
                        alt="Sample Product" 
                        width={100}
                        height={100}
                        loading="lazy"
                      />
                    </div>
                    <div className={styles.itemInfo}>
                      <h3>Sample Product</h3>
                      <p>SKU: STD-001</p>
                    </div>
                    <div className={styles.itemQty}>x1</div>
                    <div className={styles.itemPrice}>{formatPrice(49900)}</div>
                  </div>
                  <div className={styles.item}>
                    <div className={styles.itemImage}>
                      <Image 
                        src={`https://picsum.photos/seed/order-${order.id}-2/100/100`} 
                        alt="Another Product"
                        width={100}
                        height={100}
                        loading="lazy"
                      />
                    </div>
                    <div className={styles.itemInfo}>
                      <h3>Another Product</h3>
                      <p>SKU: PRO-002</p>
                    </div>
                    <div className={styles.itemQty}>x2</div>
                    <div className={styles.itemPrice}>{formatPrice(99800)}</div>
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className={styles.summaryCard}>
                <h2>Order Summary</h2>
                <div className={styles.summaryRows}>
                  <div className={styles.summaryRow}>
                    <span>Subtotal</span>
                    <span>{formatPrice(order.payable_total_paise - 4900)}</span>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Shipping</span>
                    <span>{formatPrice(4900)}</span>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Discount</span>
                    <span className={styles.discount}>-{formatPrice(0)}</span>
                  </div>
                </div>
                <div className={styles.totalRow}>
                  <span>Total</span>
                  <span>{formatPrice(order.payable_total_paise)}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className={styles.actions}>
              <Link href="/orders" className="btn btn-secondary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15 18-6-6 6-6"/>
                </svg>
                Back to Orders
              </Link>
              {order.status === 'pending_payment' && (
                <button className="btn btn-primary">
                  Complete Payment
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export async function getServerSideProps({ params }) {
  let order = null;

  try {
    const orders = await apiGet('/api/orders/');
    order = orders.find(o => o.id === parseInt(params.id));
  } catch (error) {
    console.error('Failed to fetch order:', error);
  }

  return {
    props: {
      order,
    },
  };
}

