import Link from 'next/link';
import Layout from '../../components/Layout';
import styles from '../../styles/CheckoutSuccess.module.css';

export default function CheckoutSuccessPage() {
  return (
    <Layout title="Order Confirmed">
      <div className={styles.page}>
        <div className="container">
          <div className={styles.content}>
            <div className={styles.iconWrapper}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
            
            <h1>Order Confirmed!</h1>
            <p className={styles.message}>
              Thank you for your purchase. Your order has been placed successfully.
            </p>
            
            <div className={styles.orderInfo}>
              <div className={styles.infoRow}>
                <span>Order Number</span>
                <span className={styles.orderId}>#ORD-{Math.floor(Math.random() * 100000)}</span>
              </div>
              <div className={styles.infoRow}>
                <span>Estimated Delivery</span>
                <span>5-7 Business Days</span>
              </div>
            </div>

            <p className={styles.note}>
              We've sent a confirmation email with your order details. 
              You can also track your order status in your account.
            </p>

            <div className={styles.actions}>
              <Link href="/orders" className="btn btn-primary btn-lg">
                View My Orders
              </Link>
              <Link href="/products" className="btn btn-secondary btn-lg">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

